import Link from "next/link";
import { InsightCard } from "@/components/landing/insight-card";
import { getCopy, getSite } from "@/lib/cms";
import { entryMetadata } from "@/lib/entry-metadata";
import "@/components/article/article.css";

export async function generateMetadata() {
  const { insights: copy } = await getCopy("lists");
  return entryMetadata({
    path: "/insights",
    title: copy.label,
    description: copy.description,
  });
}

export default async function InsightsPage() {
  const [{ posts }, { insights: copy }] = await Promise.all([
    getSite(),
    getCopy("lists"),
  ]);
  const live = posts.filter((post) => post.href);
  return (
    <main className="list">
      <div className="vd-container">
        <header className="list-head">
          <p className="vd-eyebrow">{copy.label}</p>
          <h1>
            {copy.title} <span className="vd-grad">{copy.highlight}</span>
          </h1>
          <p>{copy.description}</p>
        </header>
        {live.length > 0 ? (
          <div className="ins-grid">
            {live.map((post) => (
              <div className="ins-cell" key={post.href}>
                <InsightCard article={post} />
              </div>
            ))}
          </div>
        ) : (
          <p className="list-empty">
            {copy.empty} <Link href="/contact">{copy.emptyLink}</Link>.
          </p>
        )}
      </div>
    </main>
  );
}
