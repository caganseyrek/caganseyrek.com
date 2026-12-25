import { default as shikiRehype } from "@shikijs/rehype/core";
import { MarkdownAsync as ReactMarkdownAsync } from "react-markdown";
import { default as remarkDirective } from "remark-directive";
import { default as remarkGfm } from "remark-gfm";

import { customComponents } from "@/components/markdown/custom-components";

import { highlighter } from "@/lib/highlighter";

import { remarkCallout } from "@/plugins/remark-callout";
import { remarkCollapsible } from "@/plugins/remark-collapsible";
import { remarkTabs } from "@/plugins/remark-tabs";

interface IAsyncMarkdownProps {
  content: string;
}

export function AsyncMarkdown({ content }: IAsyncMarkdownProps) {
  return (
    <ReactMarkdownAsync
      remarkPlugins={[remarkGfm, remarkDirective, remarkCallout, remarkTabs, remarkCollapsible]}
      rehypePlugins={[
        [
          shikiRehype,
          highlighter,
          { themes: { dark: "github-dark-dimmed", light: "github-light" } },
        ],
      ]}
      components={customComponents}>
      {content}
    </ReactMarkdownAsync>
  );
}
