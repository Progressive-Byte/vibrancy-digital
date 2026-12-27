import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Article, ArticleCta } from "@/components/article/article";
import { getPost, getCopy, getSite } from "@/lib/cms";
import { entryMetadata } from "@/lib/entry-metadata";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { posts } = await getSite();
  const slugs = posts.flatMap(({ href }) =>
    href ? [{ slug: href.split("/").pop() as string }] : [],
  );
  // Next needs at least one; "_" is never an article, so it gives a 404.
  return slugs.length > 0 ? slugs : [{ slug: "_" }];
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Page not found" };
  return entryMetadata({
    path: `/insights/${slug}`,
    title: post.title,
    description: post.excerpt,
    image: post.cover,
    article: true,
  });
}

export default function PostPage({ params }: Props) {
  return (
    <main>
      <Suspense>
        <Post params={params} />
      </Suspense>
    </main>
  );
}

async function Post({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const copy = await getCopy("lists");
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `${siteConfig.url}${post.cover}`,
    datePublished: post.date,
    dateModified: post.updated,
    author: { "@type": "Person", name: post.author },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    mainEntityOfPage: `${siteConfig.url}/insights/${slug}`,
  }).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <Article
        back={{ href: "/insights", label: copy.insights.back }}
        label={post.category}
        title={post.title}
        lead={post.excerpt}
        cover={post.cover}
        content={post.content}
        meta={
          <>
            {post.photo && (
              <Image src={post.photo} alt="" width={32} height={32} />
            )}
            <b>{post.author}</b>
            {post.date && (
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "Asia/Dhaka",
                })}
              </time>
            )}
            <span>{post.readTime}</span>
          </>
        }
      >
        <ArticleCta />
      </Article>
    </>
  );
}
