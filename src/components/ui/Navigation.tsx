import Link from "next/link";
import Container from "./Container";
import { cn } from "./utils";

type NavLink = {
  label: string;
  href: string;
};

type NavigationProps = {
  brand: string;
  links: NavLink[];
  action?: React.ReactNode;
  className?: string;
};

export default function Navigation({ brand, links, action, className }: NavigationProps) {
  return (
    <header className={cn("ui-nav", className)}>
      <Container className="flex min-h-[72px] items-center justify-between gap-6">
        <Link href="/" className="type-title text-text-primary">
          {brand}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="type-button text-text-secondary transition-colors hover:text-text-primary">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">{action}</div>
      </Container>
    </header>
  );
}
