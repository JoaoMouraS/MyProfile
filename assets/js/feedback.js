// Recomendações verificadas pelo LinkedIn.
// Fluxo: botão -> /api/auth/linkedin (OAuth/OpenID) -> callback grava sessão em cookie HttpOnly
// -> /api/auth/me devolve nome + foto -> POST /api/feedback grava no Firestore (lado servidor).
import { db } from './firebase.js';
import { collection, onSnapshot, query, orderBy } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import { t, getLang, onLangChange } from './i18n.js';

const $ = id => document.getElementById(id);
const PROFILE_RE = /^https:\/\/([a-z]{2,3}\.)?linkedin\.com\/in\/[A-Za-z0-9\-_%.]+\/?(\?.*)?$/i;

// Aceita "usuario", "linkedin.com/in/usuario" ou a URL completa. Vazio = sem link.
export function normalizeProfile(input) {
    const raw = String(input || '').trim();
    if (!raw) return '';
    const m = raw.match(/linkedin\.com\/in\/([A-Za-z0-9\-_%.]+)/i) || raw.match(/^@?([A-Za-z0-9\-_%.]{3,100})\/?$/);
    return m ? `https://www.linkedin.com/in/${m[1]}` : null; // null = inválido
}

const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

function initials(name) {
    return (name || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0].toUpperCase()).join('');
}

function avatarHtml(picture, name) {
    const init = esc(initials(name));
    if (!picture) return `<span class="avatar avatar-fallback">${init}</span>`;
    return `<span class="avatar" data-initials="${init}"><img src="${esc(picture)}" alt="${esc(name)}" loading="lazy" referrerpolicy="no-referrer"></span>`;
}

// Fotos do LinkedIn expiram depois de alguns meses: cai para as iniciais.
function handleAvatarErrors(root) {
    root.addEventListener('error', e => {
        const img = e.target;
        if (img.tagName !== 'IMG' || !img.parentNode?.classList.contains('avatar')) return;
        const box = img.parentNode;
        box.classList.add('avatar-fallback');
        box.textContent = box.dataset.initials || '?';
    }, true);
}

function profileLink(rec) {
    if (rec.profileUrl && PROFILE_RE.test(rec.profileUrl)) return rec.profileUrl;
    return `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(rec.name || '')}`;
}

