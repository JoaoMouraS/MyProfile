// Traduções da interface. Conteúdo dinâmico (projetos, experiência...) fica em data.js.
const STRINGS = {
    pt: {
        'loader.l1': '[ok] Estabelecendo conexão segura...',
        'loader.l2': '[ok] Carregando módulos Java / Spring Boot / React',
        'loader.l3': '[ACCESS GRANTED] Bem-vindo.',

        'nav.about': 'Sobre',
        'nav.experience': 'Experiência',
        'nav.projects': 'Projetos',
        'nav.dashboard': 'Command Center',
        'nav.recommendations': 'Recomendações',
        'nav.contact': 'Contato',

        'hero.status': 'Disponível para estágio em desenvolvimento',
        'hero.hi': 'Olá, eu sou',
        'hero.desc': 'Estudante de Engenharia de Software na PUC Minas e desenvolvedor full-stack com foco em Java e Spring Boot. Construo APIs, automações e soluções com IA que resolvem problemas reais de negócio.',
        'hero.cta1': 'Ver projetos',
        'hero.cta2': 'Baixar currículo',
        'hero.roles': ['Desenvolvedor Full-Stack', 'Java & Spring Boot', 'React', 'Automação & RPA', 'Soluções com IA'],

        'stats.projects': 'Projetos',
        'stats.years': 'Anos de experiência',
        'stats.certs': 'Certificações',
        'stats.recs': 'Recomendações',
        'stats.visits': 'Visitas',

        'about.title': 'Sobre mim',
        'about.p1': 'Sou estudante de Engenharia de Software na PUC Minas (formatura prevista para 2028/1) e desenvolvedor full-stack com foco em <strong>Java e Spring Boot</strong> no backend e <strong>React</strong> no frontend.',
        'about.p2': 'Na Agência Experimental de Software da PUC Minas, construí uma solução de IA para suporte técnico em concreto e controle tecnológico para a MRV. Antes disso, como Assistente de Dados na própria MRV, automatizei processos com Python, RPA e SAP S/4HANA, reduzindo erros e tempo em operações manuais.',
        'about.p3': 'Gosto de Arquitetura de Software, Design Patterns e System Design, e de traduzir requisitos de negócio em código limpo junto a Product Owners. Hoje busco um <strong>estágio em programação</strong> em Belo Horizonte para evoluir aplicações Java e TypeScript.',
        'about.i1t': 'IA para a MRV',
        'about.i1d': 'Suporte técnico inteligente para recebimento e controle de concreto.',
        'about.i2t': 'Automação com RPA',
        'about.i2d': 'Menos tempo e menos erros em processos repetitivos com Python e SAP.',
        'about.i3t': 'Plantei',
        'about.i3d': 'Plataforma escolar que aumentou o engajamento dos alunos.',
        'about.beyondTitle': 'Além do código',
        'about.beyond': 'Jogos e tecnologia sempre foram parte essencial da minha vida — inclusive me formei em Programação de Jogos Digitais. Nas horas vagas, jogo títulos de simulação na Steam e relaxo assistindo a séries de investigação.',

        'exp.title': 'Experiência &amp; Formação',
        'exp.edu': 'Formação',
        'exp.current': 'Atual',
        'exp.present': 'o momento',

        'live.status': 'Em desenvolvimento',
        'live.cta': 'Acompanhar no GitHub',
        'live.commit': 'último commit',

        'projects.title': 'Projetos',
        'projects.sub': 'Destaques com demonstração e todos os meus repositórios públicos, sincronizados automaticamente com o GitHub.',
        'projects.repos': 'Todos os repositórios',
        'projects.all': 'Todos',
        'projects.live': 'Ver online',
        'projects.repo': 'Ver código',
        'projects.private': 'Código privado',
        'projects.updated': 'atualizado',
        'projects.error': 'Não foi possível carregar os repositórios agora. Veja direto no GitHub →',
        'projects.other': 'Outros',
        'projects.docs': 'Docs',

        'dash.sub': 'Métricas reais de código, direto do GitHub e do WakaTime.',
        'dash.time': 'Tempo de código',
        'dash.profile': 'Perfil GitHub',
        'dash.langs': 'Linguagens',

        'certs.title': 'Certificações',

        'recs.title': 'Recomendações',
        'recs.sub': 'Cada comentário é feito com login no LinkedIn: nome e foto vêm direto do perfil, e você pode clicar para conferir que a pessoa é real.',
        'recs.loginTitle': 'Já trabalhou ou estudou comigo?',
        'recs.loginText': 'Entre com o LinkedIn para deixar sua recomendação. Usamos apenas seu nome e foto públicos.',
        'recs.loginBtn': 'Entrar com LinkedIn',
        'recs.verified': 'Verificado pelo LinkedIn',
        'recs.logout': 'Sair',
        'recs.profileToggle': '+ Adicionar link do meu perfil (opcional)',
        'recs.profileHelp': 'Sem o link, o clique na sua foto abre a busca do LinkedIn pelo seu nome.',
        'recs.relLabel': 'Como nos conhecemos? (opcional)',
        'recs.relPh': 'Ex.: Colega na Agência Experimental',
        'recs.msgLabel': 'Sua recomendação',
        'recs.submit': 'Publicar recomendação',
        'recs.sending': 'Publicando...',
        'recs.sent': 'Obrigado! Sua recomendação foi publicada.',
        'recs.update': 'Atualizar minha recomendação',
        'recs.loading': 'Carregando recomendações...',
        'recs.empty': 'Seja a primeira pessoa a deixar uma recomendação!',
        'recs.openProfile': 'Ver perfil no LinkedIn',
        'recs.legacy': 'Comentário antigo (sem verificação)',
        'recs.errProfile': 'Link inválido. Use linkedin.com/in/seu-usuario ou só o usuário.',
        'recs.errMsg': 'Escreva sua recomendação (até 1000 caracteres).',
        'recs.errGeneric': 'Não foi possível publicar agora. Tente novamente.',
        'recs.errSession': 'Sua sessão expirou. Entre com o LinkedIn novamente.',
        'recs.authError': 'O login com o LinkedIn não foi concluído. Tente novamente.',

        'contact.title': 'Vamos conversar?',
        'contact.sub': 'Tem uma vaga, um projeto ou uma ideia? Respondo rápido.',
        'contact.phone': 'Telefone',
        'contact.location': 'Localização',
        'contact.name': 'Nome',
        'contact.subject': 'Assunto',
        'contact.message': 'Mensagem',
        'contact.send': 'Enviar mensagem',
        'contact.sending': 'Enviando...',
        'contact.ok': 'Mensagem enviada! Retorno em breve.',
        'contact.err': 'Não foi possível enviar. Tente de novo ou me chame por email.',

        'footer.made': 'feito com Three.js, café e muito Java',
        'year': 'ano', 'years': 'anos'
    },

    en: {
        'loader.l1': '[ok] Establishing secure connection...',
        'loader.l2': '[ok] Loading Java / Spring Boot / React modules',
        'loader.l3': '[ACCESS GRANTED] Welcome.',

        'nav.about': 'About',
        'nav.experience': 'Experience',
        'nav.projects': 'Projects',
        'nav.dashboard': 'Command Center',
        'nav.recommendations': 'Recommendations',
        'nav.contact': 'Contact',

        'hero.status': 'Open to software development internships',
        'hero.hi': 'Hi, I\'m',
        'hero.desc': 'Software Engineering student at PUC Minas and full-stack developer focused on Java and Spring Boot. I build APIs, automations and AI-powered solutions that solve real business problems.',
        'hero.cta1': 'See projects',
        'hero.cta2': 'Download resume',
        'hero.roles': ['Full-Stack Developer', 'Java & Spring Boot', 'React', 'Automation & RPA', 'AI Solutions'],

        'stats.projects': 'Projects',
        'stats.years': 'Years of experience',
        'stats.certs': 'Certifications',
        'stats.recs': 'Recommendations',
        'stats.visits': 'Visits',

        'about.title': 'About me',
        'about.p1': 'I\'m a Software Engineering student at PUC Minas (expected graduation 2028/1) and a full-stack developer focused on <strong>Java and Spring Boot</strong> on the backend and <strong>React</strong> on the frontend.',
        'about.p2': 'At PUC Minas\' Software Experimental Agency, I built an AI solution for technical support on concrete and technological control for MRV. Before that, as a Data Assistant at MRV itself, I automated processes with Python, RPA and SAP S/4HANA, cutting errors and time spent on manual operations.',
        'about.p3': 'I enjoy Software Architecture, Design Patterns and System Design, and turning business requirements into clean code alongside Product Owners. I\'m currently looking for a <strong>software development internship</strong> in Belo Horizonte to grow Java and TypeScript applications.',
        'about.i1t': 'AI for MRV',
        'about.i1d': 'Smart technical support for concrete receiving and quality control.',
        'about.i2t': 'RPA Automation',
        'about.i2d': 'Less time and fewer errors in repetitive processes with Python and SAP.',
        'about.i3t': 'Plantei',
        'about.i3d': 'School platform that increased student engagement.',
        'about.beyondTitle': 'Beyond the code',
        'about.beyond': 'Gaming and technology have always been a core part of my life — I even graduated in Digital Game Programming. In my downtime I play simulation games on Steam and unwind watching investigative series.',

        'exp.title': 'Experience &amp; Education',
        'exp.edu': 'Education',
        'exp.current': 'Current',
        'exp.present': 'present',

        'live.status': 'In development',
        'live.cta': 'Follow on GitHub',
        'live.commit': 'last commit',

        'projects.title': 'Projects',
        'projects.sub': 'Highlights with demos and all my public repositories, automatically synced with GitHub.',
        'projects.repos': 'All repositories',
        'projects.all': 'All',
        'projects.live': 'Live demo',
        'projects.repo': 'View code',
        'projects.private': 'Private code',
        'projects.updated': 'updated',
        'projects.error': 'Couldn\'t load repositories right now. See them on GitHub →',
        'projects.other': 'Other',
        'projects.docs': 'Docs',

        'dash.sub': 'Real coding metrics, straight from GitHub and WakaTime.',
        'dash.time': 'Coding time',
        'dash.profile': 'GitHub profile',
        'dash.langs': 'Languages',

        'certs.title': 'Certifications',

        'recs.title': 'Recommendations',
        'recs.sub': 'Every comment requires a LinkedIn sign-in: name and photo come straight from the profile, and you can click to check the person is real.',
        'recs.loginTitle': 'Have we worked or studied together?',
        'recs.loginText': 'Sign in with LinkedIn to leave your recommendation. We only use your public name and photo.',
        'recs.loginBtn': 'Sign in with LinkedIn',
        'recs.verified': 'Verified by LinkedIn',
        'recs.logout': 'Sign out',
        'recs.profileToggle': '+ Add my profile link (optional)',
        'recs.profileHelp': 'Without it, clicking your photo opens a LinkedIn search for your name.',
        'recs.relLabel': 'How do we know each other? (optional)',
        'recs.relPh': 'e.g. Teammate at the Experimental Agency',
        'recs.msgLabel': 'Your recommendation',
        'recs.submit': 'Publish recommendation',
        'recs.sending': 'Publishing...',
        'recs.sent': 'Thank you! Your recommendation is live.',
        'recs.update': 'Update my recommendation',
        'recs.loading': 'Loading recommendations...',
        'recs.empty': 'Be the first to leave a recommendation!',
        'recs.openProfile': 'View LinkedIn profile',
        'recs.legacy': 'Older comment (not verified)',
        'recs.errProfile': 'Invalid link. Use linkedin.com/in/your-username or just the username.',
        'recs.errMsg': 'Write your recommendation (up to 1000 characters).',
        'recs.errGeneric': 'Couldn\'t publish right now. Please try again.',
        'recs.errSession': 'Your session expired. Sign in with LinkedIn again.',
        'recs.authError': 'LinkedIn sign-in wasn\'t completed. Please try again.',

        'contact.title': 'Let\'s talk?',
        'contact.sub': 'Got a role, a project or an idea? I reply fast.',
        'contact.phone': 'Phone',
        'contact.location': 'Location',
        'contact.name': 'Name',
        'contact.subject': 'Subject',
        'contact.message': 'Message',
        'contact.send': 'Send message',
        'contact.sending': 'Sending...',
        'contact.ok': 'Message sent! I\'ll get back to you soon.',
        'contact.err': 'Couldn\'t send it. Try again or email me directly.',

        'footer.made': 'built with Three.js, coffee and lots of Java',
        'year': 'year', 'years': 'years'
    }
};

const listeners = new Set();

function detectLang() {
    const saved = localStorage.getItem('lang');
    if (saved === 'pt' || saved === 'en') return saved;
    return (navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

let current = detectLang();

export const getLang = () => current;

export function t(key) {
    return STRINGS[current][key] ?? STRINGS.pt[key] ?? key;
}

// Resolve valores {pt, en} ou strings simples
export function L(value) {
    if (value == null) return '';
    if (typeof value === 'object' && !Array.isArray(value)) return value[current] ?? value.pt ?? '';
    return value;
}

export function onLangChange(fn) {
    listeners.add(fn);
}

export function applyStatic() {
    document.documentElement.lang = current === 'pt' ? 'pt-BR' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const v = t(el.dataset.i18n);
        if (typeof v === 'string') el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
    });
    const label = document.getElementById('langLabel');
    if (label) label.textContent = current === 'pt' ? 'EN' : 'PT';
}

export function setLang(lang) {
    current = lang;
    localStorage.setItem('lang', lang);
    applyStatic();
    listeners.forEach(fn => fn(lang));
}

export function toggleLang() {
    setLang(current === 'pt' ? 'en' : 'pt');
}
