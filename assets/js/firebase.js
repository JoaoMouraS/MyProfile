// Cliente Firebase (somente LEITURA no navegador).
// A escrita das recomendações é feita pelo servidor (/api/feedback) depois de validar o login do LinkedIn.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const firebaseConfig = {
    apiKey: 'AIzaSyAem7g53cZo_JAOs9KX5Ld8xb4IoyERW2k',
    authDomain: 'moura-portfolio-4ba4f.firebaseapp.com',
    projectId: 'moura-portfolio-4ba4f',
    storageBucket: 'moura-portfolio-4ba4f.firebasestorage.app',
    messagingSenderId: '692698953323',
    appId: '1:692698953323:web:fd520b4c8cb38fe49de32e'
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
