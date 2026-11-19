import type { ReactNode } from "react";

import type { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";

export type TIcon = LucideIcon | IconType;

export type TTechStackItem =
  | "TypeScript"
  | "JavaScript"
  | "Java"
  | "C#"
  | "Node.js"
  | "React.js"
  | "Next.js"
  | "Vite.js"
  | "Fastify"
  | "Express.js"
  | "Electron.js"
  | "SpringBoot"
  | ".NET Core"
  | "RabbitMQ"
  | "Redis"
  | "TailwindCSS"
  | "CSS";

export type TResourceType = "Arayüz Bileşeni" | "Yardımcı Kod" | "Yapılandırma";

export interface IWrapper {
  children?: ReactNode;
  className?: string;
}

export interface IProject {
  key: string;
  icon: TIcon;
  title: string;
  description: string;
  stack: TTechStackItem[];
  links:
    | [
        { key: string; type: "repository"; url: string },
        { key: string; type: "website"; url: string },
      ]
    | [{ key: string; type: "repository"; url: string }]
    | [{ key: string; type: "website"; url: string }];
  isHighlighted: boolean;
}

export interface IResource {
  title: string;
  description: string;
  pathKey: string;
  type: TResourceType;
  stack: TTechStackItem[];
  pageContent: () => ReactNode;
}
