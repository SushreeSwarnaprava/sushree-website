import Button from "./Button";
import Card from "./Card";
import { cn } from "./utils";

type CTAAction = {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
};

type CTAProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  actions: CTAAction[];
  className?: string;
};

export default function CTA({ eyebrow, title, description, actions, className }: CTAProps) {
  return (
    <Card className={cn("ui-cta", className)}>
      <div className="space-y-5">
        {eyebrow ? <p className="type-caption text-accent">{eyebrow}</p> : null}
        <h3 className="type-title text-text-primary">{title}</h3>
        {description ? <p className="type-body text-text-secondary">{description}</p> : null}
        <div className="flex flex-wrap items-center gap-3">
          {actions.map((action) => (
            <Button key={`${action.label}-${action.href}`} href={action.href} variant={action.variant ?? "primary"}>
              {action.label}
            </Button>
          ))}
        </div>
      </div>
    </Card>
  );
}
