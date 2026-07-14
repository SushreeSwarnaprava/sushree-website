import Container from "./Container";
import { cn } from "./utils";

type FooterLink = {
  label: string;
  href: string;
};

type FooterProps = {
  brand: string;
  tagline?: string;
  links?: FooterLink[];
  className?: string;
};

export default function Footer({ brand, tagline, links = [], className }: FooterProps) {
  return (
    <footer className={cn("ui-footer", className)}>
      <Container className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="type-title text-text-primary">{brand}</p>
          {tagline ? <p className="type-body text-text-secondary">{tagline}</p> : null}
        </div>

        {links.length > 0 ? (
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="type-button text-text-muted transition-colors hover:text-text-primary">
                {link.label}
              </a>
            ))}
          </nav>
        ) : null}
      </Container>
    </footer>
  );
}
