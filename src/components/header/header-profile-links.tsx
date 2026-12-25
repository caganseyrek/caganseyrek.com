import { FaGithubAlt, FaLinkedinIn } from "react-icons/fa6";

import { Link } from "@/components/ui/link";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

import { metadata } from "@/data/metadata";

export function HeaderProfileLinks() {
  return (
    <>
      <Tooltip>
        <TooltipTrigger
          render={
            <Link
              destination={{ type: "external", url: metadata.urls.github }}
              asButton={{ size: "icon" }}
              className="rounded-r-none border-r-0">
              <FaGithubAlt />
              <span className="sr-only">GitHub Profilim</span>
            </Link>
          }
        />
        <TooltipContent sideOffset={15}>GitHub Profilim</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger
          render={
            <Link
              destination={{ type: "external", url: metadata.urls.linkedin }}
              asButton={{ size: "icon" }}
              className="rounded-l-none border-l-0">
              <FaLinkedinIn />
              <span className="sr-only">LinkedIn Profilim</span>
            </Link>
          }
        />
        <TooltipContent sideOffset={15}>LinkedIn Profilim</TooltipContent>
      </Tooltip>
    </>
  );
}
