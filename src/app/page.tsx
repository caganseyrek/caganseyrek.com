import { ExternalLink } from "lucide-react";
import Image from "next/image";

import { FlexBox } from "@/components/base/flexbox";
import { Link } from "@/components/base/link";
import { Separator } from "@/components/base/separator";

import { ProjectContainer } from "@/components/project-container";

import { paths } from "@/data/menu-items";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <FlexBox align="top_left" className="gap-5 max-[575px]:flex-col max-[575px]:items-center">
        <div className="bg-gray-1 border-gray-2 relative size-37.5 min-w-37.5 cursor-pointer rounded-md border max-[450px]:size-32.5 max-[450px]:min-w-32.5">
          <Image
            src="/images/portrait_drawing.png"
            className="size-37.5 rounded-lg select-none max-[450px]:size-32.5"
            alt="My profile picture"
            title="My profile picture"
            aria-label="My profile picture"
            style={{
              filter:
                "drop-shadow(0 0 0 white) drop-shadow(1.5px 0 0 white) drop-shadow(-1.5px 0 0 white) drop-shadow(0 1.5px 0 white) drop-shadow(0 -2px 0 white)",
            }}
          />
        </div>

        <FlexBox
          direction="column"
          align="top_left"
          className="gap-2.5 max-[575px]:items-center max-[575px]:text-center">
          <h1 className="text-foreground w-full text-2xl font-semibold tracking-tight">
            Selam, Ben Çağan!
          </h1>
          <p>Bilgisayar mühendisi ve full-stack yazılım geliştiricisiyim.</p>
          <p>
            Ölçeklenebilir yazılım sistemleri geliştiriyor ve açık kaynak projeler üretiyorum. Yeni
            teknolojileri takip ederek ve farklı yazılım mimarisi yaklaşımlarını deneyerek kendimi
            sürekli geliştirmeye önem veriyorum.
          </p>
          <p>Yazılımın dışında tarihe, haritalara ve Formula 1&apos;e büyük ilgi duyuyorum.</p>
        </FlexBox>
      </FlexBox>

      <Separator decorative className="block" />

      <FlexBox align="top_left" className="flex-wrap gap-3">
        <FlexBox
          overrides="space-between"
          className="gap-2 max-[450px]:flex-col max-[450px]:items-center">
          <span className="text-foreground-muted text-foreground tracking-tigh w-full text-lg font-medium max-[450px]:text-center">
            Öne Çıkan Projeler
          </span>

          <Link
            destination={{ type: "internal", path: paths.projeler }}
            asButton={{ variant: "ghost" }}
            className="max-[450px]:w-full">
            Tüm Projeleri Gör <ExternalLink className="size-4 shrink-0" />
          </Link>
        </FlexBox>

        <div className="grid w-full flex-1 grid-cols-3 grid-rows-1 gap-1.5 max-[620px]:grid-cols-1">
          {projects
            .filter((project) => project.isHighlighted)
            .map((project) => (
              <ProjectContainer key={project.key} project={project} forHomepage />
            ))}
        </div>
      </FlexBox>
    </>
  );
}
