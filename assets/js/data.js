// =====================================================================
//  DADOS DO PORTFÓLIO — edite aqui para atualizar o site.
//  Tudo que for contável (certificações, projetos, anos de experiência,
//  recomendações) é calculado automaticamente a partir destes dados,
//  do GitHub e do Firestore.
// =====================================================================

export const PROFILE = {
    name: 'João Pedro Moura Santos',
    shortName: 'João Moura',
    github: 'JoaoMouraS',
    linkedin: 'https://www.linkedin.com/in/joaomourasantos/',
    email: 'joaopedros639@gmail.com',
    phone: '+55 31 98920-6085',
    phoneHref: 'tel:+5531989206085',
    location: 'Belo Horizonte - MG',
    resume: './Joao Pedro Moura Santos - curriculo.pdf',
    // Início da carreira profissional (usado para calcular "anos de experiência")
    careerStart: '2025-07-01'
};

// Repositórios do GitHub que NÃO devem aparecer na lista de projetos
export const GITHUB_EXCLUDE = ['JoaoMouraS', 'my-portfolio', 'MyProfile'];

// Descrições/nomes melhores para repositórios do GitHub (sobrescreve o que vem da API)
export const REPO_OVERRIDES = {
    'Projeto_BotecoDoHudson': {
        title: 'Boteco do Hudson',
        pt: 'Plataforma full-stack para uma casa de shows: eventos, reservas, galeria e interação com clientes.',
        en: 'Full-stack platform for a live-music venue: events, reservations, gallery and customer engagement.'
    },
    'Sistema_De_Moeda_Estudantil': {
        title: 'Moeda Estudantil',
        pt: 'Sistema de mérito estudantil com moeda virtual: professores premiam alunos e empresas parceiras oferecem vantagens.',
        en: 'Student-merit system with a virtual currency: teachers reward students and partner companies offer perks.'
    },
    'Sistema-Aluguel-de-Carros': {
        title: 'Aluguel de Carros',
        pt: 'API REST em Java + Micronaut (MVC) para locação de veículos, contratos e análise financeira.',
        en: 'Java + Micronaut REST API (MVC) for car rentals, contracts and financial analysis.'
    },
    'TrabalhoFinal-DriveFlow': {
        title: 'DriveFlow',
        pt: 'Modelagem UML completa de uma plataforma de gestão e aluguel de veículos.',
        en: 'Complete UML design of a vehicle management and rental platform.'
    },
    'Sistema_de_Gestao_das_Olimpiadas-SGO': {
        title: 'Gestão das Olimpíadas (SGO)',
        pt: 'Sistema para competições, inscrição de atletas, alocação de locais e resultados — com histórias de usuário.',
        en: 'System for competitions, athlete registration, venue allocation and results — driven by user stories.'
    },
    'TrabalhoDeAeds-VooSeguro': {
        title: 'Voo Seguro',
        pt: 'Sistema para uma companhia aérea fictícia aplicando algoritmos e estruturas de dados.',
        en: 'System for a fictional airline applying algorithms and data structures.'
    },
    'Projeto-de-Pesquisa-em-Engenharia-de-Software': {
        title: 'Pesquisa: Testes com IA',
        pt: 'Pesquisa acadêmica avaliando ferramentas de teste de software baseadas em IA.',
        en: 'Academic research evaluating AI-based software testing tools.'
    },
    'AnaliseRepositorios': {
        title: 'Análises de Arquitetura',
        pt: 'Resumos de artigos sobre arquitetura, design patterns, microsserviços e modularização.',
        en: 'Article reviews on architecture, design patterns, microservices and modularization.'
    },
    'Contagem-de-operacoes': {
        title: 'Contagem de Operações',
        pt: 'Análise de complexidade de algoritmos contando operações em Java.',
        en: 'Algorithm complexity analysis by counting operations in Java.'
    },
    'Bootcamp_Blip': {
        title: 'Blip Logic',
        pt: 'Desafios de lógica de programação e estruturação de dados em JSON (Bootcamp Blip).',
        en: 'Programming logic challenges and JSON data structuring (Blip Bootcamp).'
    },
    'AWS_Lambda_Foundations': {
        title: 'AWS Lambda Foundations',
        pt: 'Estudos sobre AWS Lambda: funções serverless, gatilhos e boas práticas.',
        en: 'AWS Lambda studies: serverless functions, triggers and best practices.'
    },
    'AWS_Cloud_Practitioner_Essentials': {
        title: 'AWS Cloud Essentials',
        pt: 'Anotações sobre os fundamentos da nuvem AWS.',
        en: 'Notes on AWS cloud fundamentals.'
    },
    'Apptite': {
        title: 'Apptite',
        pt: 'Busca de restaurantes com filtros inteligentes de culinária e preço.',
        en: 'Restaurant search with smart cuisine and price filters.'
    }
};

