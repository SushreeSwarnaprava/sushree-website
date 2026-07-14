import { cn } from "./utils";

type SectionTone = "default" | "muted" | "surface";

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  tone?: SectionTone;
  children: React.ReactNode;
};

export default function Section({ tone = "default", className, children, ...rest }: SectionProps) {
  return (
    <section
      {...rest}
      className={cn(
        "ui-section",
        tone === "muted" ? "ui-section--muted" : undefined,
        tone === "surface" ? "ui-section--surface" : undefined,
        className
      )}
    >
      {children}
    </section>
  );
}
