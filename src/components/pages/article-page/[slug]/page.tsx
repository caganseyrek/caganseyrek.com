// import type { Metadata } from "next";
// import { notFound } from "next/navigation";

// import { FlexBox } from "@/components/ui/flexbox";

// import { loadArticle, loadArticleList } from "@/utils/loader";

// export async function generateMetadata({
//   params,
// }: {
//   params: Promise<{ slug: string }>;
// }): Promise<Metadata> {
//   const { slug } = await params;
//   const meta = await loadArticleList(slug);
//   return { title: meta[0]?.title };
// }

// export async function generateStaticParams(): Promise<{ slug: string }[]> {
//   const metas = await loadArticleList();
//   return metas.map((code) => ({ slug: code.slug }));
// }

// export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
//   const { slug } = await params;

//   const loadedData = await loadArticle(slug);
//   if (loadedData === null) {
//     notFound();
//   }

//   const { content: Content, meta: _ } = loadedData;
//   return (
//     <FlexBox as="article" direction="column" className="gap-4.5 px-1">
//       <Content />
//     </FlexBox>
//   );
// }
