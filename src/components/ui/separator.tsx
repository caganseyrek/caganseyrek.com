import { Separator as SeparatorComponent } from "@base-ui/react/separator";
import { cn } from "cn";

export function Separator({
  className,
  orientation = "horizontal",
  ...props
}: SeparatorComponent.Props) {
  return (
    <SeparatorComponent
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        "bg-border shrink-0 rounded-lg",
        "data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full",
        "data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
        className,
      )}
      {...props}
    />
  );
}
