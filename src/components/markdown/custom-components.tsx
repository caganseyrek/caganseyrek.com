import { type ComponentType, isValidElement, type ReactNode } from "react";

import type { Components } from "react-markdown";

import { Callout, type ICalloutProps } from "@/components/ui/callout";
import { Link } from "@/components/ui/link";
import { Table } from "@/components/ui/table";
import { Tabs } from "@/components/ui/tabs";

import { isExternalLink } from "@/lib/utils";

interface ICustomComponents {
  callout: ComponentType<ICalloutProps>;
  tabs: ComponentType<Pick<{ children: ReactNode[] }, "children">>;
  tab: ComponentType<Pick<{ children: ReactNode }, "children">>;
}

export const customComponents: Components & ICustomComponents = {
  b: ({ children }) => <b className="text-foreground font-medium">{children}</b>,
  strong: ({ children }) => <strong className="text-foreground font-medium">{children}</strong>,
  h1: ({ children }) => (
    <h1 className="text-foreground mt-3 text-2xl font-medium tracking-tight">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-foreground mt-3 text-xl font-medium tracking-tight">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-foreground mt-3 text-lg font-medium tracking-tight">{children}</h3>
  ),
  ul: ({ children }) => <ul className="list-disc pl-4">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal pl-4">{children}</ol>,
  li: ({ children }) => (
    <li className="marker:text-foreground [&>b]:text-foreground [&>strong]:text-foreground py-0.5">
      {children}
    </li>
  ),
  table: ({ ...props }) => <Table {...props} />,
  a: ({ href, children, ...props }) => {
    if (!href) return <a {...props}>{children}</a>;
    return (
      <Link
        underline
        variant="primary"
        destination={
          isExternalLink(href) ? { type: "external", url: href } : { type: "internal", path: href }
        }>
        {children}
      </Link>
    );
  },
  callout: ({ type, children }) => <Callout type={type}>{children}</Callout>,
  tab: ({ children }) => children,
  tabs: ({ children }) => (
    <Tabs
      items={children
        .filter((child) =>
          isValidElement<{ label: string; value: string; children: ReactNode }>(child),
        )
        .map(({ props }) => ({
          key: props.value,
          value: props.value,
          label: props.label,
          content: props.children,
        }))}
    />
  ),
};
