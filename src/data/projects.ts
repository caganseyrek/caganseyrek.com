import type { TTechStack } from "@/types";

export interface IProject {
  key: string;
  title: string;
  description: string;
  isHighlighted: boolean;
  stack: TTechStack[];
  links:
    | [
        { key: string; type: "repository"; url: string },
        { key: string; type: "website"; url: string },
      ]
    | [{ key: string; type: "repository"; url: string }]
    | [{ key: string; type: "website"; url: string }];
}

export const projects: IProject[] = [
  {
    key: "uzunmuhendislikproje",
    title: "Uzun Mühendislik",
    description: "Uzun Mühendislik & Proje Tasarım şirketi internet sitesi",
    isHighlighted: true,
    stack: ["TypeScript", "Next.js", "TailwindCSS"],
    links: [
      {
        key: "uzunmuhendislikproje-website",
        type: "website",
        url: "https://uzunmuhendislikproje.com/",
      },
    ],
  },
  {
    key: "izmir-atlasi",
    title: "İzmir Atlası",
    description: "İzmir'deki önemli, tarihi ve kültürel yerleri gösteren interaktif harita",
    isHighlighted: true,
    stack: ["TypeScript", "Vite.js", "Node.js", "TailwindCSS"],
    links: [
      {
        key: "izmir-atlasi-repository",
        type: "repository",
        url: "https://github.com/caganseyrek/izmir-atlasi",
      },
      {
        key: "izmir-atlasi-website",
        type: "website",
        url: "https://atlas.caganseyrek.com/",
      },
    ],
  },
  {
    key: "johnson",
    title: "Johnson",
    description: "Sunucu grubu yönetimi için discovery ve proxy servisi",
    isHighlighted: true,
    stack: ["C#", ".NET Core", "RabbitMQ", "Redis"],
    links: [
      {
        key: "johnson-repository",
        type: "repository",
        url: "https://github.com/caganseyrek/Johnson",
      },
    ],
  },
  {
    key: "flightcoordinator",
    title: "FlightCoordinator",
    description: "Mezuniyet projesi olarak geliştirilen otomatik uçuş yönetim uygulaması",
    isHighlighted: false,
    stack: ["TypeScript", "Java", "Next.js", "SpringBoot"],
    links: [
      {
        key: "flightcoordinator-repository",
        type: "repository",
        url: "https://github.com/FlightCoordinator/FlightCoordinator",
      },
    ],
  },
  {
    key: "caganseyrek.com",
    title: "caganseyrek.com",
    description: "Kişisel web sitemin kaynak kodları (şu an bulunduğumuz yer)",
    isHighlighted: false,
    stack: ["TypeScript", "Next.js"],
    links: [
      {
        key: "caganseyrek.com-repository",
        type: "repository",
        url: "https://github.com/caganseyrek/caganseyrek.com",
      },
    ],
  },
  {
    key: "easy-requester",
    title: "EasyRequester",
    description: "Hafif ve modüler bir HTTP istemci kütüphanesi",
    isHighlighted: false,
    stack: ["TypeScript", "Node.js"],
    links: [
      {
        key: "easy-requester-repository",
        type: "repository",
        url: "https://github.com/caganseyrek/easy-requester",
      },
    ],
  },
];
