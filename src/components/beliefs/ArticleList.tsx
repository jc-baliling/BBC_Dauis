import type { Article } from "@/src/content/beliefs";
export function ArticleList({ articles }: { articles: Article[] }) {
  return (
    <ol className="card" start={Number(articles[0].number)}>
      {articles.map(({ number, title, text }) => (
        <li key={number}>
          <span aria-hidden="true">{number}</span>
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
