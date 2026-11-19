import { FlexBox } from "@/components/base/flexbox";

interface IPageTitle {
  title: string;
  description: string;
}

export function PageTitle({ title, description }: IPageTitle) {
  return (
    <FlexBox direction="column" className="gap-0">
      <h2 className="text-foreground text-xl font-medium tracking-tight">{title}</h2>
      <span className="text-sm">{description}</span>
    </FlexBox>
  );
}
