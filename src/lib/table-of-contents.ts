import type { IHeading, IHeadingNode, TTableOfContents } from "@/types";

/**
 * Extracts the headings from the markdown file, and builds a table of contents tree from them.
 *
 * @param mdContent Unparsed file content, in Markdown format.
 * @returns \`TTableOfContents\` Table of contents tree built by the generator.
 */
export function generateToc(mdContent: string): TTableOfContents {
  const contentLines: string[] = mdContent.split("\n");

  const parsedHeadings: IHeading[] = [];
  for (const heading of contentLines) {
    const match: RegExpMatchArray | null = heading.match(/^(#{1,6})\\s+(.+)$/);

    if (!match) continue;

    const level: number = match[1]!.length;
    const text: string = match[2]!.trim();
    parsedHeadings.push({ level: level, text: text });
  }

  const generatedNodes: IHeadingNode[] = [];
  const stack: IHeadingNode[] = [];

  for (const heading of parsedHeadings) {
    const node: IHeadingNode = {
      text: heading.text,
      level: heading.level,
      children: [],
    };

    while (stack.length > 0 && stack[stack.length - 1]!.level >= heading.level) {
      stack.pop();
    }

    if (stack.length === 0) {
      generatedNodes.push(node);
    } else {
      stack[stack.length - 1]!.children.push(node);
    }
    stack.push(node);
  }

  return generatedNodes;
}
