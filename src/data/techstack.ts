import { DiJava, DiMsqlServer } from "react-icons/di";
import {
  SiDotnet,
  SiFastify,
  SiJavascript,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

import type { TIcon, TTechStack } from "@/types";

export interface ITechStackGroup {
  name: string;
  items: {
    label: TTechStack;
    icon: TIcon;
  }[];
}

export const techstack: ITechStackGroup[] = [
  {
    name: "Diller",
    items: [
      { label: "C#", icon: TbBrandCSharp },
      { label: "TypeScript", icon: SiTypescript },
      { label: "JavaScript", icon: SiJavascript },
      { label: "Java", icon: DiJava },
    ],
  },
  {
    name: "Backend",
    items: [
      { label: ".NET Core", icon: SiDotnet },
      { label: "Nest.js", icon: SiNestjs },
      { label: "Fastify", icon: SiFastify },
      { label: "Node.js", icon: SiNodedotjs },
      { label: "PostgreSQL", icon: SiPostgresql },
      { label: "SQL Server", icon: DiMsqlServer },
    ],
  },
  {
    name: "Frontend",
    items: [
      { label: "Next.js", icon: SiNextdotjs },
      { label: "Vite.js", icon: SiVite },
      { label: "TailwindCSS", icon: SiTailwindcss },
    ],
  },
];
