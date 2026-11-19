import { cn } from "@/lib/ui-utils";

import type { IWrapper } from "@/types";

export function Label({ className, children }: IWrapper) {
  return (
    <span className={cn("bg-gray-2 rounded-xs px-1.5 py-1 text-xs", className)}>{children}</span>
  );
}
