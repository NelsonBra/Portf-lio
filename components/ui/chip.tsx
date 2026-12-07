interface ChipProps {
  content: string;
}

export default function Chip({ content }: ChipProps) {
  return (
    <span className="inline-flex select-none items-center whitespace-nowrap rounded-full border bg-background/60 px-3 py-1 text-xs font-medium text-foreground/80">
      {content}
    </span>
  );
}
