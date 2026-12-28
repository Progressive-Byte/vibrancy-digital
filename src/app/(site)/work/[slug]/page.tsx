import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Article, ArticleCta } from "@/components/article/article";
import { getCaseStudy, getCopy, getSite } from "@/lib/cms";
import { entryMetadata } from "@/lib/entry-metadata";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { work } = await getSite();
  const slugs = work.flatMap(({ href }) =>
    href ? [{ slug: href.split("/").pop() as string }] : [],
  );
  // Next needs at least one; "_" is never a case study, so it gives a 404.
  return slugs.length > 0 ? slugs : [{ slug: "_" }];
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = await getCaseStudy(slug);
  if (!item) return { title: "Page not found" };
  return entryMetadata({
    path: `/work/${slug}`,
    title: `${item.name}: ${item.result}`,
    description: item.excerpt,
    image: item.cover,
    article: true,
  });
}

export default function CaseStudyPage({ params }: Props) {
  return (
    <main>
      <Suspense>
        <CaseStudy params={params} />
      </Suspense>
    </main>
  );
}

async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const item = await getCaseStudy(slug);
  if (!item) notFound();
  const copy = await getCopy("lists");
  return (
    <Article
      back={{ href: "/work", label: copy.work.back }}
      label={item.meta}
      title={item.name}
      lead={item.excerpt}
      cover={item.cover}
      content={item.content}
      meta={
        <>
          <b className="art-result">{item.result}</b>
          {item.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </>
      }
    >
      <ArticleCta />
    </Article>
  );
}
