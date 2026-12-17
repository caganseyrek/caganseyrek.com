import type { ReactNode } from "react";

import type { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";

// Globals

export type TIcon = LucideIcon | IconType;

export interface IWrapper {
  children?: ReactNode;
  className?: string;
}

// Values

export type TTechStack =
  | "TypeScript"
  | "JavaScript"
  | "Java"
  | "C#"
  | "Node.js"
  | "React.js"
  | "Next.js"
  | "Vite.js"
  | "Nest.js"
  | "Fastify"
  | "Express.js"
  | "Electron.js"
  | "SpringBoot"
  | ".NET Core"
  | "RabbitMQ"
  | "Redis"
  | "pnpm"
  | "TailwindCSS"
  | "CSS"
  | "PostgreSQL"
  | "SQL Server";

export type TCodeType = "Arayüz Bileşeni" | "Yardımcı Kod" | "Yapılandırma";

// Resources (Articles and Codes)

export interface IArticleMeta {
  title: string;
  description: string;
  lastUpdatedAt: Date;
  publishedAt: Date;
  author: {
    fullName: string;
    profilePicture: string;
  };
}

export interface ICodeMeta {
  title: string;
  description: string;
  lastUpdatedAt: Date;
  type: TCodeType;
  stack: TTechStack[];
}

export interface IListedArticle extends IArticleMeta {
  slug: string;
}

export interface IListedCode extends ICodeMeta {
  slug: string;
}

// Table of Contents

export interface IHeading {
  level: number;
  text: string;
}

export interface IHeadingNode extends IHeading {
  children: IHeadingNode[];
}

export type TTableOfContents = IHeadingNode[];
