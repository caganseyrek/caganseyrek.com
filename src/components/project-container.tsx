import { GlobeIcon } from "lucide-react";
import { SiGithub } from "react-icons/si";

import { FlexBox } from "@/components/base/flexbox";
import { Label } from "@/components/base/label";
import { Link } from "@/components/base/link";
import { Separator } from "@/components/base/separator";

import { cn } from "@/lib/ui-utils";

import type { IProject } from "@/types";

interface IProjectBox {
  project: IProject;
  forHomepage?: boolean;
}

export function ProjectContainer({ project, forHomepage = false }: IProjectBox) {
  return (
    <FlexBox direction="column" className="border-gray-2 bg-gray-1 rounded-lg border p-3">
      <FlexBox
        align="center_left"
        className={cn(
          "gap-2",
          forHomepage &&
            "max-[700px]:flex-col max-[700px]:items-start max-[620px]:flex-row max-[620px]:items-center",
        )}>
        <FlexBox
          align="center_center"
          className={cn(
            "border-gray-3 bg-gray-2 w-fit rounded-sm border",
            forHomepage ? "p-1.5" : "p-2",
          )}>
          <project.icon className="text-foreground size-5" />
        </FlexBox>

        <span
          className={cn(
            "text-foreground font-medium tracking-tighter",
            forHomepage ? "text-lg" : "text-xl",
          )}>
          {project.title}
        </span>
      </FlexBox>

      <span className="flex-1 text-sm">{project.description}</span>

      {!forHomepage && (
        <FlexBox className="gap-1 overflow-auto text-sm text-nowrap">
          {project.stack.map((item) => (
            <Label key={item}>{item}</Label>
          ))}
        </FlexBox>
      )}

      <Separator decorative />

      <FlexBox className="w-full gap-4">
        {project.links.map((link) => (
          <Link
            key={link.key}
            destination={{ type: "external", url: link.url }}
            className="inline-flex items-center justify-center gap-1.5 text-sm">
            {link.type === "repository" ? (
              <>
                <SiGithub className="size-4 shrink-0" /> Kaynak
              </>
            ) : (
              <>
                <GlobeIcon className="size-4 shrink-0" /> Website
              </>
            )}
          </Link>
        ))}
      </FlexBox>
    </FlexBox>
  );
}
