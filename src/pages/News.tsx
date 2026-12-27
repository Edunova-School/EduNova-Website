
import { Link } from "react-router-dom";
import { news } from "../data/news";

export default function News() {
  return (
    <main className="bg-[#F6F6F2] min-h-screen py-16 px-5 md:px-12">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <p className="text-[#B8901F] uppercase tracking-[0.2em] text-sm font-semibold">
            EduNova Updates
          </p>

          <h1 className="text-[#14263F] text-4xl md:text-5xl font-bold font-serif mt-3">
            Latest News
          </h1>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Discover the latest stories, announcements, achievements and
            developments happening across EduNova.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((article) => (
            <Link
              key={article.slug}
              to={`/news/${article.slug}`}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group"
            >
              {article.image && (
                <div className="h-56 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              <div className="p-6">
                <div className="flex justify-between items-center gap-3 mb-4">
                  <span className="text-[#B8901F] text-xs font-bold uppercase tracking-wider">
                    {article.category}
                  </span>

                  <span className="text-gray-400 text-xs">
                    {article.date}
                  </span>
                </div>

                <h2 className="text-[#14263F] text-xl font-bold font-serif mb-3 group-hover:text-[#B8901F] transition-colors">
                  {article.title}
                </h2>

                <p className="text-gray-600 text-sm leading-6 line-clamp-3">
                  {article.summary}
                </p>

                <span className="inline-block mt-5 text-[#14263F] font-semibold text-sm">
                  Read More →
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </main>
  );
}
