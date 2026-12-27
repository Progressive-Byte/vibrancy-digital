import Link from "next/link";
import { getCopy } from "@/lib/cms";
import "@/components/article/article.css";

export default async function NotFound() {
  const { notFound: copy } = await getCopy("lists");
  return (
    <main className="list">
      <div className="vd-container">
        <header className="list-head">
          <p className="vd-eyebrow">404</p>
          <h1>
            {copy.title} <span className="vd-grad">{copy.highlight}</span>
          </h1>
          <p>{copy.text}</p>
        </header>
        <Link
          className="vd-btn vd-btn-primary"
          href="/"
          style={{ marginTop: 28 }}
        >
          {copy.button}
        </Link>
      </div>
    </main>
  );
}
