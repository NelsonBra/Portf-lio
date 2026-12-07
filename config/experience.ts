import { ValidCategory, ValidExpType, ValidSkills } from "./constants";

interface PagesInfoInterface {
  title: string;
  imgArr: string[];
  description?: string;
  /** "phone" shows images as narrow mobile screenshots side by side */
  layout?: "wide" | "phone";
}

interface DescriptionDetailsInterface {
  paragraphs: string[];
  bullets: string[];
}

export interface ExperienceInterface {
  id: string;
  type: ValidExpType;
  companyName: string;
  /** My role in the project */
  role?: string;
  /** Short line shown under the title, e.g. who it was built for */
  tagline?: string;
  category: ValidCategory[];
  shortDescription: string;
  websiteLink?: string;
  githubLink?: string;
  techStack: ValidSkills[];
  startDate: Date;
  endDate: Date | "Present";
  /** Logo of the product / client */
  companyLogoImg: any;
  /** Main screenshot used on cards and as the hero of the project page */
  coverImg: string;
  /** Background behind the cover screenshot (Tailwind class) */
  coverBg?: string;
  /** Short facts shown on the project page, e.g. scale of the product */
  metrics?: { value: string; label: string }[];
  descriptionDetails: DescriptionDetailsInterface;
  pagesInfoArr: PagesInfoInterface[];
}

