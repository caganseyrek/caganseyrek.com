import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

import type { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";

// Globals

export type TIcon = LucideIcon | IconType;

export interface IWrapperProps {
  children?: ReactNode;
  className?: string;
}

export type TAsComponentProps<T extends ElementType, TProps = object> = TProps & {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof TProps | "as">;

export interface IGroup<TItem> {
  title: string;
  items: TItem[];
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

// Articles

export interface IArticleMeta {
  title: string;
  tags: TTechStack[];
  lastUpdatedAt: Date;
  publishedAt: Date;
}

export interface IListedArticle extends IArticleMeta {
  slug: string;
}

export interface IArticleContent {
  meta: IArticleMeta;
  content: string;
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
