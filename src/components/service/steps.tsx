import Image from "next/image";
import { Reveal } from "@/components/landing/reveal";

type Step = { when: string; title: string; text: string; image: string };

export function Steps({
  items,
  noteLabel,
  note,
}: {
  items: Step[];
  /** Bold start of the short note under the steps. */
  noteLabel: string;
  note: string;
}) {
  return (
    <>
      <ol className="sp-steps">
        {items.map((step, index) => (
          <li key={index}>
            <Reveal delay={index * 0.08}>
              <Image src={step.image} alt="" width={104} height={104} />
              <p className="sp-step-when">{step.when}</p>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
      <StepsNote noteLabel={noteLabel} note={note} />
    </>
  );
}

export function StepsNote({
  noteLabel,
  note,
}: {
  noteLabel: string;
  note: string;
}) {
  return (
    <p className="sp-steps-note">
      <b>{noteLabel}</b> {note}
    </p>
  );
}
