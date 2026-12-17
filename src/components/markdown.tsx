"use client";

import type { ComponentProps, ComponentType } from "react";

import { cn } from "cn";
import { default as ReactMarkdown } from "react-markdown";
import type { Components } from "react-markdown";
import { default as remarkDirective } from "remark-directive";
import { default as remarkGfm } from "remark-gfm";

import { Callout, type ICalloutProps } from "@/components/ui/callout";
import { Link } from "@/components/ui/link";

import { CodeBlock } from "@/components/code-block";

import { THighlightLanguages } from "@/lib/highlighter";
import { isExternalLink } from "@/lib/link-utils";

import { remarkCallout } from "@/plugins/remark-callout";
import { remarkCodeBlock } from "@/plugins/remark-code-block";

import type { TCodeBlockOptions } from "@/schemas/code-block-props";

interface ICustomComponents {
  callout: ComponentType<ICalloutProps>;
}

interface ICodeBlockCustomComponentProps extends ComponentProps<"code"> {
  language?: THighlightLanguages;
  options?: TCodeBlockOptions;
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
  table: ({ children }) => (
    <div className="w-full min-w-0 overflow-x-auto">
      <table
        className={cn(
          "w-full border-separate border-spacing-0 rounded-lg border",
          "max-[800px]:w-max max-[800px]:max-w-200 max-[800px]:min-w-full",

          "[&_thead_tr_th]:p-2",
          "[&_thead_tr_th]:border-b",
          "[&_thead_tr_th]:box-border",
          "[&_thead_tr_th]:bg-container",
          "[&_thead_tr_th]:text-left",
          "[&_thead_tr_th]:text-foreground",
          "[&_thead_tr_th]:text-nowrap",

          "[&_tbody_tr_td]:p-2",
          "[&_tbody_tr_td]:box-border",
          "[&_tbody_tr_td_code]:text-nowrap",
          "[&_tbody_tr:nth-child(even)]:bg-container/40",

          "[&_tfoot_tr_th]:p-2",
          "[&_tfoot_tr_th]:border-t",
          "[&_tfoot_tr_th]:box-border",
          "[&_tfoot_tr_th]:bg-container",
          "[&_tfoot_tr_th]:text-left",
          "[&_tfoot_tr_th]:text-foreground",

          "[&_th:not(:last-child)]:border-r",
          "[&_td:not(:last-child)]:border-r",
          "[&_tr:not(:last-child)_td]:border-b",

          "[&:has(thead)_thead_th:first-child]:rounded-tl-[9px]",
          "[&:has(thead)_thead_th:last-child]:rounded-tr-[9px]",

          "[&:has(tfoot)_tfoot_th:first-child]:rounded-bl-[9px]",
          "[&:has(tfoot)_tfoot_th:last-child]:rounded-br-[9px]",

          "[&:not(:has(thead))_tbody_tr:first-child_td:first-child]:rounded-tl-[9px]",
          "[&:not(:has(thead))_tbody_tr:first-child_td:last-child]:rounded-tr-[9px]",

          "[&:not(:has(tfoot))_tbody_tr:last-child_td:first-child]:rounded-bl-[9px]",
          "[&:not(:has(tfoot))_tbody_tr:last-child_td:last-child]:rounded-br-[9px]",
        )}>
        {children}
      </table>
    </div>
  ),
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
  pre: ({ children }) => <>{children}</>,
  code: ({ options, language, children, className, ...props }: ICodeBlockCustomComponentProps) => {
    const isBlock = /language-(\w+)/.exec(className ?? "");
    if (!isBlock) {
      return (
        <code
          className={cn(
            "bg-inline-code my-px inline-block rounded-md px-1 py-px text-[12.5px]",
            className,
          )}
          {...props}>
          {children}
        </code>
      );
    }
    return <CodeBlock language={language ?? "text"} code={String(children)} options={options} />;
  },
  callout: ({ type, title, children }) => (
    <Callout type={type} title={title}>
      {children}
    </Callout>
  ),
};

interface IMarkdownProps {
  content: string;
}

export function Markdown({ content }: IMarkdownProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkDirective, remarkCallout, remarkCodeBlock]}
      components={customComponents}>
      {content}
    </ReactMarkdown>
  );
}