function formatDate(ts) {
    const d = ts?.toDate ? ts.toDate() : (ts ? new Date(ts) : null);
    if (!d || isNaN(d)) return '';
    return d.toLocaleDateString(getLang() === 'pt' ? 'pt-BR' : 'en-US', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function initFeedback({ onCount } = {}) {
    const list = $('recsList');
    const form = $('recForm');
    const loggedOut = $('recLoggedOut');
    const status = $('recStatus');
    let me = null;
    let recs = [];
    handleAvatarErrors(list);

    function setStatus(msg, type = '') {
        status.textContent = msg;
        status.className = 'form-status ' + type;
    }

    // ---------- Lista em tempo real ----------
    function render() {
        if (!recs.length) {
            list.innerHTML = `<div class="rec-empty mono">${esc(t('recs.empty'))}</div>`;
            return;
        }
        list.innerHTML = recs.map(r => {
            const verified = r.verified === true;
            const head = verified
                ? `<a class="rec-person" href="${esc(profileLink(r))}" target="_blank" rel="noopener nofollow" title="${esc(t('recs.openProfile'))}">
                        ${avatarHtml(r.picture, r.name)}
                        <span class="rec-who">
                            <strong>${esc(r.name)} <i class="fa-brands fa-linkedin li-blue"></i></strong>
                            <small>${esc(r.relation || '')}</small>
                        </span>
                   </a>`
                : `<div class="rec-person">
                        ${avatarHtml(null, r.name)}
                        <span class="rec-who"><strong>${esc(r.name || 'Anônimo')}</strong><small>${esc(t('recs.legacy'))}</small></span>
                   </div>`;
            return `
                <article class="rec ${verified ? 'is-verified' : 'is-legacy'}">
                    <header>
                        ${head}
                        ${verified ? `<span class="verified-chip" title="${esc(t('recs.verified'))}"><i class="fa-solid fa-circle-check"></i></span>` : ''}
                    </header>
                    <p>${esc(r.message)}</p>
                    <footer class="mono">${esc(formatDate(r.date))}${verified ? ` · <a href="${esc(profileLink(r))}" target="_blank" rel="noopener nofollow">${esc(t('recs.openProfile'))} ↗</a>` : ''}</footer>
                </article>`;
        }).join('');
    }

    try {
        const q = query(collection(db, 'feedbacks'), orderBy('date', 'desc'));
        onSnapshot(q, snap => {
            recs = snap.docs.map(d => ({ id: d.id, ...d.data() }))
                // verificadas primeiro, depois as antigas
                .sort((a, b) => (b.verified === true) - (a.verified === true));
            render();
            onCount?.(recs.filter(r => r.verified === true).length);
            prefillMine();
        }, err => {
            console.error('Firestore:', err);
            list.innerHTML = `<div class="rec-empty mono">${esc(t('recs.empty'))}</div>`;
            onCount?.(0);
        });
    } catch (e) {
        console.error(e);
        onCount?.(0);
    }

    onLangChange(() => { render(); if (form.classList.contains('hidden')) return; updateSubmitLabel(); });

    // ---------- Sessão ----------
    function showLoggedIn(user) {
        me = user;
        loggedOut.classList.add('hidden');
        form.classList.remove('hidden');
        $('meName').textContent = user.name;
        const av = $('meAvatar');
        av.parentNode.querySelector('.avatar-fallback.me')?.remove();
        if (user.picture) { av.src = user.picture; av.hidden = false; }
        else {
            av.hidden = true;
            av.insertAdjacentHTML('afterend', `<span class="avatar avatar-fallback me">${esc(initials(user.name))}</span>`);
        }
        prefillMine();
    }

    function showLoggedOut() {
        me = null;
        form.classList.add('hidden');
        loggedOut.classList.remove('hidden');
    }

    function mine() {
        return me ? recs.find(r => r.id === me.id) : null;
    }

    function updateSubmitLabel() {
        const span = $('recSubmit').querySelector('span');
        span.textContent = mine() ? t('recs.update') : t('recs.submit');
    }

    function prefillMine() {
        const r = mine();
        if (r && !form.dataset.prefilled) {
            $('recProfile').value = r.profileUrl || '';
            if (r.profileUrl) $('recProfile').closest('details').open = true;
            $('recRelation').value = r.relation || '';
            $('recMessage').value = r.message || '';
            form.dataset.prefilled = '1';
        }
        if (me) updateSubmitLabel();
    }

    fetch('/api/auth/me', { credentials: 'same-origin' })
        .then(r => (r.ok ? r.json() : null))
        .then(d => (d?.user ? showLoggedIn(d.user) : showLoggedOut()))
        .catch(showLoggedOut);

    // Retorno do LinkedIn (?auth=ok | ?auth=error)
    const params = new URLSearchParams(location.search);
    if (params.has('auth')) {
        const result = params.get('auth');
        history.replaceState(null, '', location.pathname + '#recommendations');
        requestAnimationFrame(() => $('recommendations')?.scrollIntoView({ block: 'start' }));
        if (result !== 'ok') {
            loggedOut.insertAdjacentHTML('beforeend', `<p class="form-status error">${esc(t('recs.authError'))}</p>`);
        }
    }

    $('logoutBtn').addEventListener('click', async () => {
        await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' }).catch(() => { });
        delete form.dataset.prefilled;
        form.reset();
        showLoggedOut();
    });

    // ---------- Envio ----------
    form.addEventListener('submit', async e => {
        e.preventDefault();
        const profileUrl = normalizeProfile($('recProfile').value);
        const relation = $('recRelation').value.trim();
        const message = $('recMessage').value.trim();

        if (profileUrl === null) {
            $('recProfile').closest('details').open = true;
            return setStatus(t('recs.errProfile'), 'error');
        }
        if (!message || message.length > 1000) return setStatus(t('recs.errMsg'), 'error');

        const btn = $('recSubmit');
        btn.disabled = true;
        setStatus(t('recs.sending'));
        try {
            const res = await fetch('/api/feedback', {
                method: 'POST',
                credentials: 'same-origin',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ profileUrl, relation, message })
            });
            if (res.status === 401) {
                showLoggedOut();
                return setStatus(t('recs.errSession'), 'error');
            }
            if (!res.ok) throw new Error(await res.text());
            setStatus(t('recs.sent'), 'success');
        } catch (err) {
            console.error(err);
            setStatus(t('recs.errGeneric'), 'error');
        } finally {
            btn.disabled = false;
        }
    });
}
