import { FlexBox } from "@/components/ui/flexbox";

interface IPageTitleProps {
  title: string;
  description?: string;
}

export function PageTitle({ title, description }: IPageTitleProps) {
  return (
    <FlexBox direction="column" className="gap-0">
      <h2 className="text-foreground text-xl font-medium tracking-tight">{title}</h2>
      {description && <span className="text-sm">{description}</span>}
    </FlexBox>
  );
}
