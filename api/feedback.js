// POST /api/feedback  ->  grava (ou atualiza) a recomendação de quem está logado com o LinkedIn.
// Nome e foto vêm da sessão (LinkedIn), nunca do navegador. Uma recomendação por pessoa.
import { FieldValue } from 'firebase-admin/firestore';
import { getSession } from './_lib/session.js';
import { adminDb } from './_lib/firebaseAdmin.js';

export default async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method !== 'POST') return res.status(405).json({ error: 'Método não permitido' });

    let session;
    try { session = getSession(req); } catch (e) { console.error(e); }
    if (!session) return res.status(401).json({ error: 'Faça login com o LinkedIn.' });

    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const message = String(body.message || '').trim();
    const relation = String(body.relation || '').trim().slice(0, 80);
    let profileUrl = String(body.profileUrl || '').trim();

    if (!message || message.length > 1000) return res.status(400).json({ error: 'Mensagem inválida (1 a 1000 caracteres).' });
    // Link do perfil é opcional; normaliza "usuario" ou URL para https://www.linkedin.com/in/usuario
    if (profileUrl) {
        const m = profileUrl.match(/linkedin\.com\/in\/([A-Za-z0-9\-_%.]+)/i) || profileUrl.match(/^@?([A-Za-z0-9\-_%.]{3,100})\/?$/);
        if (!m) return res.status(400).json({ error: 'Link do LinkedIn inválido.' });
        profileUrl = `https://www.linkedin.com/in/${m[1]}`;
    }

    try {
        const ref = adminDb().collection('feedbacks').doc(session.id);
        const existing = await ref.get();
        await ref.set({
            name: session.name,
            picture: session.picture || null,
            profileUrl: profileUrl || null,
            relation,
            message,
            verified: true,
            provider: 'linkedin',
            date: existing.exists ? existing.get('date') : FieldValue.serverTimestamp(),
            updatedAt: FieldValue.serverTimestamp()
        });
        return res.status(200).json({ ok: true });
    } catch (e) {
        console.error('feedback:', e);
        return res.status(500).json({ error: 'Erro ao salvar.' });
    }
}
