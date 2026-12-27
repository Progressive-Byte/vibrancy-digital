import { getCopy, getSite } from "@/lib/cms";
import Image from "next/image";
import { ArrowRight } from "./icons";
import { Reveal } from "./reveal";
import "./later-sections.css";

export async function Team({
  label,
  hiringHref = "#contact",
}: {
  label?: string;
  hiringHref?: string;
}) {
  const [{ team }, { team: copy }] = await Promise.all([
    getSite(),
    getCopy("home"),
  ]);
  if (team.length === 0) return null;
  return (
    <section className="team" id="team">
      <div className="vd-container">
        <div className="team-head">
          <div>
            <Reveal>
              <p className="vd-eyebrow">{label ?? copy.label}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="vd-h2 team-title">
                {copy.title}
                <br />
                <span className="vd-grad">{copy.highlight}</span>
              </h2>
            </Reveal>
          </div>
          <div className="team-intro">
            <Reveal delay={0.12}>
              <p className="vd-body">{copy.text}</p>
            </Reveal>
            <Reveal delay={0.18}>
              <a className="team-hiring" href={hiringHref}>
                {copy.hiring}
                <ArrowRight width={15} height={15} />
              </a>
            </Reveal>
          </div>
        </div>

        <div className="team-grid">
          {team.map((member, index) => (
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
                    href={member.linkedin ?? "#contact"}
                    {...(member.linkedin && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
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
