import Footer from "../components/Footer";
import Header from "../components/Header";
import NewsCard from "../components/NewsCard";
import Pagination from "../components/Pagination";
import Link from "next/link";

const PAGE_SIZE = 20;

// Helper to compute custom quality score
function computeQualityScore(article) {
  const points = article.points || 0;
  const comments = article.num_comments || 0;

  // Calculate hours since creation
  const createdAt = new Date(article.created_at_i * 1000);
  const hoursOld = (Date.now() - createdAt.getTime()) / (1000 * 60 * 60);

  // Time decay factor
  const recencyFactor = Math.max(0, 100 - hoursOld * 0.5);

  // Weighted score
  const score = points * 2 + comments * 1.5 + recencyFactor;
  return score;
}

// export async function generateStaticParams() {
//   return Array.from({ length: 5 }, (_, i) => ({ page: String(i + 1) }));
// }

export default async function NewsPage({ params }) {
  const pageNum = parseInt(params.page) || 1;

  try {
    const res = await fetch(
      `https://hn.algolia.com/api/v1/search?query=technology&page=${pageNum - 1}&hitsPerPage=${PAGE_SIZE}`,
      { next: { revalidate: 60 } }
    );
    const data = await res.json();
    let articles = data.hits || [];

    if (!articles.length) throw new Error("No results found");

    // Compute and sort by custom score
    articles = articles.map((a) => ({
      ...a,
      qualityScore: computeQualityScore(a),
    }));

    articles.sort((a, b) => b.qualityScore - a.qualityScore);

    const totalPages = Math.min(data.nbPages || 1, 50);

    return (
      <>
        <Header />

        <main className="container my-5">
          <h1 className="mb-4 text-center">Tech News</h1>

          <div className="row">
            {articles.map((article) => (
              <div className="col-md-6 col-lg-4" key={article.objectID}>
                <NewsCard article={article} />
              </div>
            ))}
          </div>

          <Pagination currentPage={pageNum} totalPages={totalPages} />
        </main>

        <Footer />
      </>
    );
  } catch (error) {
    return (
      <>
        <Header />
        <main className="container my-5 text-center">
          <h2 className="text-danger">⚠️ Something went wrong</h2>
          <p>{error.message}</p>
          <Link href="/1" className="btn btn-primary mt-3">
            Go back to Home
          </Link>
        </main>
        <Footer />
      </>
    );
  }
}
