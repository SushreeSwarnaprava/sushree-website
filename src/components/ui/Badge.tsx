import { cn } from "./utils";

type BadgeProps = {
  className?: string;
  children: React.ReactNode;
};

export default function Badge({ className, children }: BadgeProps) {
  return <span className={cn("ui-badge type-caption", className)}>{children}</span>;
}
