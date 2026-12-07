interface PageHeaderProps {
  title: string;
  description: string;
  eyebrow?: string;
}

export default function PageHeader({
  title,
  description,
  eyebrow,
}: PageHeaderProps) {
  return (
    <div className="relative overflow-hidden border-b">
      <div className="bg-grid mask-fade pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-32 right-10 h-72 w-72 rounded-full bg-primary/15 blur-[100px]" />
      <div className="container relative py-16 md:py-20">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          <span className="h-px w-8 bg-primary/60" />
          {eyebrow ?? "Nelson Bravo"}
        </p>
        <h1 className="mt-4 font-heading text-4xl tracking-wide md:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}
