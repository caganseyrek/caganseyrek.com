import {
  // BlocksIcon,
  DatabaseZapIcon,
  // FeatherIcon,
  HardHatIcon,
  LinkIcon,
  MapPinIcon,
  PlaneIcon,
  UserCircleIcon,
} from "lucide-react";

import type { IProject } from "@/types";

export const projects: IProject[] = [
  {
    key: "uzunmuhendislikproje",
    icon: HardHatIcon,
    title: "Uzun Mühendislik",
    description: "Uzun Mühendislik & Proje Tasarım şirketi internet sitesi",
    stack: ["TypeScript", "Next.js", "TailwindCSS"],
    links: [
      {
        key: "uzunmuhendislikproje-website",
        type: "website",
        url: "https://uzunmuhendislikproje.com/",
      },
    ],
    isHighlighted: true,
  },
  {
    key: "izmir-atlasi",
    icon: MapPinIcon,
    title: "İzmir Atlası",
    description: "İzmir'deki önemli, tarihi ve kültürel yerleri gösteren interaktif harita",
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
    isHighlighted: true,
  },
  {
    key: "johnson",
    icon: DatabaseZapIcon,
    title: "Johnson",
    description: "Sunucu grubu yönetimi için discovery ve proxy servisi",
    stack: ["C#", ".NET Core", "RabbitMQ", "Redis"],
    links: [
      {
        key: "johnson-repository",
        type: "repository",
        url: "https://github.com/caganseyrek/Johnson",
      },
    ],
    isHighlighted: true,
  },
  {
    key: "flightcoordinator",
    icon: PlaneIcon,
    title: "FlightCoordinator",
    description: "Mezuniyet projesi olarak geliştirilen otomatik uçuş yönetim uygulaması",
    stack: ["TypeScript", "Java", "Next.js", "SpringBoot"],
    links: [
      {
        key: "flightcoordinator-repository",
        type: "repository",
        url: "https://github.com/FlightCoordinator/FlightCoordinator",
      },
    ],
    isHighlighted: false,
  },
  // {
  //   key: "featherstack",
  //   icon: FeatherIcon,
  //   title: "FeatherStack",
  //   description: "",
  //   stack: ["Next.js", "Node.js"],
  //   links: [
  //     {
  //       key: "featherstack-repository",
  //       type: "repository",
  //       url: "https://github.com/caganseyrek/featherstack",
  //     },
  //   ],
  //   isHighlighted: false,
  // },
  // {
  //   key: "scaffolder",
  //   icon: BlocksIcon,
  //   title: "Scaffolder",
  //   description: "Önceden tanımlanmış yapılandırmalarla hızlı proje kurulumu sağlayan CLI aracı",
  //   stack: ["Next.js", "Vite.js", "Fastify", "Node.js"],
  //   links: [
  //     {
  //       key: "scaffolder-repository",
  //       type: "repository",
  //       url: "https://github.com/caganseyrek/scaffolder",
  //     },
  //   ],
  //   isHighlighted: false,
  // },
  {
    key: "caganseyrek.com",
    icon: UserCircleIcon,
    title: "caganseyrek.com",
    description: "Kişisel web sitemin kaynak kodları (şu an bulunduğumuz yer)",
    stack: ["TypeScript", "Next.js"],
    links: [
      {
        key: "caganseyrek.com-repository",
        type: "repository",
        url: "https://github.com/caganseyrek/caganseyrek.com",
      },
    ],
    isHighlighted: false,
  },
  {
    key: "easy-requester",
    icon: LinkIcon,
    title: "EasyRequester",
    description: "Hafif ve modüler bir HTTP istemci kütüphanesi",
    stack: ["TypeScript", "Node.js"],
    links: [
      {
        key: "easy-requester-repository",
        type: "repository",
        url: "https://github.com/caganseyrek/easy-requester",
      },
    ],
    isHighlighted: false,
  },
];
