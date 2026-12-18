import type { Chapter } from "@/src/content/beliefs";
import { FeaturedArticle } from "./FeaturedArticle";
import { ArticleList } from "./ArticleList";
export function ChapterSection({ chapter }: { chapter: Chapter }) {
  const { id, number, title, articles } = chapter;
  return (
    <section id={id} aria-labelledby={id + "-title"} tabIndex={-1}>
      <header>
        <p className="kicker">Chapter {number}</p>
        <h2 id={id + "-title"}>{title}</h2>
      </header>
      {articles.length === 1 ? (
        <FeaturedArticle article={articles[0]} />
      ) : (
        <ArticleList articles={articles} />
      )}
    </section>
  );
}
