import type { Article } from "@/src/content/beliefs";
export function FeaturedArticle({ article }: { article: Article }) {
  return (
    <article className="card featured">
      <h3 className="kicker">
        Article {article.number} · {article.title}
      </h3>
      <p>{article.text}</p>
    </article>
  );
}
