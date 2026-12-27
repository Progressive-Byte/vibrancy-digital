import Image from "next/image";
import Link from "next/link";
import { getCopy, getSite } from "@/lib/cms";
import { ArrowRight } from "./icons";
import { Reveal } from "./reveal";
import "./work-ai-results.css";

/** The four places in the grid, named after the projects they were made for. */
const places = ["northwind", "lumen", "kora", "greenroom"];

export async function SelectedWork() {
  const [{ work }, { work: copy }] = await Promise.all([
    getSite(),
    getCopy("home"),
  ]);
  if (work.length === 0) return null;
  return (
    <section className="work" id="work">
      <div className="vd-container">
        <div className="work-head">
          <div>
            <Reveal>
              <p className="vd-eyebrow">{copy.label}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="vd-h2 work-title">
                {copy.title}
                <br />
                <span className="vd-grad">{copy.highlight}</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <Link
              className="work-all"
              href={work.some((item) => item.href) ? "/work" : "#contact"}
            >
              {copy.button}
              <ArrowRight width={15} height={15} />
            </Link>
          </Reveal>
        </div>

        <div className="work-grid">
          {work.slice(0, places.length).map((project, index) => (
            <Reveal
              key={project.name}
              delay={index * 0.07}
              className={`work-cell work-${places[index]}`}
            >
              <Link
                className="work-card"
                href={project.href ?? "#contact"}
                aria-label={`${project.name} — ${project.result}`}
              >
                <div className="work-visual" aria-hidden="true">
                  <Image
                    src={project.cover}
                    alt=""
                    fill
                    sizes={
                      places[index] === "greenroom"
                        ? "(max-width: 900px) 170vw, 940px"
                        : "(max-width: 900px) 150vw, 800px"
                    }
                  />
                </div>
                <span className="work-shade" aria-hidden="true" />
                <div className="work-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="work-info">
                  <div className="work-client">
                    <p className="work-meta">{project.meta}</p>
                    <h3>{project.name}</h3>
                  </div>
                  <span className="work-result">{project.result}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
