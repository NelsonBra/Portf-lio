import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nelson Bravo — Portfólio",
    short_name: "Nelson Bravo",
    description:
      "Portfólio de Nelson Bravo — Engenheiro Informático, Desenvolvedor Full-Stack e especialista em Automação & CRM.",
    start_url: "/",
    display: "standalone",
    background_color: "#080b12",
    theme_color: "#080b12",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "64x64",
        type: "image/x-icon",
      },
    ],
    lang: "pt",
    dir: "ltr",
    scope: "/",
  };
}
