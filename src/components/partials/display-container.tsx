import { FlexBox } from "@/components/ui/flexbox";
import { Link, type TLinkDestinationProps } from "@/components/ui/link";
import { Separator } from "@/components/ui/separator";

import { TIcon } from "@/types";

export interface IDisplayContainerProps {
  title: string;
  description: string;
  labels?: string[];
  links: {
    key: string;
    icon?: TIcon;
    label: string;
    destination: TLinkDestinationProps;
  }[];
}

export function DisplayContainer({ title, description, labels, links }: IDisplayContainerProps) {
  return (
    <FlexBox direction="column" className="bg-container gap-3 rounded-xl border p-3 text-sm">
      <FlexBox direction="column" className="w-fit flex-1 gap-1.5">
        <FlexBox
          as="span"
          align="middle_center"
          className="text-foreground w-fit text-lg font-medium tracking-tight">
          {title}
        </FlexBox>

        <span className="flex-1 text-sm">{description}</span>
      </FlexBox>

      {labels && (
        <FlexBox className="gap-1 overflow-auto text-sm text-nowrap">
          {labels.map((item) => (
            <span key={item} className="bg-border rounded-md px-1.5 py-1 text-xs">
              {item}
            </span>
          ))}
        </FlexBox>
      )}

      <Separator decorative />

      <FlexBox className="w-full gap-4">
        {links.map((link) => (
          <Link key={link.key} destination={link.destination} variant="primary" underline>
            {link.icon && <link.icon className="size-4 shrink-0" />} {link.label}
          </Link>
        ))}
      </FlexBox>
    </FlexBox>
  );
}
