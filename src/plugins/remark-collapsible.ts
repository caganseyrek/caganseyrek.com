import { visit } from "unist-util-visit";

export function remarkCollapsible() {
  return (tree: any) => {
    visit(tree, "containerDirective", (node) => {
      if (node.name !== "collapsible") return;

      if (!node.attributes?.title) {
        throw new Error("A collapsible must have a title.");
      }

      node.data ??= {};
      node.data.hName = "collapsible";
      node.data.hProperties ??= {};
      node.data.hProperties.title = node.attributes.title;
    });
  };
}