// Projetos em destaque (com GIF). "repo" liga o card ao repositório do GitHub
// para puxar linguagem, estrelas e data de atualização automaticamente.
export const FEATURED = [
    {
        title: 'Plantei',
        gif: 'GIFS/Plantei.gif',
        link: 'https://planteicspc.vercel.app/',
        linkType: 'live',
        tags: ['React', 'Java', 'Spring Boot', 'MySQL', 'Docker'],
        pt: 'Plataforma full-stack para uma escola real, criada para aumentar o engajamento e o interesse dos alunos pelos estudos.',
        en: 'Full-stack platform for a real school, built to increase students\' engagement and interest in learning.'
    },
    {
        title: 'Apptite',
        repo: 'Apptite',
        gif: 'GIFS/APPTITE.gif',
        link: 'https://github.com/JoaoMouraS/Apptite',
        linkType: 'repo',
        tags: ['Java', 'Spring Boot', 'UX Design'],
        pt: 'Busca personalizada de restaurantes com filtros inteligentes de culinária e preço.',
        en: 'Personalized restaurant search with smart cuisine and price filters.'
    },
    {
        title: 'Thivor Automóveis',
        gif: 'GIFS/THIVOR.gif',
        link: null,
        linkType: 'private',
        tags: ['React', 'Java'],
        pt: 'Sistema de gestão para concessionária de veículos: estoque, clientes e vendas.',
        en: 'Management system for a car dealership: inventory, customers and sales.'
    },
    {
        title: 'InvestLux',
        gif: 'GIFS/InvestLux.gif',
        link: 'https://investlux.netlify.app',
        linkType: 'live',
        tags: ['HTML', 'CSS', 'JavaScript'],
        pt: 'Interface de gestão de investimentos com foco em clareza e experiência do usuário.',
        en: 'Investment management interface focused on clarity and user experience.'
    },
    {
        title: 'Eco Calc',
        gif: 'GIFS/ECOCalc.gif',
        link: null,
        linkType: 'private',
        tags: ['JavaScript', 'GitHub Copilot', 'IA'],
        pt: 'Calculadora de impacto ambiental de rotas brasileiras, desenvolvida com IA aplicada.',
        en: 'Environmental impact calculator for Brazilian routes, built with applied AI.'
    }
];

// Projeto em destaque "ao vivo"
export const CURRENT_PROJECT = {
    repo: 'Projeto_BotecoDoHudson',
    title: { pt: 'Plataforma do Boteco do Hudson', en: 'Boteco do Hudson Platform' },
    pt: 'Solução full-stack para uma casa de shows em BH, focada em melhorar a comunicação com os clientes. No roadmap: reconhecimento facial (Face ID) para resgate de fotos dos shows, pagamentos, reserva de mesas e agendamento para aniversários e dias de show.',
    en: 'Full-stack solution for a live-music venue in Belo Horizonte, focused on improving customer communication. On the roadmap: facial recognition (Face ID) to retrieve show photos, payments, table reservations and booking for birthdays and show nights.',
    tags: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Python', 'RabbitMQ', 'Face ID', { pt: 'Microsserviços', en: 'Microservices' }]
};

