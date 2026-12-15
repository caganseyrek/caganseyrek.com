import { ExternalLinkIcon } from "lucide-react";

import { Link } from "@/components/link";

import type { IWrapper } from "@/types";

interface IExternalLinkProps extends IWrapper {
  url: string;
  showIcon?: boolean;
}

export function ExternalLink({ url, showIcon, className, children }: IExternalLinkProps) {
  return (
    <Link
      destination={{ type: "external", url: url }}
      variant="primary"
      underline
      className={className}>
      {children} {showIcon && <ExternalLinkIcon />}
    </Link>
  );
}
