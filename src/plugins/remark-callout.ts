import { visit } from "unist-util-visit";

import { calloutTypeSchema } from "@/schemas/callout-types";

export function remarkCallout() {
  return (tree: any) => {
    visit(tree, "containerDirective", (node) => {
      if (node.name !== "callout") return;

      const type = calloutTypeSchema.parse(node.attributes?.type);

      node.data ??= {};
      node.data.hName = "callout";
      node.data.hProperties ??= {};
      node.data.hProperties.type = type;

      const title = node.attributes?.title;
      if (title) {
        node.data.hProperties.title = title.toLocaleUpperCase("tr-TR");
      } else {
        node.data.hProperties.title = type.toLocaleUpperCase("tr-TR");
      }
    });
  };
}
