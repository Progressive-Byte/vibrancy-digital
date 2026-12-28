import { getCopy, getSite } from "@/lib/cms";
import Link from "next/link";
import { ArrowRight } from "./icons";
import { InsightCard } from "./insight-card";
import { Reveal } from "./reveal";
import "./later-sections.css";

export async function Insights() {
  const [{ posts }, { insights: copy }] = await Promise.all([
    getSite(),
    getCopy("home"),
  ]);
  if (posts.length === 0) return null;
  return (
    <section className="ins" id="insights">
      <div className="vd-container">
        <div className="ins-head">
          <div>
            <Reveal>
              <p className="vd-eyebrow">{copy.label}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="vd-h2 ins-title">
                {copy.title}
                <br />
                <span className="vd-grad">{copy.highlight}</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <Link
              className="work-all"
              href={posts.some((post) => post.href) ? "/insights" : "#contact"}
            >
              {copy.button}
              <ArrowRight width={15} height={15} />
            </Link>
          </Reveal>
        </div>

        <div className="ins-grid">
          {posts.slice(0, 3).map((article, index) => (
            <Reveal
              key={article.title}
              delay={index * 0.08}
              className="ins-cell"
            >
              <InsightCard article={article} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
