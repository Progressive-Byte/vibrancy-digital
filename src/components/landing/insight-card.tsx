import Image from "next/image";
import Link from "next/link";
import type { PostCard } from "@/lib/cms";
import { ArrowUpRight } from "./icons";
import "./later-sections.css";

export function InsightCard({ article }: { article: PostCard }) {
  return (
    <Link className="ins-card" href={article.href ?? "/contact"}>
      <div className="ins-cover">
        <div className="ins-cover-art">
          <Image
            src={article.cover}
            alt=""
            fill
            sizes="(max-width: 760px) 90vw, (max-width: 1000px) 45vw, 400px"
          />
        </div>
        <span className="ins-category">{article.category}</span>
        <span className="ins-hover-arrow">
          <ArrowUpRight width={16} height={16} />
        </span>
      </div>
      <div className="ins-body">
        <h3>{article.title}</h3>
        <div className="ins-meta">
          {article.photo && (
            <Image
              src={article.photo}
              alt=""
              width={28}
              height={28}
              className="ins-avatar"
            />
          )}
          <span>{article.author}</span>
          <i aria-hidden="true" />
          <span>{article.readTime}</span>
        </div>
      </div>
    </Link>
  );
}
