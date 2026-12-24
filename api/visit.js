// POST /api/visit  ->  conta a visita (no máximo 1 a cada 12h por navegador) e devolve o total.
// GET  /api/visit  ->  só devolve o total.
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb } from './_lib/firebaseAdmin.js';
import { parseCookies, appendCookie } from './_lib/session.js';

const COOKIE = 'mp_visit';
const BOT_RE = /bot|crawler|spider|crawling|preview|headless|lighthouse|facebookexternalhit|slurp/i;

export default async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    try {
        const ref = adminDb().collection('stats').doc('site');
        const isBot = BOT_RE.test(req.headers['user-agent'] || '');
        const counted = parseCookies(req)[COOKIE];

        if (req.method === 'POST' && !isBot && !counted) {
            await ref.set({ visits: FieldValue.increment(1), updatedAt: FieldValue.serverTimestamp() }, { merge: true });
            const secure = process.env.NODE_ENV === 'development' ? '' : ' Secure;';
            appendCookie(res, `${COOKIE}=1; Path=/; HttpOnly;${secure} SameSite=Lax; Max-Age=${60 * 60 * 12}`);
        }

        const snap = await ref.get();
        return res.status(200).json({ visits: snap.exists ? snap.get('visits') || 0 : 0 });
    } catch (e) {
        console.error('visit:', e);
        return res.status(500).json({ error: 'Contador indisponível' });
    }
}
