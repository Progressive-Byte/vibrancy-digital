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
                  <ProjectVisual visual={project.visual} />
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
                  <span className="work-result">
                    <i aria-hidden="true" />
                    {project.result}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectVisual({
  visual,
}: {
  visual: "northwind" | "lumen" | "kora" | "greenroom";
}) {
  if (visual === "northwind") {
    return (
      <div className="pv pv-northwind">
        <div className="pv-nw-nav">
          <span className="pv-nw-logo">
            <i /> Sail
          </span>
          <span>Product</span>
          <span>Pricing</span>
          <span>Resources</span>
          <span>About</span>
          <span className="pv-nw-sign">Sign in</span>
        </div>
        <div className="pv-nw-body">
          <div className="pv-nw-copy">
            <p>8% CASHBACK FOR NEW CLIENTS</p>
            <h4>
              Corporate card
              <br />
              that makes your
              <br />
              life easier
            </h4>
            <div className="pv-nw-input">
              <span>Enter your work email...</span>
              <b>Get the Card</b>
            </div>
          </div>
          <div className="pv-nw-cards">
            <span className="pv-nw-card pv-nw-card-1">VISA</span>
            <span className="pv-nw-card pv-nw-card-2">VISA</span>
            <span className="pv-nw-card pv-nw-card-3">VISA</span>
          </div>
        </div>
        <div className="pv-nw-logos">
          <span>coinbase</span>
          <span>Dropbox</span>
          <span>Booking.com</span>
          <span>wework</span>
          <span>Indeed</span>
        </div>
      </div>
    );
  }

  if (visual === "lumen") {
    return (
      <div className="pv pv-lumen">
        <div className="pv-phone">
          <div className="pv-phone-status">
            <span>9:41</span>
            <span>●●●</span>
          </div>
          <div className="pv-lumen-head">
            <span className="pv-phone-icon">
              <i />
            </span>
            <b>My Wallet</b>
            <span className="pv-phone-icon">
              <i />
            </span>
          </div>
          <div className="pv-lumen-balance">
            <p>Current Beta balance</p>
            <h4>20.86</h4>
          </div>
          <div className="pv-lumen-actions">
            <span>↑ Earn</span>
            <span>↗ Send</span>
          </div>
          <div className="pv-lumen-promo">
            <span className="pv-lumen-badge">Wordcoin Beta</span>
            <b>Verify to claim your free Wordcoin</b>
            <span className="pv-lumen-verify">VERIFY NOW</span>
          </div>
          <div className="pv-lumen-redeem">
            <span>Redeem</span>
            <span>My Wallet</span>
          </div>
        </div>
      </div>
    );
  }

  if (visual === "kora") {
    return (
      <div className="pv pv-kora">
        <div className="pv-phone pv-phone-dark">
          <div className="pv-phone-status">
            <span>9:41</span>
            <span>●●●</span>
          </div>
          <div className="pv-kora-top">
            <span className="pv-phone-icon">
              <i />
            </span>
            <span className="pv-kora-url">● arigatou.com</span>
            <span className="pv-phone-icon">
              <i />
            </span>
          </div>
          <div className="pv-kora-stats">
            <p>Fees collected $300 USD</p>
            <span>Last 24h</span>
          </div>
          <div className="pv-kora-card">
            <p>Your portfolio</p>
            <span className="pv-kora-button">+ Add liquidity</span>
            <div className="pv-kora-row">
              <i className="pv-coin pv-coin-eth" />
              <span>
                ETH / USDT
                <em>Pooled $355</em>
              </span>
              <b>$88.01</b>
            </div>
            <div className="pv-kora-row">
              <i className="pv-coin pv-coin-btc" />
              <span>
                WBTC / ETH
                <em>Pooled $120</em>
              </span>
              <b>$76.91</b>
            </div>
            <div className="pv-kora-row">
              <i className="pv-coin pv-coin-sol" />
              <span>
                SOL / USDC
                <em>Pooled $420</em>
              </span>
              <b>$84.10</b>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pv pv-greenroom">
      <div className="pv-gr-stage">
        <div className="pv-gr-video">
          <Image
            src="/images/people/screen-shot.png"
            alt=""
            width={112}
            height={112}
            aria-hidden="true"
          />
          <span className="pv-gr-feed" aria-hidden="true" />
        </div>
        <div className="pv-gr-panel">
          <div className="pv-gr-title">
            <b>Green Room</b>
            <span>8 / 12</span>
          </div>
          <div className="pv-gr-tools">
            <span>⚙</span>
            <span>▢</span>
            <span className="pv-gr-join">→ Join Green Room</span>
          </div>
        </div>
      </div>
      <div className="pv-gr-list">
        <span className="pv-gr-pill">B2B SaaS · SEO &amp; Content</span>
        <b>Live sessions that rank</b>
      </div>
    </div>
  );
}
