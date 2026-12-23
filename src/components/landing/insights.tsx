import { insights } from "@/lib/content";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "./icons";
import { Reveal } from "./reveal";
import "./later-sections.css";

export function Insights() {
  return (
    <section className="ins" id="insights">
      <div className="vd-container">
        <div className="ins-head">
          <div>
            <Reveal>
              <p className="vd-eyebrow">(11) INSIGHTS</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="vd-h2 ins-title">
                Growth playbooks, <span className="vd-grad">straight from the work.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <a className="work-all" href="#contact">
              Read all insights
              <ArrowRight width={15} height={15} />
            </a>
          </Reveal>
        </div>

        <div className="ins-grid">
          {insights.map((article, index) => (
            <Reveal
              key={article.title}
              delay={index * 0.08}
              className="ins-cell"
            >
              <a className="ins-card" href="#contact">
                <div className={`ins-cover ins-cover-${article.tone}`}>
                  <div className="ins-cover-art" aria-hidden="true">
                    {article.tone === "ai" && (
                      <>
                        <span className="ins-bubble ins-bubble-a">AI</span>
                        <span className="ins-bubble ins-bubble-b" />
                        <span className="ins-spark" />
                      </>
                    )}
                    {article.tone === "paid" && (
                      <>
                        <span className="ins-bar ins-bar-a" />
                        <span className="ins-bar ins-bar-b" />
                        <span className="ins-bar ins-bar-c" />
                        <span className="ins-trend" />
                      </>
                    )}
                    {article.tone === "app" && (
                      <>
                        <span className="ins-phone">
                          <i />
                          <i />
                          <i />
                        </span>
                        <span className="ins-ring-art" />
                      </>
                    )}
                  </div>
                  <span className="ins-category">{article.category}</span>
                  <span className="ins-hover-arrow">
                    <ArrowUpRight width={16} height={16} />
                  </span>
                </div>
                <div className="ins-body">
                  <h3>{article.title}</h3>
                  <div className="ins-meta">
                    <Image
                      src={article.photo}
                      alt=""
                      width={28}
                      height={28}
                      className="ins-avatar"
                    />
                    <span>{article.author}</span>
                    <i aria-hidden="true" />
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
