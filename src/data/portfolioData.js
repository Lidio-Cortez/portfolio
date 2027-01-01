// =====================================================================
//  TODO O CONTEÚDO DO PORTFÓLIO ESTÁ AQUI.
//  Para actualizar textos, projectos, serviços ou contactos,
//  muda só este ficheiro. Os componentes lêem tudo daqui.
// =====================================================================
import {
  Globe, LayoutDashboard, Layers, Plug, Wrench, MonitorSmartphone,
  MessagesSquare, FileText, Code2, Rocket,
} from 'lucide-react';

export const PERSONAL_INFO = {
  name: 'Lídio Cortez',
  shortName: 'Lídio',
  role: 'Desenvolvedor Web Fullstack',
  location: 'Luanda, Angola',
  available: true, // false esconde o selo "Disponível para novos projectos"
  photo: '/profile.png',
  cv: '/Lidio_Cortez_CV.pdf',
  email: 'lidio334cortez@gmail.com',
  phone: '+244 940 200 769',
  whatsapp: '244940200769', // formato internacional, sem + nem espaços
  github: 'https://github.com/Lidio-Cortez',
  linkedin: 'https://www.linkedin.com/in/lidio-cortez',
  // Cria uma conta gratuita em https://formspree.io, cria um formulário e cola aqui o endereço
  // (ex.: https://formspree.io/f/abcdwxyz). Enquanto estiver vazio, o botão "Enviar por e-mail"
  // abre o programa de e-mail do visitante com a mensagem já escrita.
  formspreeEndpoint: '',
};

export const HERO = {
  headline: ['Transformo ideias em', 'sistemas web', 'que funcionam.'],
  subtitle:
    'Desenvolvo websites, sistemas de gestão e plataformas SaaS com Laravel, React e MySQL, do design à base de dados, prontos para o seu negócio crescer.',
};

export const STATS = [
  { value: '4+', label: 'Anos de experiência' },
  { value: '30+', label: 'Projectos entregues' },
  { value: '20+', label: 'Clientes satisfeitos' },
  { value: '100%', label: 'Compromisso' },
];

// ---------------------------------------------------------------------
//  SERVIÇOS: aparecem na secção "Serviços" e no formulário de contacto
// ---------------------------------------------------------------------
export const SERVICES = [
  {
    id: 'website',
    title: 'Websites e landing pages',
    description: 'Sites institucionais rápidos, bonitos e prontos para o telemóvel, que apresentam a sua empresa e trazem clientes.',
    icon: Globe,
    tags: ['React', 'Tailwind', 'SEO'],
  },
  {
    id: 'sistema',
    title: 'Sistemas de gestão à medida',
    description: 'Sistemas para escolas, vendas, stock, clínicas ou RH, feitos para a forma como o seu negócio trabalha.',
    icon: LayoutDashboard,
    tags: ['Laravel', 'MySQL', 'Relatórios PDF'],
  },
  {
    id: 'saas',
    title: 'Plataformas SaaS',
    description: 'Plataformas com várias empresas ou escolas, planos, subscrições e painel de administração.',
    icon: Layers,
    tags: ['Multi-empresa', 'Planos', 'Facturação'],
  },
  {
    id: 'api',
    title: 'APIs e integrações',
    description: 'APIs REST e integração com pagamentos (Multicaixa Express, referências), e-mail, SMS e outros serviços.',
    icon: Plug,
    tags: ['REST', 'Pagamentos', 'Webhooks'],
  },
  {
    id: 'manutencao',
    title: 'Manutenção e melhorias',
    description: 'Correcção de erros, novas funcionalidades e melhoria de desempenho em sistemas que já existem.',
    icon: Wrench,
    tags: ['Bugs', 'Desempenho', 'Suporte'],
  },
  {
    id: 'desktop',
    title: 'Aplicações desktop',
    description: 'Aplicações Windows em C# para controlo interno, a funcionar mesmo sem Internet.',
    icon: MonitorSmartphone,
    tags: ['C#', 'Windows', 'SQL Server'],
  },
];

export const BUDGETS = ['Ainda não sei', 'Até 150 000 Kz', '150 000 – 500 000 Kz', '500 000 – 1 500 000 Kz', 'Mais de 1 500 000 Kz'];
export const DEADLINES = ['Sem pressa', 'Até 1 mês', '1 a 3 meses', 'Urgente'];

