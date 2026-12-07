import { Icons } from "@/components/common/icons";

export interface skillsInterface {
  name: string;
  description: string;
  rating: number;
  icon: any;
}

export const skillsUnsorted: skillsInterface[] = [
  {
    name: "React",
    description:
      "Interfaces ricas e reativas com componentes reutilizáveis, hooks e gestão de estado.",
    rating: 5,
    icon: Icons.react,
  },
  {
    name: "Next.js",
    description:
      "Aplicações rápidas e otimizadas para SEO com SSR, rotas, layouts e API routes.",
    rating: 5,
    icon: Icons.nextjs,
  },
  {
    name: "TypeScript",
    description:
      "Código tipado, mais seguro e fácil de manter em projetos de qualquer dimensão.",
    rating: 5,
    icon: Icons.typescript,
  },
  {
    name: "Node.js & Express",
    description:
      "APIs REST, integrações e serviços back-end performantes em JavaScript.",
    rating: 5,
    icon: Icons.nodejs,
  },
  {
    name: "n8n",
    description:
      "Automação de processos: fluxos, webhooks, integrações de APIs e pipelines de dados.",
    rating: 5,
    icon: Icons.workflow,
  },
  {
    name: "Pipedrive & RD Station",
    description:
      "Pipelines comerciais automatizados, recuperação de vendas e nutrição de leads.",
    rating: 4,
    icon: Icons.target,
  },
  {
    name: "PHP & Laravel",
    description:
      "Back-ends robustos com Laravel: autenticação, Eloquent, filas e APIs.",
    rating: 4,
    icon: Icons.laravel,
  },
  {
    name: "MySQL & SQL Server",
    description:
      "Modelação, consultas e administração de bases de dados relacionais.",
    rating: 4,
    icon: Icons.mysql,
  },
  {
    name: "Supabase",
    description:
      "Postgres gerido, autenticação e storage para entregar produtos rapidamente.",
    rating: 4,
    icon: Icons.supabase,
  },
  {
    name: "Prisma & Knex.js",
    description:
      "Acesso a dados tipado, migrações e query builders para Node.js.",
    rating: 4,
    icon: Icons.prisma,
  },
  {
    name: "Tailwind CSS",
    description:
      "Design consistente e responsivo com uma abordagem utility-first.",
    rating: 5,
    icon: Icons.tailwindcss,
  },
  {
    name: "Infra & DevOps",
    description:
      "Deploy e gestão de servidores com EasyPanel, cPanel, Git e Linux (CentOS).",
    rating: 4,
    icon: Icons.linux,
  },
  {
    name: "Docker",
    description:
      "Containerização de APIs e serviços com Dockerfile e Docker Compose, para ambientes de desenvolvimento e deploy consistentes.",
    rating: 4,
    icon: Icons.docker,
  },
  {
    name: "Postman & Swagger",
    description:
      "Testes de APIs REST com Postman (coleções, ambientes, autenticação) e documentação/teste de endpoints com Swagger (OpenAPI).",
    rating: 4,
    icon: Icons.postman,
  },
];

export const skills = skillsUnsorted
  .slice()
  .sort((a, b) => b.rating - a.rating);

export const featuredSkills = skills.slice(0, 6);
