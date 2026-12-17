import { default as JSON5 } from "json5";
import { visit } from "unist-util-visit";

import { supportedLanguages } from "@/lib/highlighter";

import { codeBlockOptionsSchema } from "@/schemas/code-block-props";

export function remarkCodeBlock() {
  return (tree: any) => {
    visit(tree, "code", (node) => {
      if (node.lang && !supportedLanguages.includes(node.lang)) {
        throw new Error("Unsupported code language");
      }

      node.data ??= {};
      node.data.hProperties ??= {};
      node.data.hProperties.language = node.lang;

      if (node.meta) {
        const parsedMeta = JSON5.parse(node.meta);
        const options = codeBlockOptionsSchema.parse(parsedMeta);

        node.data.hProperties.options = options;
      }
    });
  };
}
