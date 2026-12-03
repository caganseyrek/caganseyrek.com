"use client";

import { useEffect, useId, useState } from "react";

import { CheckIcon, ChevronDownIcon, ChevronUpIcon, CopyIcon, TextWrapIcon } from "lucide-react";

import { Button } from "@/components/base/button";

import { type THighlightLanguages, useHighlightedCode } from "@/lib/highlighter";
import { cn } from "@/lib/utils";

export interface ICodeBlock {
  code: string;
  language: THighlightLanguages;
  options?:
    | {
        header?: {
          title: string;
          useCopyButton?: boolean;
          useWrapButton?: boolean;
        };
        useLineNumbers?: boolean;
        startingLineNumber?: number;
        highlightLines?: { start: number; end: number }[];
        expandable?: boolean;
        initialStates?: {
          initialExpanded?: boolean;
          initialWrapped?: boolean;
        };
      }
    | undefined;
}

export function CodeBlock({ code, language, options = {} }: ICodeBlock) {
  const {
    header,
    useLineNumbers = true,
    startingLineNumber = 1,
    highlightLines,
    expandable = true,
    initialStates = {
      initialExpanded: false,
      initialWrapped: false,
    },
  } = options;

  const useCopyButton: boolean = header ? (header.useCopyButton ?? true) : false;
  const useWrapButton: boolean = header ? (header.useWrapButton ?? true) : false;

  const [expanded, setExpanded] = useState<boolean>(initialStates.initialExpanded ?? false);
  const [wrapped, setWrapped] = useState<boolean>(initialStates.initialWrapped ?? false);
  const [copied, setCopied] = useState<boolean>(false);

  const highlightedCode = useHighlightedCode(code, language);
  const id = useId();

  useEffect(() => {
    if (!copied) return;

    const timeout = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timeout);
  }, [copied]);

  return (
    <div
      data-slot="code-block"
      className="border-gray-2 bg-gray-1 text-foreground group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-lg border text-sm">
      {header && (
        <div
          data-slot="code-block-header"
          className="border-gray-3 text-foreground-darker flex min-w-0 shrink-0 items-center gap-2 border-b px-4 pt-3 pb-2.5">
          <div
            data-slot="code-block-title"
            className="text-foreground min-w-0 truncate font-sans text-sm font-medium">
            {header.title}
          </div>

          <div
            data-slot="code-block-actions"
            className={cn(
              "-my-1 ms-auto -me-1.5 flex shrink-0 items-center gap-1",
              "[[data-slot=code-block]>&]:absolute",
              "[[data-slot=code-block]>&]:inset-e-3",
              "[[data-slot=code-block]>&]:top-3",
              "[[data-slot=code-block]>&]:z-10",
              "[[data-slot=code-block]>&]:m-0",
              "[[data-slot=code-block]>&]:opacity-0",
              "[[data-slot=code-block]>&]:transition-opacity",
              "[[data-slot=code-block]>&]:group-focus-within/code-block:opacity-100",
              "[[data-slot=code-block]>&]:group-hover/code-block:opacity-100",
              "[[data-slot=code-block]>&]:pointer-coarse:opacity-100",
            )}>
            {useWrapButton && (
              <Button
                data-slot="code-block-wrap-button"
                data-wrapped={wrapped || undefined}
                aria-label={wrapped ? "Wrapped" : "Not Wrapped"}
                size="icon"
                variant="ghostLighter"
                borderRadius="smaller"
                title={wrapped ? "Unwrap lines" : "Wrap lines"}
                className={cn(
                  wrapped &&
                    "bg-gray-2 hover:bg-gray-3 text-foreground-darker hover:text-foreground",
                )}
                onClick={() => setWrapped(!wrapped)}>
                <TextWrapIcon />
              </Button>
            )}

            {useCopyButton && (
              <Button
                data-slot="code-block-copy-button"
                data-copied={copied || undefined}
                aria-label={copied ? "Copied" : "Copy"}
                size="icon"
                variant="ghostLighter"
                borderRadius="smaller"
                title={copied ? "Copied code" : "Copy code"}
                onClick={() => {
                  navigator.clipboard
                    .writeText(code)
                    .then(() => setCopied(true))
                    .catch(() => {});
                }}>
                {copied ? <CheckIcon /> : <CopyIcon />}
                <span aria-live="polite" className="sr-only">
                  {copied ? "Copied" : ""}
                </span>
              </Button>
            )}
          </div>
        </div>
      )}

      <pre
        id={id}
        data-slot="code-block-content"
        data-wrap={wrapped || undefined}
        data-numbered={useLineNumbers || undefined}
        dir="ltr"
        style={{ counterReset: `line ${startingLineNumber - 1}` }}
        className={cn(
          "min-h-0 min-w-0 scrollbar-thin overflow-auto px-4 pt-3.5 pb-4 text-start font-mono leading-relaxed outline-none data-wrap:wrap-break-word data-wrap:whitespace-pre-wrap",
          expandable && !expanded && "max-h-96",
        )}>
        <code
          data-slot="code-block-code"
          className="grid min-h-lh min-w-max content-start in-data-numbered:grid-cols-[auto_1fr] in-data-wrap:min-w-0">
          {highlightedCode.map((line, index) => {
            const empty =
              line === undefined ||
              line === null ||
              line === "" ||
              (Array.isArray(line) && line.length === 0);

            return (
              <span
                // oxlint-disable-next-line react/no-array-index-key
                key={index}
                data-slot="code-block-line"
                className={cn(
                  "before:text-foreground-darker after:text-foreground-darker relative -mx-4 block min-h-lh px-4 before:min-w-6 before:text-end after:absolute after:inset-s-1 after:top-0 after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)/'']:before:content-[counter(line)/'']",
                  highlightLines &&
                    highlightLines.length > 0 &&
                    highlightLines.some(({ start, end }) => index >= start && index <= end) &&
                    "bg-foreground/5",
                )}>
                <span data-slot="code-block-line-content" className="min-w-0">
                  {empty ? "\n" : line}
                </span>
              </span>
            );
          })}
        </code>
      </pre>

      {expandable && (
        <div
          data-slot="code-block-footer"
          className="text-foreground-darker border-gray-3 flex min-w-0 shrink-0 items-center justify-center gap-2 border-t px-4 py-1">
          <Button
            variant="ghostLighter"
            borderRadius="smaller"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}>
            {expanded ? (
              <>
                Küçült <ChevronUpIcon />
              </>
            ) : (
              <>
                Genişlet <ChevronDownIcon />
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
