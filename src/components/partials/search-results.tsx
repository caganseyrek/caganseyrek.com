import { GalaxyIcon } from "lucide-react";

import { FlexBox } from "@/components/ui/flexbox";

import type { IWrapperProps } from "@/types";

interface ISearchResultsProps extends IWrapperProps {
  hasAnyData: boolean;
  hasResults: boolean;
  noDataMessage: string;
  notFoundMessage: string;
}

export function SearchResults({
  hasAnyData,
  hasResults,
  noDataMessage,
  notFoundMessage,
  className,
  children,
}: ISearchResultsProps) {
  if (!hasAnyData) {
    return (
      <FlexBox
        align="middle_center"
        direction="column"
        className="bg-input/30 h-50 rounded-xl border">
        <GalaxyIcon className="text-foreground size-6!" />
        {noDataMessage}
      </FlexBox>
    );
  }

  if (!hasResults) {
    return (
      <FlexBox
        align="middle_center"
        direction="column"
        className="bg-input/30 h-50 rounded-xl border">
        <GalaxyIcon className="text-foreground size-6!" />
        {notFoundMessage}
      </FlexBox>
    );
  }

  return <div className={className}>{children}</div>;
}
