// GET /api/auth/me  ->  dados públicos de quem está logado (nome + foto do LinkedIn)
import { getSession } from '../_lib/session.js';

export default function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    let s = null;
    try { s = getSession(req); } catch (e) { console.error(e); }
    if (!s) return res.status(401).json({ user: null });
    return res.status(200).json({ user: { id: s.id, name: s.name, picture: s.picture } });
}
