import { Metadata } from "next";

import PageContainer from "@/components/common/page-container";
import ProjectCard from "@/components/experience/project-card";
import { Experiences } from "@/config/experience";
import { pagesConfig } from "@/config/pages";

export const metadata: Metadata = {
  title: pagesConfig.experience.metadata.title,
  description: pagesConfig.experience.metadata.description,
};

export default function ExperiencePage() {
  return (
    <PageContainer
      eyebrow="Portfólio"
      title={pagesConfig.experience.title}
      description={pagesConfig.experience.description}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {Experiences.map((exp) => (
          <ProjectCard project={exp} key={exp.id} />
        ))}
      </div>
    </PageContainer>
  );
}
