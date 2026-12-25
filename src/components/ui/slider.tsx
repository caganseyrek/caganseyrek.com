import { Slider as SliderComponent } from "@base-ui/react/slider";
import { cn } from "cn";

interface ISliderProps extends SliderComponent.Root.Props {
  label?: string;
}

export function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  label,
  ...props
}: ISliderProps) {
  const values: number[] = Array.isArray(value)
    ? value
    : Array.isArray(defaultValue)
      ? defaultValue
      : [min, max];

  return (
    <SliderComponent.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      className={cn("w-full", className)}
      {...props}>
      {label && <SliderComponent.Label>{label}</SliderComponent.Label>}
      <SliderComponent.Control className="relative flex w-full touch-none items-center select-none data-disabled:opacity-50">
        <SliderComponent.Track className="bg-primary/25 relative h-1.5 w-full grow overflow-hidden rounded-full select-none">
          <SliderComponent.Indicator className="bg-primary h-full rounded-full select-none" />
        </SliderComponent.Track>

        {Array.from({ length: values.length }, (_, index) => (
          <SliderComponent.Thumb
            key={index}
            className={cn(
              "bg-background dark:bg-foreground relative block size-3.5 shrink-0 transition-[color,box-shadow]",
              "border-ring! ring-ring/50 rounded-full border select-none",
              "after:absolute after:-inset-2",
              "hover:ring-3 active:ring-3 has-focus-visible:ring-3",
              "disabled:pointer-events-none disabled:opacity-50",
            )}
          />
        ))}
      </SliderComponent.Control>
    </SliderComponent.Root>
  );
}
