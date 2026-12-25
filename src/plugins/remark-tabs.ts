import { visit } from "unist-util-visit";

export function remarkTabs() {
  return (tree: any) => {
    visit(tree, "containerDirective", (node) => {
      if (node.name !== "tabs") return;

      const items = node.children
        .filter((child: any) => child.type === "containerDirective" && child.name === "tab")
        .map((child: any, index: number) => {
          const label = child.attributes?.label;
          const value = child.attributes?.value ?? label;

          if (!label || !value) {
            throw new Error(`Tab at index ${index} requires a label.`);
          }

          child.data ??= {};
          child.data.hName = "tab";
          child.data.hProperties ??= {};
          child.data.hProperties.label = label;
          child.data.hProperties.value = value;

          return child;
        });

      if (items.length === 0) {
        throw new Error("Tabs must contain at least one tab.");
      }

      node.data ??= {};
      node.data.hName = "tabs";
      node.data.hProperties ??= {};
    });
  };
}
