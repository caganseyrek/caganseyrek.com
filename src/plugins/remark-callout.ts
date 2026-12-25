import { visit } from "unist-util-visit";

import { getValidCalloutType } from "@/components/ui/callout";

export function remarkCallout() {
  return (tree: any) => {
    visit(tree, "containerDirective", (node) => {
      if (node.name !== "callout") return;

      node.data ??= {};
      node.data.hName = "callout";
      node.data.hProperties ??= {};
      node.data.hProperties.type = getValidCalloutType(node.attributes?.type);
    });
  };
}
