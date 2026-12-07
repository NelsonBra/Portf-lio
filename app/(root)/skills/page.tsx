import { Metadata } from "next";

import PageContainer from "@/components/common/page-container";
import SkillsCard from "@/components/skills/skills-card";
import ChipContainer from "@/components/ui/chip-container";
import { pagesConfig } from "@/config/pages";
import { skillGroups } from "@/config/profile";
import { skills } from "@/config/skills";

export const metadata: Metadata = {
  title: pagesConfig.skills.metadata.title,
  description: pagesConfig.skills.metadata.description,
};

export default function SkillsPage() {
  return (
    <PageContainer
      eyebrow="Stack técnico"
      title={pagesConfig.skills.title}
      description={pagesConfig.skills.description}
    >
      <h2 className="mb-6 font-heading text-2xl tracking-wide">Áreas principais</h2>
      <SkillsCard skills={skills} />

      <h2 className="mb-6 mt-16 font-heading text-2xl tracking-wide">
        Todas as ferramentas
      </h2>
      <div className="divide-y rounded-3xl border bg-card">
        {skillGroups.map((g) => (
          <div
            key={g.title}
            className="grid grid-cols-1 gap-2 p-6 md:grid-cols-[240px_1fr] md:items-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {g.title}
            </p>
            <ChipContainer textArr={g.items} />
          </div>
        ))}
      </div>
    </PageContainer>
  );
}
