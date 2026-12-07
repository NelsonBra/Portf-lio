import { skillsInterface } from "@/config/skills";

interface SkillsCardProps {
  skills: skillsInterface[];
}

export default function SkillsCard({ skills }: SkillsCardProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((skill) => (
        <div
          key={skill.name}
          className="card-hover group relative overflow-hidden rounded-2xl border bg-card p-6"
        >
          <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border bg-background text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <skill.icon size={22} />
          </div>
          <h3 className="font-heading text-lg tracking-wide">{skill.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {skill.description}
          </p>
        </div>
      ))}
    </div>
  );
}
