
import { Link } from "react-router-dom";
import { news } from "../data/news";

export default function LatestNews() {
  const featuredNews = news.find((article) => article.featured);

  const headlines = news
    .filter((article) => !article.featured)
    .slice(0, 4);

  return (
    <>
      <div className="grid md:grid lg:grid-cols-[0.8fr_1fr]">

        {/* Featured News */}
        {featuredNews && (
          <Link
            to={`/news/${featuredNews.slug}`}
            className="relative overflow-hidden w-full h-auto lg:h rounded-2xl block"
          >
            {featuredNews.image && (
              <img
                src={featuredNews.image}
                alt={featuredNews.title}
                className="h-[500px] lg:h-full w-full object-cover"
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />

            <div className="absolute inset-0 flex flex-col justify-end lg:justify-center lg:pb-0 items-start px-8 md:px-12 pb-10 md:pb-14">
              <span className="bg-white/10 backdrop-blur-sm border border-white/20 text-white font-mono text-sm tracking-[0.2em] uppercase px-3 py-1.5 rounded-full mb-4">
                {featuredNews.category}
              </span>

              <p className="font-mono text-white/90 text-sm tracking-wide uppercase mb-2">
                {featuredNews.date}
              </p>

              <h2 className="text-white font-serif text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight max-w-2xl text-left mb-3">
                {featuredNews.title}
              </h2>

              <p className="font-sans text-white/70 text-base md:text-lg max-w-xl text-left">
                {featuredNews.summary}
              </p>
            </div>
          </Link>
        )}

        {/* Other Headlines */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-10 px-8 md:px-12 pt-16 pb-10 lg:py-0">

          {headlines.map((headline) => (
            <Link
              key={headline.slug}
              to={`/news/${headline.slug}`}
              className="group cursor-pointer border-t border-black/10 pt-6 transition-opacity hover:opacity-70"
            >
              <span className="inline-block bg-[#14263F] text-white font-mono text-xs tracking-[0.2em] uppercase px-3 py-1.5 rounded-full mb-4">
                {headline.category}
              </span>

              <p className="font-mono text-[#0B1524] text-xs tracking-wide uppercase mb-2">
                {headline.date}
              </p>

              <h2 className="text-[#0B1524] font-serif text-xl md:text-2xl font-semibold leading-snug mb-3 group-hover:underline decoration-1 underline-offset-4">
                {headline.title}
              </h2>

              <p className="font-sans text-[#14263F] text-sm md:text-base leading-relaxed line-clamp-3">
                {headline.summary}
              </p>
            </Link>
          ))}

        </div>
      </div>

      {/* View All News */}
      <div className="flex z-50 lg:mt-5">
        <Link
          to="/news"
          className="text-[#14263F] text-lg p-2 rounded-2xl transition-all duration-300 ease-out hover:text-[#14263F] hover:tracking-wide"
        >
          View all Edunova News <span aria-hidden="true">→</span>
        </Link>
      </div>
    </>
  );
}
