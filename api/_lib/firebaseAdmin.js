// Firebase Admin (servidor): é o ÚNICO que pode gravar recomendações no Firestore.
// Configure a variável FIREBASE_SERVICE_ACCOUNT na Vercel com o JSON da conta de serviço
// (Console Firebase > Configurações do projeto > Contas de serviço > Gerar nova chave privada).
// Aceita o JSON puro ou codificado em base64.
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

function credentials() {
    const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
    if (!raw) throw new Error('FIREBASE_SERVICE_ACCOUNT não configurada.');
    const json = raw.trim().startsWith('{') ? raw : Buffer.from(raw, 'base64').toString('utf8');
    const sa = JSON.parse(json);
    if (sa.private_key) sa.private_key = sa.private_key.replace(/\\n/g, '\n');
    return sa;
}

export function adminDb() {
    if (!getApps().length) initializeApp({ credential: cert(credentials()) });
    return getFirestore();
}
