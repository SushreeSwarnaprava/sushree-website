import Container from "./Container";
import { cn } from "./utils";

type HeroLayoutProps = {
  left: React.ReactNode;
  right?: React.ReactNode;
  className?: string;
};

export default function HeroLayout({ left, right, className }: HeroLayoutProps) {
  return (
    <Container className={cn("ui-hero", className)}>
      <div className="space-y-6">{left}</div>
      {right ? <aside className="space-y-6">{right}</aside> : null}
    </Container>
  );
}
