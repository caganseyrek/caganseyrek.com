import { Button as ButtonComponent } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

export const buttonVariants = cva(
  [
    "bg-clip-padding inline-flex items-center justify-center gap-1.5 transition-colors shrink-0",
    "cursor-pointer whitespace-nowrap outline-none select-none font-medium",
    "focus-visible:border-ring! focus-visible:ring-3 focus-visible:ring-ring/50",
    "disabled:pointer-events-none disabled:opacity-50",
    "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
    "dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
  ],
  {
    variants: {
      variant: {
        default:
          "bg-container hover:bg-container-hover border hover:border-border-hover! hover:text-foreground",
        ghost: "hover:bg-container hover:text-foreground",
        outline: "border hover:bg-container hover:text-foreground",
        containerItem: "hover:bg-container-item hover:text-foreground",
        containerItemToggled:
          "bg-container-item hover:bg-container-item-hover hover:text-foreground",
        containerItemOutline:
          "border bg-container-item/75 hover:bg-container-item-hover hover:border-border-hover! hover:text-foreground",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        action:
          "bg-container-item hover:bg-container-item-hover hover:border-hover! border dark:border-0! dark:hover:bg-foreground dark:bg-foreground-muted dark:text-background",
        unstyled: null,
      },
      size: {
        default: "h-9 min-h-9 px-3",
        icon: "size-9",
        unsized: null,
      },
      rounded: {
        default: "rounded-xl",
        small: "rounded-lg",
        none: null,
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      rounded: "default",
    },
  },
);

export type TButtonVariants = VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  rounded,
  ...props
}: ButtonComponent.Props & TButtonVariants) {
  return (
    <ButtonComponent
      className={cn(buttonVariants({ variant, size, rounded }), className)}
      {...props}
    />
  );
}
