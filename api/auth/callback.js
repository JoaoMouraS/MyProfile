// GET /api/auth/callback  ->  LinkedIn devolve o "code"; trocamos por token e lemos nome + foto.
import { checkState, setSession, siteUrl, userIdFromSub } from '../_lib/session.js';

function back(res, base, ok) {
    res.setHeader('Cache-Control', 'no-store');
    res.writeHead(302, { Location: `${base}/?auth=${ok ? 'ok' : 'error'}#recommendations` });
    res.end();
}

export default async function handler(req, res) {
    const base = siteUrl(req);
    const { code, state, error } = req.query || {};

    if (error || !code || !checkState(req, res, state)) return back(res, base, false);

    try {
        const tokenRes = await fetch('https://www.linkedin.com/oauth/v2/accessToken', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
                grant_type: 'authorization_code',
                code: String(code),
                redirect_uri: `${base}/api/auth/callback`,
                client_id: process.env.LINKEDIN_CLIENT_ID,
                client_secret: process.env.LINKEDIN_CLIENT_SECRET
            })
        });
        if (!tokenRes.ok) throw new Error('token ' + tokenRes.status + ' ' + (await tokenRes.text()));
        const { access_token } = await tokenRes.json();

        const infoRes = await fetch('https://api.linkedin.com/v2/userinfo', {
            headers: { Authorization: `Bearer ${access_token}` }
        });
        if (!infoRes.ok) throw new Error('userinfo ' + infoRes.status);
        const info = await infoRes.json();
        if (!info.sub || !info.name) throw new Error('userinfo incompleto');

        setSession(res, {
            id: userIdFromSub(info.sub),
            name: String(info.name).slice(0, 100),
            picture: info.picture || null
        });
        return back(res, base, true);
    } catch (e) {
        console.error('LinkedIn callback:', e);
        return back(res, base, false);
    }
}
