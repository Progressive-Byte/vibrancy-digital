import { teamMembers } from "@/lib/content";
import Image from "next/image";
import { ArrowRight } from "./icons";
import { Reveal } from "./reveal";
import "./later-sections.css";

export function Team({
  label = "(09) THE TEAM",
  hiringHref = "#contact",
}: {
  label?: string;
  hiringHref?: string;
}) {
  return (
    <section className="team" id="team">
      <div className="vd-container">
        <div className="team-head">
          <div>
            <Reveal>
              <p className="vd-eyebrow">{label}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="vd-h2 team-title">
                The people behind
                <br />
                <span className="vd-grad">your growth.</span>
              </h2>
            </Reveal>
          </div>
          <div className="team-intro">
            <Reveal delay={0.12}>
              <p className="vd-body">
                25+ strategists, performance marketers, writers, designers and
                engineers. The senior people you meet on the first call are the
                ones doing the work.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <a className="team-hiring" href={hiringHref}>
                We&rsquo;re hiring — see open roles
                <ArrowRight width={15} height={15} />
              </a>
            </Reveal>
          </div>
        </div>

        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <Reveal
              key={member.name}
              delay={index * 0.08}
              className="team-cell"
            >
              <article className="team-card">
                <div className="team-photo">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    sizes="(max-width: 520px) 90vw, (max-width: 1000px) 45vw, 300px"
                  />
                  <a
                    className="team-linkedin"
                    href="#contact"
                    aria-label={`${member.name} on LinkedIn`}
                  >
                    in
                  </a>
                </div>
                <div className="team-text">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
