import type { ReactNode } from "react";
import { Reveal } from "@/components/landing/reveal";
import { getCopy } from "@/lib/cms";
import type { Price } from "@/lib/service-pages";

export async function PriceCards({ prices }: { prices: Price[] }) {
  const { from } = (await getCopy("shared")).prices;
  return (
    <div className={`sp-prices ${prices.length === 3 ? "is-three" : ""}`}>
      {prices.map((item, index) => (
        <Reveal key={item.title} className="sp-price" delay={index * 0.08}>
          {item.badge && <span className="sp-price-badge">{item.badge}</span>}
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <p className="sp-price-from">{from}</p>
          <p className="sp-price-value">
            <b>{item.price}</b> {item.unit}
          </p>
          <ul>
            {item.chips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}

export function PolicyBar({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <Reveal className="sp-policy">
      <b>{label}</b>
      {children}
    </Reveal>
  );
}

export function ToolList({ label, tools }: { label: string; tools: string[] }) {
  return (
    <Reveal className="sp-tools">
      <p>{label}</p>
      <ul>
        {tools.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
    </Reveal>
  );
}
