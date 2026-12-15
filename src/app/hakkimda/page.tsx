import { FlexBox } from "@/components/ui/flexbox";
import { Separator } from "@/components/ui/separator";

import { PageTitle } from "@/components/pages/partials/page-title";

import { stack } from "@/data/stack";

export default function AboutMePage() {
  return (
    <>
      <PageTitle title="Hakkımda" />

      <FlexBox align="middle_left" direction="column" className="gap-4.5">
        <p>
          Bilgisayar mühendisiyim ve ağırlıklı olarak full-stack yazılım geliştirme üzerine
          çalışıyorum. Farklı teknolojileri keşfetmeyi, yeni şeyler öğrenmeyi ve fikirleri çalışan
          ürünlere dönüştürmeyi seviyorum.
        </p>

        <p>
          Projelerimde ve çalışmalarımda genellikle C# ve TypeScript dillerini kullanıyorum ve .NET
          Core, NestJS, Next.js ve Vite gibi teknolojilerden yararlanıyorum. Ancak, bugüne kadar
          farklı programlama dilleri ve teknolojilerle çalışma fırsatım oldu.
        </p>

        <p>
          Yazılımın dışında haritalara ve tarihe ilgi duyuyorum. Formula 1 başta olmak üzere motor
          sporlarını takip etmekten de keyif alıyorum.
        </p>
      </FlexBox>

      <Separator decorative className="block" />

      <FlexBox direction="column" className="gap-3 max-[500px]:gap-4.5">
        {stack.map((group) => (
          <FlexBox
            key={group.name}
            align="middle_left"
            className="max-[500px]:flex-col max-[500px]:items-start">
            <FlexBox className="text-foreground w-30 font-medium">{group.name}</FlexBox>
            <FlexBox className="flex-wrap gap-1">
              {group.items.map((item) => (
                <FlexBox
                  key={item.label}
                  align="middle_center"
                  className="bg-container w-fit rounded-lg border px-1.5 py-1 text-sm text-nowrap">
                  <item.icon className="size-3.5!" /> {item.label}
                </FlexBox>
              ))}
            </FlexBox>
          </FlexBox>
        ))}
      </FlexBox>
    </>
  );
}
