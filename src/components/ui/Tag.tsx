import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Tag({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("font-mono text-xs text-muted", className)}>{children}</span>
  );
}

type TagListProps = {
  tags: string[];
  className?: string;
};

export function TagList({ tags, className }: TagListProps) {
  return (
    <ul
      aria-label="Tags"
      className={cn(
        "flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted",
        className,
      )}
    >
      {tags.map((tag, index) => (
        <li key={tag} className="flex items-center gap-2">
          {index > 0 ? <span aria-hidden="true">/</span> : null}
          <Tag>{tag}</Tag>
        </li>
      ))}
    </ul>
  );
}
