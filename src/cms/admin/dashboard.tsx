import Link from "next/link";
import type { AdminViewServerProps, CollectionSlug, GlobalSlug } from "payload";
import { Glyph } from "./brand";
import { LoadContent } from "./load-content";
import { statusLabels } from "./status";

const DAY = 24 * 60 * 60 * 1000;

const actions = [
  {
    href: "/admin/collections/posts/create",
    icon: "posts",
    title: "Write an article",
    text: "Shows under Insights",
  },
  {
    href: "/admin/collections/case-studies/create",
    icon: "case-studies",
    title: "Add a case study",
    text: "Shows under Selected work",
  },
  {
    href: "/admin/collections/services",
    icon: "services",
    title: "Change prices",
    text: "On the seven service pages",
  },
  {
    href: "/admin/globals/settings",
    icon: "settings",
    title: "Edit contact details",
    text: "Email, phone, social links",
  },
];

const content: { slug: CollectionSlug; title: string; text: string }[] = [
  { slug: "posts", title: "Articles", text: "Blog posts and drafts" },
  {
    slug: "case-studies",
    title: "Case studies",
    text: "Projects and results",
  },
  {
    slug: "services",
    title: "Services & prices",
    text: "Text, prices, questions",
  },
  { slug: "team", title: "Team", text: "Photos, names, job titles" },
  {
    slug: "testimonials",
    title: "Client reviews",
    text: "Quotes on the home page",
  },
  { slug: "logos", title: "Client logos", text: "The “Trusted by” strip" },
  { slug: "media", title: "Images", text: "Everything you uploaded" },
];

const pages: { slug: GlobalSlug; title: string; text: string }[] = [
  { slug: "home", title: "Home page", text: "Every section, in order" },
  { slug: "about", title: "About page", text: "Story, facts, careers" },
  { slug: "contact", title: "Contact page", text: "Form, steps, questions" },
  { slug: "text-strategy", title: "Strategy page", text: "Sections and lists" },
  { slug: "text-saas", title: "SaaS & app page", text: "Sections and lists" },
  { slug: "text-content", title: "Content page", text: "Sections and lists" },
  { slug: "text-seo", title: "SEO page", text: "Sections and lists" },
  { slug: "text-web", title: "Web design page", text: "Sections and lists" },
  {
    slug: "text-automation",
    title: "Automation page",
    text: "Sections and lists",
  },
  { slug: "text-ai", title: "AI marketing page", text: "Sections and lists" },
  { slug: "text-menu", title: "Menu & footer", text: "Links and small print" },
  {
    slug: "text-shared",
    title: "Repeated texts",
    text: "The same on several pages",
  },
  {
    slug: "text-lists",
    title: "Articles, case studies & 404",
    text: "The list pages",
  },
];

/** The first screen after signing in: new messages, shortcuts and content. */
export async function Dashboard({ initPageResult }: AdminViewServerProps) {
  const { req } = initPageResult;
  const { payload, user } = req;
  // eslint-disable-next-line react-hooks/purity -- rendered once per request on the server
  const monthAgo = new Date(Date.now() - 30 * DAY).toISOString();
  const as = { req, overrideAccess: false } as const;

  const [fresh, month, won, latest, settings, ...counts] = await Promise.all([
    payload.count({
      collection: "leads",
      where: { status: { equals: "new" } },
      ...as,
    }),
    payload.count({
      collection: "leads",
      where: { createdAt: { greater_than: monthAgo } },
      ...as,
    }),
    payload.count({
      collection: "leads",
      where: { status: { equals: "won" } },
      ...as,
    }),
    payload.find({ collection: "leads", limit: 6, sort: "-createdAt", ...as }),
    payload.findGlobal({ slug: "settings", ...as }),
    ...content.map(({ slug }) => payload.count({ collection: slug, ...as })),
  ]);

  const numbers = [
    {
      value: fresh.totalDocs,
      label: "New messages",
      icon: "leads",
      href: "/admin/collections/leads?where[status][equals]=new",
      hot: fresh.totalDocs > 0,
    },
    {
      value: month.totalDocs,
      label: "Messages in 30 days",
      icon: "month",
      href: "/admin/collections/leads",
    },
    {
      value: won.totalDocs,
      label: "Became clients",
      icon: "won",
      href: "/admin/collections/leads?where[status][equals]=won",
    },
  ];

  return (
    <div className="vd-dash">
      <header className="vd-dash-head">
        <div>
          <h1>Hello, {user?.name || "there"}</h1>
          <p>
            {fresh.totalDocs === 0
              ? "No new messages. You’re all caught up."
              : `${fresh.totalDocs} new ${fresh.totalDocs === 1 ? "message is" : "messages are"} waiting for a reply.`}
          </p>
        </div>
        <a className="vd-dash-site" href="/" target="_blank" rel="noopener">
          View website
        </a>
      </header>

      {!settings.seeded && <LoadContent isAdmin={user?.role === "admin"} />}

      <ul className="vd-numbers">
        {numbers.map((item) => (
          <li key={item.label}>
            <Link
              prefetch={false}
              href={item.href}
              className={item.hot ? "is-hot" : undefined}
            >
              <Glyph name={item.icon} />
              <b>{item.value}</b>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="vd-dash-cols">
        <section className="vd-panel">
          <div className="vd-panel-head">
            <h2>Latest messages</h2>
            <Link prefetch={false} href="/admin/collections/leads">
              See all
            </Link>
          </div>
          {latest.docs.length === 0 ? (
            <p className="vd-empty">
              Messages from the contact form will appear here.
            </p>
          ) : (
            <ul className="vd-leads">
              {latest.docs.map((lead) => (
                <li key={lead.id}>
                  <Link
                    prefetch={false}
                    href={`/admin/collections/leads/${lead.id}`}
                  >
                    <span className="vd-initial" aria-hidden="true">
                      {lead.name.slice(0, 1).toUpperCase()}
                    </span>
                    <span className="vd-lead-who">
                      <b>{lead.name}</b>
                      <span>{lead.service}</span>
                    </span>
                    <time dateTime={lead.createdAt}>
                      {new Date(lead.createdAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        timeZone: "Asia/Dhaka",
                      })}
                    </time>
                    <span className={`vd-status is-${lead.status}`}>
                      {statusLabels[lead.status]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="vd-panel">
          <div className="vd-panel-head">
            <h2>What do you want to do?</h2>
          </div>
          <ul className="vd-actions">
            {actions.map((item) => (
              <li key={item.href}>
                <Link prefetch={false} href={item.href}>
                  <span className="vd-chip">
                    <Glyph name={item.icon} />
                  </span>
                  <span>
                    <b>{item.title}</b>
                    <small>{item.text}</small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <h2 className="vd-dash-title">Pages</h2>
      <ul className="vd-tiles">
        {pages.map((item) => (
          <li key={item.slug}>
            <Link prefetch={false} href={`/admin/globals/${item.slug}`}>
              <span className="vd-chip">
                <Glyph name="page" />
              </span>
              <span>
                <b>{item.title}</b>
                <small>{item.text}</small>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="vd-dash-title">Website content</h2>
      <ul className="vd-tiles">
        {content.map((item, index) => (
          <li key={item.slug}>
            <Link prefetch={false} href={`/admin/collections/${item.slug}`}>
              <span className="vd-chip">
                <Glyph name={item.slug} />
              </span>
              <span>
                <b>{item.title}</b>
                <small>{item.text}</small>
              </span>
              <i>{counts[index].totalDocs}</i>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
