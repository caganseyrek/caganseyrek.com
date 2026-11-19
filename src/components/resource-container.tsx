import { FlexBox } from "@/components/base/flexbox";
import { Label } from "@/components/base/label";
import { Link } from "@/components/base/link";
import { Separator } from "@/components/base/separator";

import { cn } from "@/lib/ui-utils";

import { paths } from "@/data/menu-items";

import type { IResource } from "@/types";

const transition: string = "transition-colors duration-150 ease-in-out";

export function ResourceContainer({ resource }: { resource: IResource }) {
  return (
    <FlexBox
      asChild
      direction="column"
      className="border-gray-2 bg-gray-1 gap-2 rounded-lg border p-3">
      <Link
        destination={{ type: "internal", path: `${paths.kutuphane}/${resource.pathKey}` }}
        className="hover:border-gray-3 hover:bg-gray-2/75 group hover:text-current hover:no-underline">
        <FlexBox direction="column" className="gap-0.5">
          <span className="text-foreground text-xl font-medium tracking-tighter">
            {resource.title}
          </span>

          <Label className={cn("group-hover:bg-gray-3", transition)}>{resource.type}</Label>
        </FlexBox>

        <span className="flex-1 text-sm">{resource.description}</span>

        <Separator decorative className={cn("group-hover:bg-gray-3", transition)} />

        <FlexBox className="gap-1 overflow-auto text-sm text-nowrap">
          {resource.stack.map((item) => (
            <Label key={item} className={cn("group-hover:bg-gray-3", transition)}>
              {item}
            </Label>
          ))}
        </FlexBox>
      </Link>
    </FlexBox>
  );
}
