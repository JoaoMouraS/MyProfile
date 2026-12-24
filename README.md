<div align="center">
  <img src="GIFS/Portfólio-Capa.png" alt="Capa do Portfólio" width="100%">
</div>

<h1>Portfólio — João Pedro Moura Santos 🖥️</h1>

<p>
  <img src="https://img.shields.io/badge/three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js">
  <img src="https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E" alt="JavaScript">
  <img src="https://img.shields.io/badge/firebase-a08021?style=for-the-badge&logo=firebase&logoColor=ffcd34" alt="Firebase">
  <img src="https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel">
  <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn">
</p>

Portfólio pessoal com cena 3D interativa (um hacker digitando num setup de três monitores — ao rolar a página, a câmera "entra" na tela do PC), projetos sincronizados automaticamente com o GitHub e recomendações verificadas pelo login do LinkedIn.

➡️ **Online:** https://mouradev.vercel.app

## ✨ Funcionalidades

- **Hero 3D (Three.js):** cena procedural, sem modelos externos. Pausa quando sai da tela e respeita `prefers-reduced-motion`.
- **Projetos automáticos:** todo repositório público aparece sozinho, com filtro por linguagem (`/api/github`, cache de 1h).
- **Destaques automáticos:** adicione o *topic* `portfolio` a um repositório no GitHub (⚙️ ao lado de "About") e ele vira card de destaque. Imagem: `preview.gif` ou `preview.png` na raiz do repositório (senão, usa o card do GitHub). Se o repositório tiver *Website* preenchido, aparece o botão "Ver online".
- **Contador de visitas:** 1 visita por navegador a cada 12h, contada no servidor (`/api/visit`, documento `stats/site` no Firestore). Bots são ignorados.
- **Números sempre corretos:**
  - *Projetos* = repositórios públicos + destaques que não estão no GitHub
  - *Anos de experiência* = calculado a partir de `careerStart` em `assets/js/data.js`
  - *Certificações* = tamanho da lista `CERTIFICATIONS`
  - *Recomendações* = recomendações verificadas pelo LinkedIn no Firestore (tempo real)
- **Recomendações com LinkedIn:** o visitante entra com o LinkedIn e só escreve a recomendação; nome e foto vêm do perfil dele. O link do perfil é opcional (sem ele, o clique abre a busca do LinkedIn pelo nome). A gravação é feita só pelo servidor, então ninguém consegue publicar como outra pessoa.
- **PT/EN** com detecção automática do idioma do navegador.
- **Contato** via Serverless Function + EmailJS (chaves protegidas no servidor).

## 📁 Estrutura

```
index.html
assets/css/style.css
assets/js/
  data.js       ← EDITE AQUI: perfil, experiência, destaques, certificações
  i18n.js       ← textos da interface em PT/EN
  main.js       ← renderização, estatísticas, navegação
  hero3d.js     ← cena 3D
  hacker.js     ← personagem 3D
  github.js     ← busca de repositórios
  feedback.js   ← recomendações (LinkedIn + Firestore)
  firebase.js   ← cliente Firebase (somente leitura)
api/
  contact.js        POST  envia e-mail (EmailJS)
  github.js         GET   repositórios públicos (com cache)
  feedback.js       POST  grava recomendação (exige login LinkedIn)
  visit.js          POST  contador de visitas
  auth/linkedin.js  GET   inicia o login
  auth/callback.js  GET   retorno do LinkedIn
  auth/me.js        GET   usuário logado
  auth/logout.js    POST  sair
firestore.rules
```

## ⚙️ Configuração na Vercel

### 1. App do LinkedIn
1. Acesse https://www.linkedin.com/developers/apps e crie um app (é necessário associar a uma *LinkedIn Page*; pode ser uma página simples sua).
2. Na aba **Products**, adicione **Sign In with LinkedIn using OpenID Connect**.
3. Na aba **Auth**, em *Authorized redirect URLs*, adicione: `https://mouradev.vercel.app/api/auth/callback`
4. Copie o **Client ID** e o **Client Secret**.

### 2. Firebase (conta de serviço)
1. Console do Firebase → ⚙️ Configurações do projeto → **Contas de serviço** → **Gerar nova chave privada**.
2. Copie o conteúdo inteiro do JSON baixado.
3. Em **Firestore Database → Regras**, cole o conteúdo de `firestore.rules` e publique.

### 3. Variáveis de ambiente (Vercel → Settings → Environment Variables)

| Variável | Valor |
|---|---|
| `LINKEDIN_CLIENT_ID` | Client ID do app LinkedIn |
| `LINKEDIN_CLIENT_SECRET` | Client Secret do app LinkedIn |
| `SESSION_SECRET` | texto aleatório com 32+ caracteres (`openssl rand -hex 32`) |
| `FIREBASE_SERVICE_ACCOUNT` | JSON da conta de serviço (puro ou em base64) |
| `SITE_URL` | `https://mouradev.vercel.app` |
| `GITHUB_TOKEN` | *(opcional)* token fine-grained só leitura: aumenta o limite da API e inclui repositórios em que você é colaborador |
| `GITHUB_INCLUDE_PRIVATE` | *(opcional)* `true` para listar também repositórios privados (sem link para o código) |
| `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`, `EMAILJS_PRIVATE_KEY` | já usados pelo formulário de contato |

Depois de salvar, faça um novo deploy.

> **Limitação do LinkedIn:** a API de login não fornece a URL pública do perfil (`/in/...`). Por isso o link é opcional no formulário; sem ele, o clique leva à busca do LinkedIn pelo nome da pessoa, onde aparece a mesma foto.

## 💻 Rodando localmente

```bash
npx vercel dev     # site + rotas /api (recomendado)
# ou apenas o front-end:
npx serve .        # /api não funciona; repositórios vêm direto da API do GitHub
```

## 📄 Licença
MIT
