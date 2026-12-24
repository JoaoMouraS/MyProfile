import { PROFILE, FEATURED, REPO_OVERRIDES, CURRENT_PROJECT, EXPERIENCE, EDUCATION, SKILLS, CERTIFICATIONS } from './data.js';
import { t, L, getLang, applyStatic, toggleLang, onLangChange } from './i18n.js';
import { fetchRepos, isFeaturedRepo } from './github.js';

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const LANG_COLORS = {
    Java: '#f89820', JavaScript: '#f7df1e', TypeScript: '#3178c6', Python: '#3572a5', CSS: '#a855f7',
    HTML: '#e34c26', 'C++': '#f34b7d', C: '#9ca3af', Kotlin: '#a97bff', Shell: '#89e051'
};

let repos = [];

// =================== LOADER ===================
function initLoader() {
    const loader = $('loader');
    const bar = $('loaderBar');
    const lines = loader.querySelectorAll('.loader-line');
    lines.forEach((l, i) => setTimeout(() => l.classList.add('show'), 120 + i * 170));
    requestAnimationFrame(() => (bar.style.width = '100%'));
    const done = () => {
        loader.classList.add('done');
        document.body.classList.add('loaded');
        pendingStats.forEach(([v, s], id) => setStat(id, v, s));
        pendingStats.clear();
        setTimeout(() => loader.remove(), 700);
    };
    setTimeout(done, reduceMotion ? 200 : 1100);
}

// =================== NAVEGAÇÃO ===================
function initNav() {
    const header = $('header');
    const menu = $('navMenu');
    const toggle = $('menuToggle');
    const links = [...menu.querySelectorAll('.nav-link')];

    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const setOpen = open => {
        menu.classList.toggle('open', open);
        toggle.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', open);
        document.documentElement.classList.toggle('menu-open', open);
    };
    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
    links.forEach(l => l.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => e.key === 'Escape' && setOpen(false));
    window.addEventListener('resize', () => window.innerWidth > 960 && setOpen(false));

    // Link ativo conforme a seção visível
    const map = new Map(links.map(l => [l.getAttribute('href').slice(1), l]));
    const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
            if (!en.isIntersecting) return;
            links.forEach(l => l.classList.remove('active'));
            map.get(en.target.id)?.classList.add('active');
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(s => io.observe(s));

    $('langToggle').addEventListener('click', toggleLang);
}

// =================== TEXTO DIGITANDO ===================
function initTyped() {
    const el = $('typed');
    let roleIdx = 0, charIdx = 0, deleting = false, timer;
    function tick() {
        const roles = t('hero.roles');
        const word = roles[roleIdx % roles.length];
        if (reduceMotion) { el.textContent = roles[0]; return; }
        charIdx += deleting ? -1 : 1;
        el.textContent = word.slice(0, charIdx);
        let delay = deleting ? 35 : 75;
        if (!deleting && charIdx === word.length) { deleting = true; delay = 1600; }
        else if (deleting && charIdx === 0) { deleting = false; roleIdx++; delay = 300; }
        timer = setTimeout(tick, delay);
    }
    tick();
    onLangChange(() => { clearTimeout(timer); charIdx = 0; deleting = false; tick(); });
}