// ---------------------------------------------------------------------
//  PROJECTOS
//  live  → endereço do site publicado (ex.: Vercel). Mostra o botão "Ver site".
//  video → para sistemas com backend: link do YouTube (pode ser "Não listado"),
//          do Google Drive (partilhado com "qualquer pessoa com o link")
//          ou um ficheiro .mp4 posto em public/videos (ex.: '/videos/palanca.mp4').
//          Mostra o botão "Ver demo", que abre o vídeo.
//  repo  → link do GitHub. Vazio = mostra "Código privado".
//  type  → 'frontend' | 'fullstack' | 'desktop' (usado nos filtros)
// ---------------------------------------------------------------------
export const PROJECTS = [
  {
    id: 'palanca-school',
    title: 'Palanca School',
    category: 'SaaS · Gestão escolar',
    type: 'fullstack',
    featured: true,
    year: '2026',
    description:
      'Plataforma SaaS de gestão escolar para várias escolas, do ensino primário ao secundário: matrículas, turmas, notas, propinas, pagamentos por Multicaixa, planos de subscrição e relatórios em PDF.',
    highlights: ['Várias escolas na mesma plataforma', 'Pagamentos Multicaixa', 'Planos e facturação', 'Relatórios PDF'],
    stack: ['Laravel', 'MySQL', 'Blade', 'Tailwind CSS'],
    img: '/palanca_school.png',
    live: '',
    video: '', // ← cola aqui o link do vídeo de demonstração
    repo: '',  // ← cola aqui o link do GitHub (ou deixa vazio se for privado)
  },
  {
    id: 'elimy-metal',
    title: 'Elimy Metal',
    category: 'Landing page · Empresa',
    type: 'frontend',
    year: '2026',
    description:
      'Landing page de uma empresa angolana de Viana que produz e vende utensílios de cozinha (panelas, colheres, garfos…).',
    highlights: ['Design responsivo', 'Apresentação de produtos', 'Publicado na Vercel'],
    stack: ['React', 'Tailwind', 'Vercel'],
    img: '/elimy_metal.png',
    live: 'https://elimy-metal.vercel.app/',
    video: '',
    repo: '', // ← ex.: 'https://github.com/Lidio-Cortez/elimy-metal'
  },
  {
    id: 'nexus',
    title: 'Nexus',
    category: 'B2B · E-commerce',
    type: 'fullstack',
    year: 'Em curso',
    description:
      'Marketplace empresarial rápido e seguro, desenhado para simplificar compras entre empresas.',
    highlights: ['Catálogo B2B', 'Pedidos e cotações'],
    stack: ['Laravel', 'React', 'MySQL'],
    img: '', // sem imagem → mostra uma capa gerada automaticamente
    live: '',
    video: '',
    repo: '',
  },
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'Todos' },
  { id: 'fullstack', label: 'Fullstack' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'desktop', label: 'Desktop' },
];

// ---------------------------------------------------------------------
//  STACK
// ---------------------------------------------------------------------
export const STACK = [
  { group: 'Backend', items: ['PHP', 'Laravel', 'Java', 'C#', 'APIs REST', 'MVC'] },
  { group: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Blade', 'Bootstrap'] },
  { group: 'Bases de dados', items: ['MySQL', 'PostgreSQL', 'SQL Server'] },
  { group: 'Ferramentas', items: ['Git', 'GitHub', 'VS Code', 'Insomnia', 'Vercel', 'Laragon'] },
];

export const MARQUEE = ['Laravel', 'React', 'TypeScript', 'MySQL', 'Tailwind CSS', 'PHP', 'Java', 'PostgreSQL', 'APIs REST', 'C#', 'Git'];

// ---------------------------------------------------------------------
//  SOBRE / PERCURSO
// ---------------------------------------------------------------------
export const ABOUT = {
  paragraphs: [
    'Sou desenvolvedor web fullstack em Luanda, licenciado em Engenharia Informática pelo INSTIC. Trabalho sobretudo no backend com PHP e Laravel, e construo interfaces modernas com React e Tailwind.',
    'Já desenvolvi e mantive sistemas de gestão escolar, de vendas, hospitalares e de recursos humanos. Gosto de perceber o problema do cliente antes de escrever código e de entregar sistemas simples de usar, rápidos e fáceis de manter.',
  ],
};

export const TIMELINE = [
  { period: '2025 – actual', title: 'Desenvolvedor Web Fullstack e Desktop', place: 'WoboTec', text: 'Manutenção e evolução de sistemas de gestão (escolar, vendas, hospitalar, RH), novas funcionalidades e análise de requisitos.' },
  { period: '2021 – 2024', title: 'Licenciatura em Engenharia Informática', place: 'INSTIC', text: 'Formação em engenharia de software, bases de dados e redes.' },
  { period: '2020 – 2021', title: 'Técnico de Informática e Programador', place: 'OrgMaf', text: 'Aplicações personalizadas para clientes e formação em lógica de programação e C.' },
  { period: '2019', title: 'Técnico de Internet (estágio)', place: 'Columbia Telecom', text: 'Instalação, diagnóstico e resolução de problemas de rede.' },
];

// ---------------------------------------------------------------------
//  COMO TRABALHO
// ---------------------------------------------------------------------
export const PROCESS = [
  { icon: MessagesSquare, title: 'Conversa', text: 'Falamos sobre o seu negócio, o problema e o que precisa. Sem custos.' },
  { icon: FileText, title: 'Proposta', text: 'Recebe uma proposta clara com funcionalidades, prazo e preço.' },
  { icon: Code2, title: 'Desenvolvimento', text: 'Construo por fases e mostro o progresso para ir validando.' },
  { icon: Rocket, title: 'Entrega e suporte', text: 'Publico o sistema, ensino a usar e dou suporte depois da entrega.' },
];

export const NAV_LINKS = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#projectos', label: 'Projectos' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#stack', label: 'Stack' },
  { href: '#contacto', label: 'Contacto' },
];
