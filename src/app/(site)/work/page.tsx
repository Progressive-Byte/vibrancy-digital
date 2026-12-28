import Image from "next/image";
import Link from "next/link";
import { getCopy, getSite } from "@/lib/cms";
import { entryMetadata } from "@/lib/entry-metadata";
import "@/components/article/article.css";

export async function generateMetadata() {
  const { work: copy } = await getCopy("lists");
  return entryMetadata({
    path: "/work",
    title: copy.label,
    description: copy.description,
  });
}

export default async function WorkPage() {
  const [{ work }, { work: copy }] = await Promise.all([
    getSite(),
    getCopy("lists"),
  ]);
  const live = work.filter((item) => item.href);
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
          <div className="case-grid">
            {live.map((item) => (
              <Link
                className="case-card"
                key={item.href}
                href={item.href as string}
              >
                <div className="case-cover">
                  <Image
                    src={item.cover}
                    alt=""
                    fill
                    sizes="(max-width: 760px) 92vw, 590px"
                  />
                </div>
                <h2>{item.name}</h2>
                <p>{item.meta}</p>
                <p className="case-result">{item.result}</p>
              </Link>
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
