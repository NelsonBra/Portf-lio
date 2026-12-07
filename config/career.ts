import { ValidSkills } from "./constants";

export interface CareerExperienceInterface {
  id: string;
  position: string;
  company: string;
  location: string;
  startDate: Date;
  endDate: Date | "Present";
  description: string[];
  skills: ValidSkills[];
  companyUrl?: string;
  logo?: string;
}

export const careerExperiences: CareerExperienceInterface[] = [
  {
    id: "crima",
    position: "Desenvolvedor & Especialista em Automação",
    company: "Crima",
    location: "Luanda, Angola",
    startDate: new Date("2025-01-01"),
    endDate: "Present",
    description: [
      "Desenvolvimento e integração de fluxos de automação com n8n para otimização de processos comerciais e operacionais.",
      "Gestão e configuração dos CRMs Pipedrive e RD Station: automação de pipelines, recuperação de vendas e nutrição de leads.",
      "Desenvolvimento de aplicações web com Lovable e infraestrutura cloud via EasyPanel e Supabase.",
      "Utilização de CloudCode para desenvolvimento assistido por IA, acelerando a entrega de funcionalidades.",
    ],
    skills: ["n8n", "Pipedrive", "RD Station", "Lovable", "Supabase", "EasyPanel", "CloudCode"],
  },
  {
    id: "uheya",
    position: "Programador Full-Stack",
    company: "Uheya",
    location: "Luanda, Angola",
    startDate: new Date("2023-01-01"),
    endDate: new Date("2025-01-01"),
    description: [
      "Desenvolvimento full-stack de aplicações web com React, Next.js e Node.js.",
      "Implementação de soluções back-end com PHP e Laravel e gestão de bases de dados MySQL.",
    ],
    skills: ["React", "Next.js", "Node.js", "PHP", "Laravel", "MySQL"],
  },
  {
    id: "newdata",
    position: "Programador Full-Stack",
    company: "NewData Solutions",
    location: "Luanda, Angola",
    startDate: new Date("2022-01-01"),
    endDate: new Date("2025-01-01"),
    description: [
      "Desenvolvimento full-stack de aplicações web com React, Next.js, Node.js, SQL Server e MySQL.",
      "Liderança do front-end do Frontoffice e Backoffice do sistema de reservas do hotel La Gran Via.",
      "Administração de websites e servidores via cPanel: gestão de e-mails, backups e configurações de DNS.",
    ],
    skills: ["Typescript", "React", "Next.js", "Refine", "Node.js", "SQL Server", "MySQL", "cPanel"],
  },
];
