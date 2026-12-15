import type { ICodeMeta } from "@/types";

export const codeMeta: ICodeMeta = {
  title: "Prettier Yapılandırması",
  description: "Kod biçimlendirmesini tutarlı hâle getirmek için hazır yapılandırma",
  type: "Yapılandırma",
  stack: ["TypeScript", "JavaScript"],
  lastUpdatedAt: new Date("14-12-2026"),
};

export const code: string = `{
  "trailingComma": "all",
  "printWidth": 100,
  "useTabs": false,
  "tabWidth": 2,
  "singleQuote": false,
  "bracketSpacing": true,
  "bracketSameLine": true,
  "arrowParens": "always",
  "embeddedLanguageFormatting": "auto",
  "semi": true,
  "plugins": [
    "@trivago/prettier-plugin-sort-imports",
    "prettier-plugin-tailwindcss"
  ],
  "importOrder": [
    "^react(?:/.*)?$",
    "^react-dom(?:/.*)?$",
    "<THIRD_PARTY_MODULES>",
    "^@/components(?:/.*)?$",
    "^@/",
    "^[./]"
  ],
  "importOrderSeparation": true,
  "importOrderSortSpecifiers": true,
  "importOrderGroupNamespaceSpecifiers": true,
  "importOrderCaseInsensitive": true
}`;
