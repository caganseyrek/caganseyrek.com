"use client";

import { default as ReactMarkdown } from "react-markdown";
import { default as remarkDirective } from "remark-directive";
import { default as remarkGfm } from "remark-gfm";

import { customComponents } from "@/components/md/custom-components";

import { remarkCallout } from "@/plugins/remark-callout";
import { remarkCodeBlock } from "@/plugins/remark-code-block";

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
