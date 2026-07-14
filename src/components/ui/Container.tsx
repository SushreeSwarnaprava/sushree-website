import { cn } from "./utils";

type ContainerSize = "narrow" | "content" | "wide";

type ContainerProps = {
  size?: ContainerSize;
  className?: string;
  children: React.ReactNode;
};

export default function Container({ size = "content", className, children }: ContainerProps) {
  return (
    <div
      className={cn(
        size === "narrow" ? "ui-container ui-container--narrow" : undefined,
        size === "content" ? "ui-container" : undefined,
        size === "wide" ? "ui-container ui-container--wide" : undefined,
        className
      )}
    >
      {children}
    </div>
  );
}
