// POST /api/auth/logout
import { clearSession } from '../_lib/session.js';

export default function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end();
    clearSession(res);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(204).end();
}