// =================== ESTATÍSTICAS AUTOMÁTICAS ===================
const statState = {};
const pendingStats = new Map();
function setStat(id, value, suffix = '') {
    const el = $(id);
    if (!document.body.classList.contains('loaded')) {
        pendingStats.set(id, [value, suffix]); // anima quando o loader sair
        return;
    }
    const from = statState[id] ?? 0;
    statState[id] = value;
    if (reduceMotion) {
        el.textContent = value + suffix;
        return;
    }
    const start = performance.now(), dur = 1400;
    const step = now => {
        const k = Math.min(1, (now - start) / dur);
        const v = Math.round(from + (value - from) * (1 - Math.pow(1 - k, 3)));
        el.textContent = v + suffix;
        if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

function yearsOfExperience() {
    const start = new Date(PROFILE.careerStart);
    const now = new Date();
    const months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
    return Math.max(0, months / 12);
}

function updateProjectStat() {
    // Repositórios do GitHub + destaques que não estão no GitHub
    const extra = FEATURED.filter(f => !f.repo).length;
    setStat('statProjects', repos.length + extra);
}

function initStats() {
    const y = yearsOfExperience();
    setStat('statYears', Math.max(1, Math.floor(y)), y >= 1 ? '+' : '');
    setStat('statCerts', CERTIFICATIONS.length);
    updateProjectStat();
}

// =================== SOBRE ===================
function renderSkills() {
    $('skillsGrid').innerHTML = SKILLS.map(s => `
        <div class="skill-card reveal">
            <div class="skill-head"><i class="fa-solid ${s.icon}"></i><h3>${esc(L(s.title))}</h3></div>
            <div class="tags">${s.items.map(i => `<span class="tag">${esc(L(i))}</span>`).join('')}</div>
        </div>`).join('');
}

function initAboutTerminal() {
    const el = $('aboutTerminal');
    const current = EXPERIENCE.filter(isCurrent).map(e => L(e.org).split('—')[0].trim());
    const script = () => [
        ['$ ', 'whoami'],
        ['', PROFILE.name],
        ['$ ', 'cat role.txt'],
        ['', getLang() === 'pt' ? 'Dev Full-Stack · Java/Spring Boot · React' : 'Full-Stack Dev · Java/Spring Boot · React'],
        ['$ ', 'ls ~/now'],
        ['', (current.length ? current : ['PUC Minas']).join('/  ') + '/  Boteco_do_Hudson/'],
        ['$ ', 'echo $STATUS'],
        ['', getLang() === 'pt' ? '[✓] aberto a oportunidades de estágio' : '[✓] open to internship opportunities']
    ];
    let started = false;
    const render = (instant) => {
        const lines = script();
        if (instant || reduceMotion) {
            el.innerHTML = lines.map(([p, c]) => p ? `<span class="t-p">${p}</span><span class="t-c">${esc(c)}</span>` : `<span class="t-o">${esc(c)}</span>`).join('\n') + '\n<span class="t-p">$ </span><span class="caret">_</span>';
            return;
        }
        el.innerHTML = '';
        let i = 0;
        const next = () => {
            if (i >= lines.length) { el.insertAdjacentHTML('beforeend', '<span class="t-p">$ </span><span class="caret">_</span>'); return; }
            const [p, c] = lines[i++];
            el.insertAdjacentHTML('beforeend', p ? `<span class="t-p">${p}</span><span class="t-c">${esc(c)}</span>\n` : `<span class="t-o">${esc(c)}</span>\n`);
            setTimeout(next, p ? 260 : 140);
        };
        next();
    };
    new IntersectionObserver(([en], obs) => {
        if (en.isIntersecting && !started) { started = true; render(false); obs.disconnect(); }
    }, { threshold: 0.4 }).observe(el);
    onLangChange(() => started && render(true));
}

// =================== EXPERIÊNCIA ===================
function parseYM(s) { const [y, m] = s.split('-').map(Number); return new Date(y, m - 1, 1); }
function isCurrent(e) {
    if (!e.end) return true;
    const end = parseYM(e.end);
    const now = new Date();
    return end.getFullYear() > now.getFullYear() || (end.getFullYear() === now.getFullYear() && end.getMonth() >= now.getMonth());
}
function fmtYM(s) {
    const d = parseYM(s);
    const m = d.toLocaleDateString(getLang() === 'pt' ? 'pt-BR' : 'en-US', { month: 'short' }).replace('.', '');
    return `${m.charAt(0).toUpperCase()}${m.slice(1)} ${d.getFullYear()}`;
}

function renderExperience() {
    $('timeline').innerHTML = EXPERIENCE.map(e => {
        const cur = isCurrent(e);
        return `
        <article class="tl-item reveal ${cur ? 'current' : ''}">
            <span class="tl-dot"></span>
            <div class="tl-card">
                <div class="tl-top">
                    <span class="tl-date mono">${fmtYM(e.start)} — ${cur && !e.end ? t('exp.present') : fmtYM(e.end)}</span>
                    ${cur ? `<span class="tl-now mono"><span class="pulse-dot"></span>${t('exp.current')}</span>` : ''}
                </div>
                <h3>${esc(L(e.role))}</h3>
                <p class="tl-org">${esc(e.org)}</p>
                <ul>${L(e.bullets).map(b => `<li>${esc(b)}</li>`).join('')}</ul>
                <div class="tags">${e.tags.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div>
            </div>
        </article>`;
    }).join('');

    $('education').innerHTML = EDUCATION.map(e => `
        <div class="edu-item">
            <span class="mono">${fmtYM(e.start)} — ${fmtYM(e.end)}</span>
            <h4>${esc(L(e.course))}</h4>
            <p>${esc(e.org)} · ${esc(L(e.note))}</p>
        </div>`).join('');
}

// =================== PROJETO AO VIVO ===================
function relTime(date) {
    const diff = (new Date(date) - Date.now()) / 1000;
    const rtf = new Intl.RelativeTimeFormat(getLang() === 'pt' ? 'pt-BR' : 'en', { numeric: 'auto' });
    const units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
    for (const [u, s] of units) if (Math.abs(diff) >= s) return rtf.format(Math.round(diff / s), u);
    return rtf.format(Math.round(diff), 'second');
}

function renderLive() {
    $('liveTitle').textContent = L(CURRENT_PROJECT.title);
    $('liveDesc').textContent = L(CURRENT_PROJECT);
    $('liveTags').innerHTML = CURRENT_PROJECT.tags.map(x => `<span class="tag">${esc(L(x))}</span>`).join('');
    const repo = repos.find(r => r.name === CURRENT_PROJECT.repo);
    $('liveCommit').innerHTML = repo?.pushedAt ? `<i class="fa-solid fa-code-commit"></i> ${t('live.commit')}: ${esc(relTime(repo.pushedAt))}` : '';
}

// =================== PROJETOS ===================
function linkButton(f) {
    if (f.linkType === 'private' || !f.link) return `<span class="card-link muted"><i class="fa-solid fa-lock"></i> ${t('projects.private')}</span>`;
    const icon = f.linkType === 'live' ? 'fa-solid fa-arrow-up-right-from-square' : 'fa-brands fa-github';
    return `<a class="card-link" href="${esc(f.link)}" target="_blank" rel="noopener"><i class="${icon}"></i> ${t(f.linkType === 'live' ? 'projects.live' : 'projects.repo')}</a>`;
}

// Repositórios com topic "portfolio" no GitHub viram destaque sozinhos (os mais recentes primeiro)
function autoFeatured() {
    const manual = new Set(FEATURED.map(f => f.repo).filter(Boolean));
    return repos.filter(r => isFeaturedRepo(r) && !manual.has(r.name)).map(r => {
        const o = REPO_OVERRIDES[r.name];
        const raw = `https://raw.githubusercontent.com/${r.owner}/${r.name}/HEAD`;
        return {
            title: o?.title || prettyName(r.name),
            repo: r.name,
            images: r.private ? [] : [`${raw}/preview.gif`, `${raw}/preview.png`, `https://opengraph.githubassets.com/1/${r.owner}/${r.name}`],
            link: r.homepage || r.url,
            linkType: r.homepage ? 'live' : (r.url ? 'repo' : 'private'),
            repoLink: r.homepage && r.url ? r.url : null,
            tags: [r.language, ...r.topics.filter(t => !isFeaturedRepo({ topics: [t] }))].filter(Boolean).slice(0, 6),
            pt: (o && o.pt) || r.description || '',
            en: (o && o.en) || r.description || ''
        };
    });
}

function renderFeatured() {
    const list = [...autoFeatured(), ...FEATURED];
    $('featuredGrid').innerHTML = list.map((f, i) => {
        const repo = f.repo && repos.find(r => r.name === f.repo);
        const imgs = f.images || [f.gif];
        const media = imgs.length
            ? `<img src="${esc(imgs[0])}" data-fallback="${esc(imgs.slice(1).join('|'))}" alt="${esc(f.title)}" loading="lazy" decoding="async">`
            : '';
        return `
        <article class="feat-card reveal ${i === 0 ? 'wide' : ''}">
            <div class="feat-media ${imgs.length ? '' : 'no-media'}" data-title="${esc(f.title)}">${media}</div>
            <div class="feat-body">
                <div class="feat-top">
                    <h3>${esc(f.title)}</h3>
                    ${repo ? `<span class="mono feat-meta"><i class="fa-regular fa-clock"></i> ${esc(relTime(repo.pushedAt))}</span>` : ''}
                </div>
                <p>${esc(L(f))}</p>
                <div class="tags">${f.tags.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div>
                <div class="card-links">
                    ${linkButton(f)}
                    ${f.repoLink ? linkButton({ link: f.repoLink, linkType: 'repo' }) : ''}
                </div>
            </div>
        </article>`;
    }).join('');
    observeReveals();
}

// Imagem de destaque: tenta preview.gif -> preview.png -> card do GitHub -> placeholder
function initFeaturedImages() {
    $('featuredGrid').addEventListener('error', e => {
        const img = e.target;
        if (img.tagName !== 'IMG') return;
        const rest = (img.dataset.fallback || '').split('|').filter(Boolean);
        if (rest.length) {
            img.dataset.fallback = rest.slice(1).join('|');
            img.src = rest[0];
        } else {
            img.parentNode.classList.add('no-media');
            img.remove();
        }
    }, true);
}

function prettyName(name) {
    return name.replace(/[_-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

let activeFilter = 'all';
function renderRepos() {
    const grid = $('repoGrid');
    const filters = $('repoFilters');
    $('repoCount').textContent = repos.length;

    const langs = [...new Set(repos.map(r => r.language || 'docs'))]
        .sort((a, b) => repos.filter(r => (r.language || 'docs') === b).length - repos.filter(r => (r.language || 'docs') === a).length);
    filters.innerHTML = ['all', ...langs].map(l => `
        <button class="filter ${activeFilter === l ? 'active' : ''}" data-filter="${esc(l)}">
            ${l === 'all' ? t('projects.all') : l === 'docs' ? t('projects.docs') : esc(l)}
        </button>`).join('');

    const shown = repos.filter(r => activeFilter === 'all' || (r.language || 'docs') === activeFilter);
    grid.innerHTML = shown.map(r => {
        const o = REPO_OVERRIDES[r.name];
        const title = o?.title || prettyName(r.name);
        const desc = (o && L(o)) || r.description || '';
        const color = LANG_COLORS[r.language] || '#64748b';
        return `
        <${r.url ? 'a' : 'div'} class="repo-card" ${r.url ? `href="${esc(r.url)}" target="_blank" rel="noopener"` : ''}>
            <div class="repo-top">
                <i class="fa-regular fa-folder-open"></i>
                <span class="repo-icons">
                    ${r.private ? '<span class="fork-chip mono"><i class="fa-solid fa-lock"></i></span>' : ''}
                    ${r.fork ? '<span class="fork-chip mono">fork</span>' : ''}
                    ${r.homepage ? '<i class="fa-solid fa-globe" title="Live"></i>' : ''}
                    <i class="fa-brands fa-github"></i>
                </span>
            </div>
            <h4>${esc(title)}</h4>
            <p>${esc(desc)}</p>
            <div class="repo-meta mono">
                ${r.language ? `<span><i class="lang-dot" style="background:${color}"></i>${esc(r.language)}</span>` : `<span><i class="fa-regular fa-file-lines"></i> ${t('projects.docs')}</span>`}
                ${r.stars ? `<span><i class="fa-regular fa-star"></i> ${r.stars}</span>` : ''}
                <span>${t('projects.updated')} ${esc(relTime(r.pushedAt))}</span>
            </div>
        </${r.url ? 'a' : 'div'}>`;
    }).join('');
}

function initRepoFilters() {
    $('repoFilters').addEventListener('click', e => {
        const b = e.target.closest('.filter');
        if (!b) return;
        activeFilter = b.dataset.filter;
        renderRepos();
    });
}

async function loadRepos() {
    try {
        repos = await fetchRepos();
        renderRepos();
    } catch (e) {
        console.error(e);
        $('repoCount').textContent = '?';
        $('repoGrid').innerHTML = `<a class="repo-error mono" href="https://github.com/${PROFILE.github}?tab=repositories" target="_blank" rel="noopener">${t('projects.error')}</a>`;
    }
    renderFeatured();
    renderLive();
    updateProjectStat();
}

// =================== CERTIFICAÇÕES ===================
function renderCerts() {
    $('certsGrid').innerHTML = CERTIFICATIONS.map(c => `
        <div class="cert-card reveal">
            <i class="${c.icon} cert-icon"></i>
            <div>
                <h3>${esc(L(c.name))}</h3>
                <p>${esc(c.org)}</p>
            </div>
            <span class="cert-year mono">${c.year}</span>
        </div>`).join('');
}

// =================== REVEAL NO SCROLL ===================
let revealIO;
function observeReveals() {
    if (reduceMotion || !('IntersectionObserver' in window)) {
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
        return;
    }
    revealIO ??= new IntersectionObserver(entries => {
        entries.forEach(en => {
            if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal:not(.in)').forEach(el => revealIO.observe(el));
}

// =================== CONTATO ===================
function initContact() {
    const form = $('contactForm');
    const status = $('contactStatus');
    form.addEventListener('submit', async e => {
        e.preventDefault();
        const btn = form.querySelector('button[type=submit]');
        const span = btn.querySelector('span');
        btn.disabled = true;
        span.textContent = t('contact.sending');
        status.className = 'form-status';
        status.textContent = '';
        try {
            const body = {
                nome: $('nome').value.trim(),
                email: $('email').value.trim(),
                assunto: $('assunto').value.trim(),
                mensagem: $('mensagem').value.trim()
            };
            const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
            if (!res.ok) throw new Error(await res.text());
            status.textContent = t('contact.ok');
            status.classList.add('success');
            form.reset();
        } catch (err) {
            console.error(err);
            status.textContent = t('contact.err');
            status.classList.add('error');
        } finally {
            btn.disabled = false;
            span.textContent = t('contact.send');
        }
    });
}

// =================== 3D ===================
async function init3D() {
    const container = $('hero3d');
    try {
        const { initHero3D } = await import('./hero3d.js');
        initHero3D(container);
    } catch (e) {
        console.warn('Cena 3D não carregou, mantendo fundo estático.', e);
    }
}

// =================== BOOT ===================
function renderAll() {
    renderSkills();
    renderExperience();
    renderCerts();
    renderLive();
    renderFeatured();
    if (repos.length) renderRepos();
    observeReveals();
}

applyStatic();
initLoader();
initNav();
initTyped();
renderAll();
initAboutTerminal();
initRepoFilters();
initFeaturedImages();
initContact();
initStats();
loadRepos();
init3D();
$('year').textContent = new Date().getFullYear();

// Contador de visitas (1 por navegador a cada 12h, contado no servidor)
fetch('/api/visit', { method: sessionStorage.getItem('visited') ? 'GET' : 'POST', credentials: 'same-origin' })
    .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
    .then(d => { sessionStorage.setItem('visited', '1'); setStat('statVisits', d.visits); })
    .catch(() => $('statVisits').closest('.stat').classList.add('hidden'));

// Cards de métricas externas: se o serviço cair, mostra "offline" em vez de imagem quebrada
document.querySelectorAll('.dash-cell img').forEach(img => {
    const fail = () => img.closest('.dash-cell').classList.add('failed');
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fail();
    img.addEventListener('error', fail);
});

onLangChange(() => {
    renderAll();
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
});

// Recomendações (Firebase) carregadas à parte: se o Firebase falhar, o resto do site continua funcionando.
import('./feedback.js')
    .then(({ initFeedback }) => initFeedback({ onCount: n => setStat('statRecs', n) }))
    .catch(e => { console.error('Recomendações indisponíveis:', e); setStat('statRecs', 0); });