// Experiência profissional (end: null = atual). O status "atual" é calculado pela data.
export const EXPERIENCE = [
    {
        role: { pt: 'Desenvolvedor de Software', en: 'Software Developer' },
        org: 'Agência Experimental de Software — PUC Minas',
        start: '2025-07', end: '2026-12',
        bullets: {
            pt: [
                'Desenvolvimento full-stack com Java (Spring Boot) e React em projetos de transformação digital.',
                'Construção de uma solução de IA para suporte técnico em Concreto e Controle Tecnológico para a MRV.',
                'Melhoria do processo de recebimento e controle tecnológico de concreto.'
            ],
            en: [
                'Full-stack development with Java (Spring Boot) and React on digital transformation projects.',
                'Built an AI solution for technical support on Concrete and Technological Control for MRV.',
                'Improved the concrete receiving and technological control process.'
            ]
        },
        tags: ['Java', 'Spring Boot', 'React', 'IA']
    },
    {
        role: { pt: 'Assistente de Dados', en: 'Data Assistant' },
        org: 'MRV Engenharia e Participações S.A.',
        start: '2025-08', end: '2026-03',
        bullets: {
            pt: [
                'Automação de processos com Python, RPA e integrações com SAP S/4HANA.',
                'Levantamento e tradução de requisitos de negócio junto a Product Owners e stakeholders.',
                'Redução de erros e de tempo em operações manuais ao longo da esteira de produção.'
            ],
            en: [
                'Process automation with Python, RPA and SAP S/4HANA integrations.',
                'Gathered and translated business requirements with Product Owners and stakeholders.',
                'Reduced errors and time spent on manual operations across the production pipeline.'
            ]
        },
        tags: ['Python', 'RPA', 'SAP S/4HANA']
    },
    {
        role: { pt: 'Estagiário de TI', en: 'IT Intern' },
        org: 'CRC — Centro de Recursos Computacionais, PUC Minas',
        start: '2026-04', end: '2026-10',
        bullets: {
            pt: ['Suporte técnico de Nível 1 e 2 para usuários da instituição.'],
            en: ['Level 1 and 2 technical support for the university\'s users.']
        },
        tags: ['Suporte N1/N2', 'Infra']
    }
];

export const EDUCATION = [
    {
        course: { pt: 'Engenharia de Software', en: 'Software Engineering' },
        org: 'PUC Minas',
        start: '2023-08', end: '2028-06',
        note: { pt: 'Previsão de conclusão: 2028/1', en: 'Expected graduation: 2028/1' }
    },
    {
        course: { pt: 'Programação de Jogos Digitais', en: 'Digital Game Programming' },
        org: 'SENAI Horto',
        start: '2021-01', end: '2022-01',
        note: { pt: 'Curso técnico concluído', en: 'Technical course completed' }
    }
];

export const SKILLS = [
    { icon: 'fa-server', title: { pt: 'Backend', en: 'Backend' }, items: ['Java', 'Spring Boot', 'Python', 'C', 'C++', 'APIs REST'] },
    { icon: 'fa-laptop-code', title: { pt: 'Frontend', en: 'Frontend' }, items: ['React', 'React Native', 'JavaScript', 'Angular'] },
    { icon: 'fa-database', title: { pt: 'Banco de Dados', en: 'Databases' }, items: ['PostgreSQL', 'SQL Server', 'MySQL'] },
    { icon: 'fa-cloud', title: { pt: 'Cloud & Ferramentas', en: 'Cloud & Tools' }, items: ['Docker', 'AWS', 'Git', 'GitHub', 'IntelliJ', 'RPA', 'SAP'] },
    { icon: 'fa-users-gear', title: { pt: 'Metodologias', en: 'Methodologies' }, items: ['Scrum', 'Kanban'] },
    { icon: 'fa-language', title: { pt: 'Idiomas', en: 'Languages' }, items: [{ pt: 'Português nativo', en: 'Native Portuguese' }, { pt: 'Inglês intermediário', en: 'Intermediate English' }] }
];

// Certificações — o contador do topo é o tamanho desta lista.
export const CERTIFICATIONS = [
    { icon: 'fa-brands fa-aws', name: 'AWS Lambda Foundations', org: 'Amazon Web Services', year: 2026 },
    { icon: 'fa-solid fa-code', name: { pt: 'Lógica de Programação (27h)', en: 'Programming Logic (27h)' }, org: 'Blip / DIO', year: 2026 },
    { icon: 'fa-solid fa-flask', name: { pt: 'Agência Experimental de Software', en: 'Software Experimental Agency' }, org: 'PUC Minas', year: 2025 },
    { icon: 'fa-solid fa-brain', name: { pt: 'Introdução ao Machine Learning', en: 'Introduction to Machine Learning' }, org: 'Hype Data & AI', year: 2025 }
];
