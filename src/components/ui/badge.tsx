import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const badgeVariants = cva(
  [
    "group/badge inline-flex h-5 w-fit items-center justify-center gap-1 px-2 py-0.5 text-xs",
    "border border-transparent rounded-4xl",
    "font-medium whitespace-nowrap transition-all overflow-hidden shrink-0",
    "focus-visible:border-ring",
    "focus-visible:ring-[3px]",
    "focus-visible:ring-ring/50",
    "has-data-[icon=inline-end]:pr-1.5",
    "has-data-[icon=inline-start]:pl-1.5",
    "aria-invalid:border-destructive",
    "aria-invalid:ring-destructive/20",
    "dark:aria-invalid:ring-destructive/40",
    "[&>svg]:pointer-events-none [&>svg]:size-3!",
  ],
  {
    variants: {
      variant: {
        default: "dark:bg-container bg-border/40 text-foreground",
        destructive: "bg-destructive/20 text-destructive border-destructive/75!",
        success: "bg-success/25 border-success/75! text-success",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">({ className: cn(badgeVariants({ variant }), className) }, props),
    render,
    state: { variant },
  });
}
