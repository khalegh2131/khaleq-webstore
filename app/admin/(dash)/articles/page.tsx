import { getArticles } from "@/lib/store";
import { formatDate, num } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminArticlesPage() {
  const articles = await getArticles("fa", 100);

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>مقالات</h1>
          <p>{num(articles.length)} یادداشت فنی منتشرشده</p>
        </div>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>عنوان</th>
            <th>برچسب</th>
            <th>نویسنده</th>
            <th>زمان مطالعه</th>
            <th>تاریخ</th>
          </tr>
        </thead>
        <tbody>
          {articles.map((article) => (
            <tr key={article.id}>
              <td>{article.title}</td>
              <td className="mono">{article.tag}</td>
              <td>{article.author}</td>
              <td className="mono">{article.reading_minutes}</td>
              <td className="mono">{formatDate(article.published_at)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
