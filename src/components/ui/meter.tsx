import { Meter as MeterComponent } from "@base-ui/react/meter";
import { cn } from "cn";

import { FlexBox } from "@/components/ui/flexbox";

interface IMeterProps extends MeterComponent.Root.Props {
  label: string;
}

export function Meter({ label, className, ...props }: IMeterProps) {
  return (
    <MeterComponent.Root {...props} className={cn("w-50", className)}>
      <FlexBox className="justify-between px-1.5">
        <MeterComponent.Label className="text-foreground font-medium tracking-tight">
          {label}
        </MeterComponent.Label>
        {/* oxlint-disable-next-line react/no-children-prop */}
        <MeterComponent.Value className="tracking-tight" children={(_, value) => `%${value}`} />
      </FlexBox>

      <MeterComponent.Track className="bg-primary/25 h-4 rounded-full">
        <MeterComponent.Indicator className="bg-primary-hover rounded-full" />
      </MeterComponent.Track>
    </MeterComponent.Root>
  );
}
