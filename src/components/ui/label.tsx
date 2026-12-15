import { cn } from "cn";

import type { IWrapper } from "@/types";

export function Label({ className, children }: IWrapper) {
  return (
    <span className={cn("bg-border rounded-md px-1.5 py-1 text-xs", className)}>{children}</span>
  );
}
