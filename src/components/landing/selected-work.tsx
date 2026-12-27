import Image from "next/image";
import { workProjects } from "@/lib/content";
import { ArrowRight } from "./icons";
import { Reveal } from "./reveal";
import "./work-ai-results.css";

export function SelectedWork() {
  return (
    <section className="work" id="work">
      <div className="vd-container">
        <div className="work-head">
          <div>
            <Reveal>
              <p className="vd-eyebrow">(03) SELECTED WORK</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="vd-h2 work-title">
                Successful projects,
                <br />
                <span className="vd-grad">real business outcomes.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <a className="work-all" href="#contact">
              Browse all projects
              <ArrowRight width={15} height={15} />
            </a>
          </Reveal>
        </div>

        <div className="work-grid">
          {workProjects.map((project, index) => (
            <Reveal
              key={project.name}
              delay={index * 0.07}
              className={`work-cell work-${project.visual}`}
            >
              <a
                className="work-card"
                href="#contact"
                aria-label={`${project.name} — ${project.result}`}
              >
                <div className="work-visual" aria-hidden="true">
                  <Image
                    src={`/images/work/${project.visual}.webp`}
                    alt=""
                    fill
                    sizes={
                      project.visual === "greenroom"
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
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
