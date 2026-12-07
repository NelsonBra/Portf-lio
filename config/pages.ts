import { ValidPages } from "./constants";

type PagesConfig = {
  [key in ValidPages]: {
    title: string;
    description: string;
    metadata: {
      title: string;
      description: string;
    };
  };
};

export const pagesConfig: PagesConfig = {
  home: {
    title: "Início",
    description: "Portfólio de Nelson Bravo.",
    metadata: {
      title: "Início",
      description:
        "Portfólio de Nelson Bravo — Engenheiro Informático, Desenvolvedor Full-Stack e especialista em Automação & CRM.",
    },
  },
  skills: {
    title: "Competências",
    description:
      "As tecnologias e ferramentas com que construo produtos, integrações e automações.",
    metadata: {
      title: "Competências",
      description:
        "Competências técnicas de Nelson Bravo: front-end, back-end, bases de dados, automação e CRM.",
    },
  },
  experience: {
    title: "Projetos",
    description:
      "Uma seleção de produtos que desenhei e desenvolvi, do conceito à produção.",
    metadata: {
      title: "Projetos",
      description: "Projetos e aplicações web desenvolvidos por Nelson Bravo.",
    },
  },
  contact: {
    title: "Contacto",
    description:
      "Tem um projeto, uma vaga ou um processo para automatizar? Vamos conversar.",
    metadata: {
      title: "Contacto",
      description: "Entre em contacto com Nelson Bravo.",
    },
  },
  contributions: {
    title: "Contribuições",
    description: "Contribuições open-source e envolvimento na comunidade.",
    metadata: {
      title: "Contribuições",
      description: "Contribuições open-source de Nelson Bravo.",
    },
  },
  resume: {
    title: "Currículo",
    description: "Currículo de Nelson Bravo.",
    metadata: {
      title: "Currículo",
      description: "Currículo de Nelson Bravo.",
    },
  },
  career: {
    title: "Percurso",
    description:
      "Experiência profissional, formação académica e formações complementares.",
    metadata: {
      title: "Percurso profissional",
      description: "Percurso profissional e académico de Nelson Bravo.",
    },
  },
};