export const Experiences: ExperienceInterface[] = [
  {
    id: "tolex",
    companyName: "Tolex — CRM de Vendas",
    tagline: "SaaS de CRM feito em Angola · tolex.ao",
    role: "Conceção, arquitetura e desenvolvimento full-stack",
    type: "Professional",
    category: ["Full Stack", "CRM", "Automação"],
    shortDescription:
      "CRM de vendas angolano que substitui o WhatsApp e o Excel: pipeline, clientes, receita, metas e automações num só lugar, com pagamentos em Kwanzas e app no telemóvel.",
    websiteLink: "https://www.tolex.ao",
    techStack: [
      "React",
      "Typescript",
      "Vite",
      "Supabase",
      "PostgreSQL",
      "React Query",
      "Tailwind CSS",
    ],
    startDate: new Date("2025-01-01"),
    endDate: "Present",
    companyLogoImg: "/experience/tolex/hero.jpg",
    coverImg: "/experience/tolex/dashboard.jpg",
    coverBg: "bg-[#0b0a10]",
    metrics: [
      { value: "600+", label: "empresas ativas (tolex.ao)" },
      { value: "2 700+", label: "commits" },
      { value: "450+", label: "migrações de base de dados" },
      { value: "30+", label: "edge functions" },
    ],
    pagesInfoArr: [
      {
        title: "Landing page e aquisição",
        description:
          "Site público com proposta de valor, comparação, preços em Kwanzas e onboarding por 500 Kz — pré-renderizado (SSR) para SEO.",
        imgArr: ["/experience/tolex/hero.jpg"],
      },
      {
        title: "Dashboard financeiro",
        description:
          "Receita, custo, lucro bruto, margem e pipeline aberto em tempo real, funil de conversão e taxa de conversão por etapa, com exportação em PDF.",
        imgArr: ["/experience/tolex/dashboard.jpg"],
      },
      {
        title: "Pipeline Kanban",
        description:
          "Negócios organizados por etapas com drag-and-drop, vários funis, filtros por comercial e criação rápida de negócios.",
        imgArr: ["/experience/tolex/pipeline.jpg"],
      },
      {
        title: "Mobile-first e app instalável",
        description:
          "Toda a experiência funciona no telemóvel e pode ser instalada como app (PWA) para a equipa trabalhar no terreno.",
        imgArr: ["/experience/tolex/mobile.jpg"],
        layout: "phone",
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "O Tolex nasceu de um problema comum nas empresas angolanas: as vendas vivem no WhatsApp e em folhas de Excel, e o custo disso aparece nos negócios que não se fecham. Concebi e desenvolvi um CRM pensado para o mercado local — em português de Angola, com preços e pagamentos em Kwanzas e operação no telemóvel.",
        "É uma plataforma SaaS multi-empresa (multi-tenant) com front-end em React + TypeScript e back-end em Supabase (PostgreSQL, Row Level Security, Edge Functions e cron jobs). Integra pagamentos via Multicaixa Express (EMIS) e referências ProxyPay, e-mail com Google OAuth, um agente de WhatsApp com IA e proteção anti-bot com Cloudflare Turnstile.",
        "Além do pipeline e do dashboard, o produto inclui metas com alertas, deteção de clientes inativos, automações pós-venda personalizáveis, ranking da equipa, formulários com rastreio UTM e relatórios exportáveis em PDF.",
      ],
      bullets: [
        "Pipeline Kanban com vários funis, drag-and-drop e filtros por comercial.",
        "Dashboard financeiro: receita, custo, margem e funil de conversão em tempo real.",
        "Pagamentos em Kwanzas: Multicaixa Express (EMIS), referência ProxyPay e transferência.",
        "Automações pós-venda e regras personalizadas, sem limite.",
        "Agente WhatsApp com IA que qualifica contactos e regista tudo no CRM.",
        "Arquitetura multi-tenant com Supabase: RLS, Edge Functions, cron e backoffice de administração.",
        "PWA instalável e landing page pré-renderizada para SEO.",
      ],
    },
  },
  {
    id: "tolex-comunidade",
    companyName: "Tolex Comunidade — Consultores",
    tagline: "Plataforma da comunidade de consultores certificados Tolex",
    role: "Conceção e desenvolvimento full-stack (app do consultor + backoffice)",
    type: "Professional",
    category: ["Full Stack", "CRM", "UI/UX"],
    shortDescription:
      "Plataforma que liga empresas a consultores certificados do CRM Tolex: diretório público, app do consultor (pedidos, agenda, receita, academy) e backoffice de gestão, avaliações e pagamentos.",
    techStack: ["React", "Typescript", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL"],
    startDate: new Date("2026-09-30"),
    endDate: "Present",
    companyLogoImg: "/experience/consultores/home.jpg",
    coverImg: "/experience/consultores/diretorio.jpg",
    metrics: [
      { value: "3", label: "áreas: público, consultor e backoffice" },
      { value: "28", label: "migrações de base de dados" },
      { value: "24 h", label: "prazo de resposta a pedidos, automatizado" },
      { value: "2", label: "edge functions (e-mails e convites)" },
    ],
    pagesInfoArr: [
      {
        title: "Site público e diretório de consultores",
        description:
          "Página de entrada e diretório com filtros por província, setor e especialidade, ordenado pelo Tolex Score de cada consultor.",
        imgArr: ["/experience/consultores/home.jpg", "/experience/consultores/diretorio.jpg"],
      },
      {
        title: "App do consultor",
        description:
          "Painel inicial, ofertas de pedidos com resposta em 24 h, agenda Kanban de sessões e receita com pedidos de saque.",
        imgArr: [
          "/experience/consultores/consultor-inicio.jpg",
          "/experience/consultores/consultor-pedidos.jpg",
          "/experience/consultores/consultor-agenda.jpg",
          "/experience/consultores/consultor-receita.jpg",
        ],
      },
      {
        title: "Backoffice",
        description:
          "Gestão de consultores (nível, limite de clientes, suspensão), pedidos, pagamentos aos consultores e avaliações dos clientes.",
        imgArr: [
          "/experience/consultores/bo-consultores.jpg",
          "/experience/consultores/bo-pedidos.jpg",
          "/experience/consultores/bo-pagamentos.jpg",
          "/experience/consultores/bo-avaliacoes.jpg",
        ],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "A Tolex Comunidade é a plataforma que liga as empresas que usam o CRM Tolex a consultores certificados para implementação, automações e formação de equipas comerciais. Cada empresa encontra o consultor certo e cada consultor gere os seus clientes, sessões e receita num só lugar.",
        "Construí três áreas sobre a mesma base: o site público com o diretório de consultores, a app do consultor (convite, onboarding, pedidos, agenda, receita e academy) e o backoffice de gestão. A lógica de negócio vive na base de dados Supabase/PostgreSQL, com Row Level Security, auditoria e tarefas agendadas com pg_cron.",
      ],
      bullets: [
        "Pedidos com prazo de 24 h: sem resposta, passam automaticamente ao consultor seguinte.",
        "Agenda com regras de sessões (1.ª sessão 4 h, seguintes 1 h) e sem sobreposição.",
        "Avaliações dos clientes por link único e Tolex Score recalculado automaticamente.",
        "Receita e pedidos de saque, com registo de pagamentos e IBAN auditados no backoffice.",
        "Convites, verificação de documentos e níveis de consultor geridos pelo backoffice.",
        "Envio de e-mails transacionais por Edge Functions (caixa de saída com pg_cron + pg_net).",
      ],
    },
  },
  {
    id: "vitrine-virtual-ispaj",
    companyName: "Vitrine Virtual Académica — ISPAJ",
    tagline: "Trabalho de Fim de Curso · defendido e aprovado",
    role: "Projeto de licenciatura: análise, conceção e desenvolvimento full-stack",
    type: "Academic",
    category: ["Full Stack", "Backend", "Web Dev"],
    shortDescription:
      "Sistema académico do ISPAJ com portal do estudante e backoffice: pagamento de propinas e emolumentos, comprovativos, calendário, horários, regulamentos e momentos do instituto.",
    githubLink: "https://github.com/NelsonBra/my-project",
    techStack: ["Next.js", "React", "Node.js", "express.js", "MySQL", "Knex.js", "Socket.io", "Tailwind CSS"],
    startDate: new Date("2025-04-22"),
    endDate: new Date("2026-06-30"),
    companyLogoImg: "/experience/tfc/bo-login.png",
    coverImg: "/experience/tfc/bo-estatisticas.png",
    pagesInfoArr: [
      {
        title: "Portal do estudante — pagamentos online",
        description:
          "O aluno entra na sua área, paga propinas e emolumentos com envio de comprovativo e acompanha o estado de cada pagamento (pendente ou pago) por ano letivo.",
        imgArr: [
          "/experience/tfc/aluno-inicio.jpg",
          "/experience/tfc/aluno-emolumentos.jpg",
          "/experience/tfc/aluno-propinas.jpg",
          "/experience/tfc/aluno-historico.jpg",
        ],
      },
      {
        title: "Perfil, momentos e acesso",
        description:
          "Perfil académico do aluno, vitrine de momentos do instituto com fotos e vídeos, e login do portal.",
        imgArr: [
          "/experience/tfc/aluno-perfil.jpg",
          "/experience/tfc/aluno-momentos.png",
          "/experience/tfc/aluno-login.jpg",
        ],
      },
      {
        title: "Backoffice administrativo",
        description:
          "Dashboard com estudantes e pagamentos por mês, validação de pagamentos, gestão de estudantes matriculados, calendário académico e regulamentos em PDF.",
        imgArr: [
          "/experience/tfc/bo-dashboard.png",
          "/experience/tfc/bo-pagamento.png",
          "/experience/tfc/bo-estudantes.png",
          "/experience/tfc/bo-calendario.png",
          "/experience/tfc/bo-regulamentos.png",
        ],
      },
      {
        title: "Arquitetura",
        description:
          "Frontoffice e backoffice sobre a mesma API e base de dados relacional, com o fluxo de validação e estado dos pagamentos (pendente, pago, cancelado).",
        imgArr: ["/experience/tfc/arquitetura.png"],
        layout: "phone",
      },
      {
        title: "Defesa e graduação",
        description:
          "O projeto foi defendido e aprovado, e com ele concluí a licenciatura em Engenharia Informática no ISPAJ.",
        imgArr: [
          "/experience/tfc/graduacao-retrato.jpg",
          "/experience/tfc/graduacao-diploma.jpg",
          "/experience/tfc/graduacao-campus.jpg",
          "/experience/tfc/graduacao-capelo.jpg",
        ],
        layout: "phone",
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Projeto do meu Trabalho de Fim de Curso, defendido e aprovado, com o qual concluí a licenciatura em Engenharia Informática no ISPAJ (Instituto Superior Politécnico Alvorecer da Juventude). A Vitrine Virtual digitaliza o acesso à informação académica e o processo de pagamento de propinas e emolumentos, tornando estes processos acessíveis online a estudantes e à administração.",
        "A solução tem três partes: o portal do estudante em Next.js, o backoffice administrativo em Next.js + TypeScript e uma API REST em Node.js/Express com base de dados MySQL gerida por migrações Knex. As notificações em tempo real usam Socket.io.",
      ],
      bullets: [
        "Pagamento de propinas e emolumentos por serviço e ano letivo, com envio de comprovativo.",
        "Validação de pagamentos no backoffice e geração de recibos em PDF.",
        "Gestão de cursos, estudantes, tipos e categorias de emolumentos e preços por curso.",
        "Calendário académico, calendário de provas e horários de aulas.",
        "Publicação de regulamentos (PDF) e momentos do instituto com fotos e vídeos.",
        "Autenticação JWT, recuperação de password por e-mail e notificações em tempo real.",
      ],
    },
  },
  {
    id: "la-gran-via",
    companyName: "La Gran Via — Reservas",
    tagline: "Sistema de reservas hoteleiras · NewData Solutions",
    role: "Arquitetura & desenvolvimento front-end",
    type: "Professional",
    category: ["Full Stack", "Web Dev", "UI/UX"],
    shortDescription:
      "Plataforma de reservas online do hotel La Gran Via (Kilamba): pesquisa de disponibilidade, reserva de quartos, área de cliente e backoffice de gestão.",
    websiteLink: "https://reservas.lagranvia-kilamba.co.ao",
    techStack: ["Typescript", "React", "Next.js", "Refine", "Tailwind CSS"],
    startDate: new Date("2022-03-01"),
    endDate: new Date("2025-01-01"),
    companyLogoImg: "/experience/lagran/logo.png",
    coverImg: "/experience/lagran/front3.png",
    pagesInfoArr: [
      {
        title: "Página inicial e pesquisa",
        description:
          "Hero com pesquisa de disponibilidade por datas de check-in/check-out, número de hóspedes, tipo de quarto e modalidade (diária).",
        imgArr: [
          "/experience/lagran/WhatsApp Image 2025-05-21 at 14.25.35_cd168a5c.jpg",
          "/experience/lagran/Untitled.png",
        ],
        layout: "phone",
      },
      {
        title: "Fluxo de reserva",
        description:
          "Formulário em etapas com dados do(s) hóspede(s), confirmações e detalhes do quarto (capacidade, disponibilidade). Antes disso: listagem de quartos com preço/categoria e login/registo do cliente (imagem de capa).",
        imgArr: ["/experience/lagran/front4.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Na NewData Solutions liderei o desenvolvimento front-end das duas aplicações que compõem o sistema de reservas do hotel La Gran Via: o Frontoffice, onde o cliente pesquisa e reserva, e o Backoffice, onde a equipa do hotel gere quartos, hóspedes e reservas.",
        "O foco foi uma experiência rápida e clara em qualquer dispositivo — a maioria das reservas acontece no telemóvel — com formulários dinâmicos, validações e feedback em cada passo do processo.",
        "Fui também responsável pela arquitetura, estrutura e organização das duas bases de código, garantindo escalabilidade e facilidade de manutenção.",
      ],
      bullets: [
        "Ecrãs de autenticação, dashboards interativos e formulários de reserva dinâmicos.",
        "CRUD completo de quartos, hóspedes e reservas, integrado com as APIs do back-end.",
        "Dashboards analíticos e interfaces de administração para acompanhamento das reservas em tempo real.",
        "Interface 100% responsiva, pensada primeiro para mobile.",
        "Arquitetura e organização do código do Frontoffice e Backoffice.",
      ],
    },
  },
  {
    id: "gestihotels-backoffice",
    companyName: "GestiHotels — Backoffice de Reservas",
    tagline: "Gestão hoteleira para o La Gran Via · NewData / Disruptiva",
    role: "Principal autor do backoffice e contribuidor da API",
    type: "Professional",
    category: ["Full Stack", "Frontend", "Backend"],
    shortDescription:
      "Backoffice de gestão hoteleira: reservas individuais e de grupo, plano de quartos, quartos, tarifas e pacotes, clientes, F&B, relatórios e fecho do dia, com faturação e pagamentos integrados.",
    techStack: ["React", "Typescript", "Refine", "Ant Design", "Vite", "Node.js", "express.js", "MySQL", "Knex.js", "Docker"],
    startDate: new Date("2024-09-25"),
    endDate: "Present",
    companyLogoImg: "/experience/gestihotels/login.jpg",
    coverImg: "/experience/gestihotels/booking.jpg",
    metrics: [
      { value: "380+", label: "commits meus no backoffice (~75%)" },
      { value: "520+", label: "commits meus na API" },
      { value: "25+", label: "módulos de gestão" },
      { value: "2024", label: "início do projeto" },
    ],
    pagesInfoArr: [
      {
        title: "Reservas",
        description:
          "Lista de reservas com estado, método de pagamento, datas e pacote, e painel de detalhe com pagamento, preço total e datas de check-in e check-out.",
        imgArr: ["/experience/gestihotels/booking.jpg", "/experience/gestihotels/booking-detalhe.jpg"],
      },
      {
        title: "Quartos e ocupação",
        description:
          "Plano de quartos semanal com a ocupação de cada quarto e gestão do inventário de quartos por tipo e estado operacional.",
        imgArr: ["/experience/gestihotels/room-plan.jpg", "/experience/gestihotels/rooms.jpg"],
      },
      {
        title: "Acesso e configuração",
        description:
          "Login do backoffice com sessão expirável e configurações do sistema, como perfis de acesso e relógios do dashboard.",
        imgArr: ["/experience/gestihotels/login.jpg", "/experience/gestihotels/settings.jpg"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "O GestiHotels é a plataforma de gestão hoteleira desenvolvida na NewData / Disruptiva e usada pelo hotel La Gran Via, no Kilamba. Este é o backoffice onde a equipa do hotel gere reservas, quartos, tarifas, clientes, restauração e o fecho de cada dia.",
        "Sou o principal autor do backoffice, construído em React + TypeScript com Refine e Ant Design, e contribuo para a API em Node.js/Express com MySQL, migrações e deploy com Docker e cPanel. A API integra pagamentos (ProxyPay e PayPal), envio de e-mails e faturação eletrónica junto da AGT.",
      ],
      bullets: [
        "Reservas individuais e de grupo, com estados, pagamentos e encargos por reserva.",
        "Plano de quartos semanal e gestão de quartos, tipos de quarto, pacotes, comodidades e descontos.",
        "Módulo F&B: pedidos de cozinha e bar, gestão de mesas e histórico.",
        "Relatórios de receita e reservas, e fecho do dia.",
        "Gestão de clientes, utilizadores e perfis de acesso (controlo de permissões por função).",
        "Integração com pagamentos ProxyPay/PayPal e faturação eletrónica AGT pela API.",
      ],
    },
  },
];

export const featuredExperiences = Experiences.slice(0, 3);
