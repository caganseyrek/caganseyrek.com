import { GlobeIcon } from "lucide-react";
import { SiGithub } from "react-icons/si";

import { FlexBox } from "@/components/ui/flexbox";
import { Link } from "@/components/ui/link";
import { Separator } from "@/components/ui/separator";

import type { IProject } from "@/data/projects";

export interface IProjectDisplayProps {
  project: IProject;
  showStack?: boolean;
}

export function ProjectDisplay({ project, showStack }: IProjectDisplayProps) {
  return (
    <FlexBox direction="column" className="bg-container gap-3 rounded-xl border p-3">
      <FlexBox direction="column" className="w-fit flex-1 gap-1.5">
        <FlexBox
          as="span"
          align="middle_center"
          className="text-foreground w-fit text-lg font-medium tracking-tight">
          {project.title}
        </FlexBox>

        <span className="flex-1 text-sm">{project.description}</span>
      </FlexBox>

      {showStack && (
        <FlexBox className="gap-1 overflow-auto text-sm text-nowrap">
          {project.stack.map((item) => (
            <span key={item} className="bg-border rounded-md px-1.5 py-1 text-xs">
              {item}
            </span>
          ))}
        </FlexBox>
      )}

      <Separator />

      <FlexBox className="w-full gap-4">
        {project.links.map((link) => {
          const Icon = link.type === "repository" ? SiGithub : GlobeIcon;
          const label = link.type === "repository" ? "Kaynak" : "Website";
          return (
            <Link
              key={link.key}
              destination={{ type: "external", url: link.url }}
              variant="primary"
              underline>
              <Icon className="size-4 shrink-0" /> {label}
            </Link>
          );
        })}
      </FlexBox>
    </FlexBox>
  );
}
