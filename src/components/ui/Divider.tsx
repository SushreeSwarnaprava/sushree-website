import { cn } from "./utils";

type DividerProps = {
  className?: string;
};

export default function Divider({ className }: DividerProps) {
  return <hr className={cn("ui-divider", className)} />;
}
