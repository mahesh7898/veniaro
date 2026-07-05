import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/** Bulleted feature list with a violet check per row. */
export function CheckList({
  items,
  className,
  itemClassName,
}: {
  items: readonly string[];
  className?: string;
  itemClassName?: string;
}) {
  return (
    <ul className={cn("flex flex-col gap-2.5", className)}>
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            "flex items-center gap-2.5 text-[0.88rem] text-foreground",
            itemClassName,
          )}
        >
          <Check className="size-3.5 shrink-0 text-violet-bright" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}
