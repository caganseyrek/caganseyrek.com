import { cn } from "cn";
import { ExternalLink, GlobeIcon } from "lucide-react";
import { default as Image } from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiGithub } from "react-icons/si";

import { FlexBox } from "@/components/ui/flexbox";
import { Separator } from "@/components/ui/separator";

import { DisplayContainer } from "@/components/pages/partials/display-container";

import { Link } from "@/components/link";

import { paths } from "@/data/menu";
import { metadata } from "@/data/metadata";
import { projects } from "@/data/projects";

export default function HomePage() {
  return (
    <>
      <FlexBox
        align="middle_left"
        className="h-65 gap-6 max-[650px]:h-auto max-[650px]:flex-col-reverse">
        <FlexBox direction="column" align="middle_left" className="gap-3 max-[650px]:items-center">
          <h1 className="text-foreground w-full text-3xl font-semibold tracking-tight max-[650px]:text-center">
            Selam, Ben Çağan!
          </h1>

          <div className="max-[650px]:text-center">
            <p className="max-[450px]:mb-2">
              Bilgisayar mühendisi ve full-stack yazılım geliştiricisiyim.
            </p>
            <p>
              Ölçeklenebilir yazılım sistemleri geliştiriyor ve açık kaynak projeler üretiyorum.
            </p>
          </div>

          <FlexBox align="middle_right" className="mt-1.5 w-fit max-[650px]:justify-center">
            <Link destination={{ type: "external", url: metadata.urls.github }} asButton>
              <FaGithub className="size-4.5!" /> GitHub
            </Link>

            <Link destination={{ type: "external", url: metadata.urls.linkedin }} asButton>
              <FaLinkedin className="size-4.5!" /> LinkedIn
            </Link>
          </FlexBox>
        </FlexBox>

        <div
          className={cn(
            "bg-container size-37.5 min-w-37.5 rounded-xl border select-none",
            "max-[400px]:size-32.5 max-[400px]:min-w-32.5",
          )}
          draggable={false}>
          <Image
            width={150}
            height={150}
            loading="eager"
            src="/images/portrait_drawing.png"
            alt="Profil Fotoğrafım"
            title="Profil Fotoğrafım"
            aria-label="Profil Fotoğrafım"
            draggable={false}
            style={{
              filter:
                "drop-shadow(0 0 0 white) drop-shadow(1.5px 0 0 white) drop-shadow(-1.5px 0 0 white) drop-shadow(0 1.5px 0 white) drop-shadow(0 -2px 0 white)",
            }}
          />
        </div>
      </FlexBox>

      <Separator decorative className="block" />

      <FlexBox align="top_left" className="flex-wrap gap-3">
        <FlexBox className="space-between gap-2">
          <span className="text-foreground w-full text-lg font-medium tracking-tight">
            Öne Çıkan Projeler
          </span>

          <Link
            destination={{ type: "internal", path: paths.projects }}
            asButton={{ variant: "ghost" }}
            className="max-[375px]:size-9">
            <span className="max-[375px]:sr-only">Tüm Projeleri Gör</span>
            <ExternalLink className="size-4 shrink-0" />
          </Link>
        </FlexBox>

        <div className="grid w-full flex-1 grid-cols-3 grid-rows-1 gap-3 max-[650px]:grid-cols-1">
          {projects
            .filter((project) => project.isHighlighted)
            .map((project) => (
              <DisplayContainer
                key={project.key}
                title={project.title}
                description={project.description}
                links={project.links.map((link) => ({
                  key: link.key,
                  icon: link.type === "repository" ? SiGithub : GlobeIcon,
                  label: link.type === "repository" ? "Kaynak" : "Website",
                  destination: { type: "external", url: link.url },
                }))}
              />
            ))}
        </div>
      </FlexBox>
    </>
  );
}
