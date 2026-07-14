import { cn } from "./utils";

type CardVariant = "default" | "elevated" | "editorial";

type CardProps = {
  variant?: CardVariant;
  className?: string;
  children: React.ReactNode;
};

export default function Card({ variant = "default", className, children }: CardProps) {
  return (
    <article
      className={cn(
        "ui-card",
        variant === "elevated" ? "ui-card--elevated" : undefined,
        variant === "editorial" ? "ui-card--editorial" : undefined,
        className
      )}
    >
      {children}
    </article>
  );
}
