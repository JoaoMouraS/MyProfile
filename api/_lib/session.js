// Sessão simples e sem banco: payload JSON assinado com HMAC-SHA256 em cookie HttpOnly.
// Arquivos dentro de /api/_lib não viram rotas na Vercel.
import crypto from 'node:crypto';

const SESSION_COOKIE = 'mp_session';
const STATE_COOKIE = 'mp_li_state';
const MAX_AGE = 60 * 60 * 24 * 7; // 7 dias

function secret() {
    const s = process.env.SESSION_SECRET;
    if (!s || s.length < 32) throw new Error('SESSION_SECRET ausente ou muito curto (mínimo 32 caracteres).');
    return s;
}

const b64url = buf => Buffer.from(buf).toString('base64url');

function sign(data) {
    return crypto.createHmac('sha256', secret()).update(data).digest('base64url');
}

export function parseCookies(req) {
    const out = {};
    (req.headers.cookie || '').split(';').forEach(part => {
        const i = part.indexOf('=');
        if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
    });
    return out;
}

function cookie(name, value, maxAge) {
    const secure = process.env.NODE_ENV === 'development' ? '' : ' Secure;';
    return `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly;${secure} SameSite=Lax; Max-Age=${maxAge}`;
}

export function appendCookie(res, value) {
    const prev = res.getHeader('Set-Cookie');
    res.setHeader('Set-Cookie', prev ? [].concat(prev, value) : value);
}

export function setSession(res, user) {
    const payload = b64url(JSON.stringify({ ...user, exp: Math.floor(Date.now() / 1000) + MAX_AGE }));
    appendCookie(res, cookie(SESSION_COOKIE, `${payload}.${sign(payload)}`, MAX_AGE));
}

export function clearSession(res) {
    appendCookie(res, cookie(SESSION_COOKIE, '', 0));
}

export function getSession(req) {
    const raw = parseCookies(req)[SESSION_COOKIE];
    if (!raw) return null;
    const [payload, sig] = raw.split('.');
    if (!payload || !sig) return null;
    const expected = sign(payload);
    const a = Buffer.from(sig), b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    try {
        const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
        if (!data.exp || data.exp < Date.now() / 1000) return null;
        return data;
    } catch {
        return null;
    }
}

export function newState(res) {
    const state = crypto.randomBytes(24).toString('base64url');
    appendCookie(res, cookie(STATE_COOKIE, state, 600));
    return state;
}

export function checkState(req, res, state) {
    const saved = parseCookies(req)[STATE_COOKIE];
    appendCookie(res, cookie(STATE_COOKIE, '', 0));
    if (!saved || !state) return false;
    const a = Buffer.from(saved), b = Buffer.from(String(state));
    return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// ID público estável por pessoa, sem expor o identificador do LinkedIn
export function userIdFromSub(sub) {
    return 'li_' + crypto.createHmac('sha256', secret()).update('linkedin:' + sub).digest('hex').slice(0, 24);
}

export function siteUrl(req) {
    if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '');
    const proto = req.headers['x-forwarded-proto'] || 'https';
    return `${proto}://${req.headers['x-forwarded-host'] || req.headers.host}`;
}
