
import { Link, useParams } from "react-router-dom";
import { news } from "../data/news";
import type { NewsArticle } from "../data/news";

export default function NewsDetails() {
  const { slug } = useParams<{ slug: string }>();

  const article: NewsArticle | undefined = news.find(
    (item) => item.slug === slug
  );

  if (!article) {
    return (
      <main className="min-h-screen bg-[#F6F6F2] flex flex-col items-center justify-center px-6">
        <h1 className="font-serif text-4xl text-[#14263F] font-bold">
          Article Not Found
        </h1>
        <p className="text-gray-600 mt-4">
          The news article you are looking for does not exist.
        </p>
        <Link to="/news" className="mt-6 text-[#B8901F] font-semibold">
          ← Back to News
        </Link>
      </main>
    );
  }

  return (
    <main className="bg-[#F6F6F2] min-h-screen">
      <article className="max-w-5xl mx-auto px-5 md:px-10 py-14">

        <Link
          to="/news"
          className="text-[#B8901F] font-semibold text-sm hover:underline"
        >
          ← Back to All News
        </Link>

        <div className="mt-10">
          <span className="bg-[#14263F] text-white px-4 py-2 rounded-full text-xs uppercase tracking-widest">
            {article.category}
          </span>

          <p className="text-gray-500 font-mono text-sm mt-6">
            {article.date}
          </p>

          <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#14263F] leading-tight mt-4">
            {article.title}
          </h1>

          <p className="text-lg md:text-xl text-gray-600 leading-relaxed mt-6">
            {article.summary}
          </p>
        </div>

        {article.image && (
          <img
            src={article.image}
            alt={article.title}
            className="w-full max-h-[520px] object-cover rounded-2xl mt-10"
          />
        )}

        <div className="max-w-4xl mx-auto mt-12 space-y-10">
          {article.content.map((section, index) => (
            <section key={index}>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#14263F] mb-4">
                {section.heading}
              </h2>

              <p className="text-[#34445A] text-base md:text-lg leading-8">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <div className="border-t border-gray-300 mt-16 pt-8">
          <Link
            to="/news"
            className="text-[#B8901F] font-semibold hover:underline"
          >
            ← Explore More EduNova News
          </Link>
        </div>

      </article>
    </main>
  );
}
