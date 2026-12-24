// GET /api/auth/linkedin  ->  redireciona para o login do LinkedIn (OpenID Connect)
import { newState, siteUrl } from '../_lib/session.js';

export default function handler(req, res) {
    const clientId = process.env.LINKEDIN_CLIENT_ID;
    if (!clientId) return res.status(500).send('LINKEDIN_CLIENT_ID não configurado.');

    const params = new URLSearchParams({
        response_type: 'code',
        client_id: clientId,
        redirect_uri: `${siteUrl(req)}/api/auth/callback`,
        state: newState(res),
        scope: 'openid profile' // só nome e foto; não pedimos e-mail
    });

    res.setHeader('Cache-Control', 'no-store');
    res.writeHead(302, { Location: `https://www.linkedin.com/oauth/v2/authorization?${params}` });
    res.end();
}
