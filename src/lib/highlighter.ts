import { createHighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

export const highlighter = await createHighlighterCore({
  themes: [import("shiki/themes/github-dark-dimmed.mjs"), import("shiki/themes/github-light.mjs")],
  langs: [
    // import("shiki/langs/c.mjs"),
    // import("shiki/langs/cpp.mjs"),
    // import("shiki/langs/csharp.mjs"),
    import("shiki/langs/css.mjs"),
    import("shiki/langs/html.mjs"),
    // import("shiki/langs/java.mjs"),
    import("shiki/langs/javascript.mjs"),
    import("shiki/langs/json.mjs"),
    import("shiki/langs/markdown.mjs"),
    // import("shiki/langs/shell.mjs"),
    // import("shiki/langs/sql.mjs"),
    import("shiki/langs/typescript.mjs"),
    import("shiki/langs/tsx.mjs"),
  ],
  engine: createJavaScriptRegexEngine({ forgiving: true }),
  langAlias: {
    ts: "typescript",
    js: "javascript",
    md: "markdown",
  },
});
