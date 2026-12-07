// Set NEXT_PUBLIC_SITE_URL in .env to the final domain (e.g. https://nelsonbravo.vercel.app)
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const siteConfig = {
  name: "Nelson Bravo — Engenheiro Informático & Full-Stack",
  authorName: "Nelson Bravo",
  fullName: "Nelson Leandro Matias Bravo",
  username: "NelsonBra",
  role: "Engenheiro Informático · Full-Stack · Automação & CRM",
  location: "Camama, Luanda — Angola",
  email: "bravonelson014@gmail.com",
  phone: "+244 935 129 198",
  phoneHref: "tel:+244935129198",
  whatsapp: "https://wa.me/244935129198",
  resumePath: "/cv/CV_Nelson_Bravo_2025.pdf",
  description:
    "Engenheiro Informático e Desenvolvedor Full-Stack com mais de 5 anos de experiência em React, Next.js e Node.js, especializado em automação de processos com n8n e integração de CRMs (Pipedrive, RD Station).",
  url: siteUrl,
  links: {
    github: "https://github.com/NelsonBra",
    linkedin: "https://www.linkedin.com/in/nelson-bravo-825196227",
  },
  ogImage: `${siteUrl}/og-image.jpg`,
  profileImage: `${siteUrl}/nelson-perfil-claro.jpg`,
  keywords: [
    "Nelson Bravo",
    "Engenheiro Informático",
    "Desenvolvedor Full-Stack",
    "Full Stack Developer Angola",
    "Programador Luanda",
    "React",
    "Next.js",
    "Node.js",
    "Laravel",
    "n8n",
    "Automação de processos",
    "Pipedrive",
    "RD Station",
    "CRM",
    "Supabase",
  ],
};
