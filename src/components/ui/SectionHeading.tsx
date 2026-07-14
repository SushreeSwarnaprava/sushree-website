import { cn } from "./utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("ui-section-heading", align === "center" ? "mx-auto text-center" : "text-left", className)}>
      {eyebrow ? <p className="type-caption text-accent">{eyebrow}</p> : null}
      <h2 className="type-headline text-text-primary">{title}</h2>
      {description ? <p className="type-body text-text-secondary">{description}</p> : null}
    </div>
  );
}
