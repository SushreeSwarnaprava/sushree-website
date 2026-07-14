import Link from "next/link";
import { cn } from "./utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

type CommonProps = {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: never;
  };

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
};

type ButtonProps = ButtonAsButton | ButtonAsLink;

function isLinkProps(props: ButtonProps): props is ButtonAsLink {
  return typeof (props as ButtonAsLink).href === "string";
}

export default function Button(props: ButtonProps) {
  const variant = props.variant ?? "primary";
  const classes = cn(
    "ui-button type-button",
    variant === "primary" ? "ui-button--primary" : undefined,
    variant === "secondary" ? "ui-button--secondary" : undefined,
    variant === "ghost" ? "ui-button--ghost" : undefined,
    props.className
  );

  if (isLinkProps(props)) {
    return (
      <Link
        href={props.href}
        className={classes}
        target={props.target}
        rel={props.rel}
        aria-label={props.ariaLabel}
      >
        {props.children}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;

  return (
    <button
      type={buttonProps.type ?? "button"}
      className={classes}
      disabled={buttonProps.disabled}
      onClick={buttonProps.onClick}
    >
      {buttonProps.children}
    </button>
  );
}
