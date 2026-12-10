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
        "Portfólio de Nelson Bravo, engenheiro informático e desenvolvedor full-stack em Luanda. Aplicações web, automação com n8n e CRM.",
    },
  },
  skills: {
    title: "Competências",
    description:
      "As tecnologias e ferramentas com que trabalho.",
    metadata: {
      title: "Competências",
      description:
        "Competências técnicas de Nelson Bravo: front-end, back-end, bases de dados, automação e CRM.",
    },
  },
  experience: {
    title: "Projetos",
    description:
      "Alguns dos sistemas que desenvolvi, sozinho ou em equipa.",
    metadata: {
      title: "Projetos",
      description: "Projetos e aplicações web desenvolvidos por Nelson Bravo.",
    },
  },
  contact: {
    title: "Contacto",
    description:
      "Tem um projeto ou um processo que quer automatizar? Fale comigo.",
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
