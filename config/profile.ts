// Content taken from the CV (assets/CV_Nelson_Bravo_2025.pdf)

export const profile = {
  headline: "Construo produtos web e automações que fazem o negócio andar mais rápido.",
  summary:
    "Engenheiro Informático com mais de 5 anos de experiência em desenvolvimento full-stack. Especializado em aplicações web modernas com React, Next.js e Node.js, com crescente atuação em automação de processos de negócio, integração de CRMs e ferramentas No-Code/Low-Code. Orientado à qualidade, eficiência e entrega de valor real em cada projeto.",
};

export const stats = [
  { value: "5+", label: "Anos de experiência" },
  { value: "3", label: "Empresas" },
  { value: "20+", label: "Tecnologias" },
  { value: "2", label: "CRMs integrados" },
];

export const services = [
  {
    icon: "code",
    title: "Desenvolvimento Full-Stack",
    description:
      "Aplicações web modernas, rápidas e responsivas com React, Next.js, Node.js e Laravel — do front-end à base de dados.",
    tags: ["React", "Next.js", "Node.js", "Laravel"],
  },
  {
    icon: "workflow",
    title: "Automação de Processos",
    description:
      "Fluxos com n8n que ligam sistemas, eliminam tarefas manuais e integram APIs e pipelines de dados.",
    tags: ["n8n", "APIs", "Webhooks", "Supabase"],
  },
  {
    icon: "crm",
    title: "CRM & Vendas",
    description:
      "Configuração de Pipedrive e RD Station: pipelines automatizados, recuperação de vendas e nutrição de leads.",
    tags: ["Pipedrive", "RD Station", "Funis"],
  },
] as const;

export const skillGroups = [
  {
    title: "Front-end",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Refine", "Tailwind CSS"],
  },
  { title: "Back-end", items: ["Node.js", "Express", "PHP", "Laravel"] },
  { title: "Bases de Dados & ORMs", items: ["MySQL", "SQL Server", "Supabase", "Prisma ORM", "Knex.js"] },
  { title: "Automação & No-Code", items: ["n8n", "Lovable", "CloudCode"] },
  { title: "CRM & Vendas", items: ["Pipedrive", "RD Station"] },
  { title: "Infra & DevOps", items: ["Docker", "EasyPanel", "cPanel", "Git", "Linux (CentOS)"] },
  { title: "Testes & APIs", items: ["Postman", "Swagger (OpenAPI)", "APIs REST"] },
  { title: "Desktop & Outros", items: ["C#", "WordPress", "Pacote Office"] },
];

export const education: {
  title: string;
  institution: string;
  period: string;
  note: string;
  image?: string;
  link?: { href: string; label: string };
}[] = [
  {
    title: "Licenciatura em Engenharia Informática",
    institution: "Instituto Superior Politécnico Alvorecer da Juventude (ISPAJ)",
    period: "2020 – 2026",
    note: "Licenciado · Projeto final defendido e aprovado · Bolseiro do INAGBE",
    image: "/experience/tfc/graduacao-retrato.jpg",
    link: { href: "/experience/vitrine-virtual-ispaj", label: "Ver o projeto final" },
  },
  {
    title: "Ensino Secundário — Ciências Físicas e Biológicas",
    institution: "",
    period: "2016 – 2019",
    note: "",
  },
];

export const certifications = [
  {
    title: "Seeds for the Future",
    issuer: "Unitel & Huawei",
    period: "2024",
    description: "Tecnologias emergentes: 5G, Inteligência Artificial e Cloud Computing.",
  },
  {
    title: "Automação de Processos com n8n",
    issuer: "Online",
    period: "2024 – 2025",
    description: "Fluxos automatizados, integração de APIs e pipelines de dados.",
  },
  {
    title: "Gestão de CRM & Recuperação de Vendas",
    issuer: "Online",
    period: "2024 – 2025",
    description: "Pipedrive, RD Station, automação de funis comerciais e recuperação de vendas.",
  },
  {
    title: "Curso de Hardware e Informática",
    issuer: "PC Center",
    period: "2021",
    description: "",
  },
];

export const languages = [
  { name: "Português", level: "Nativo" },
  { name: "Inglês", level: "Intermédio — leitura e escrita técnica" },
];
