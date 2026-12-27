import { Link } from "react-router-dom";
import { FutureEvents } from "../data/futureEvents";

export default function Events() {
  return (
    <main className="bg-[#F6F6F2] min-h-screen">
      {/* Hero */}
      <section className="bg-[#0B1524] text-white px-8 md:px-16 py-20">
        <div className="max-w-5xl mx-auto">
          <p className="font-mono text-sm tracking-[0.2em] uppercase text-[#B8901F] mb-4">
            Campus Life
          </p>

          <h1 className="font-serif text-4xl md:text-6xl font-semibold leading-tight">
            Upcoming Events
          </h1>

          <p className="text-white/70 text-base md:text-lg mt-5 max-w-2xl leading-relaxed">
            Discover upcoming orientations, workshops, conferences, and
            activities happening at EduNova. Stay informed and be part of
            what's happening on campus.
          </p>
        </div>
      </section>

      {/* Events */}
      <section className="px-8 md:px-16 py-16">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <p className="font-mono text-sm uppercase tracking-widest text-[#B8901F]">
              Mark Your Calendar
            </p>

            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#0B1524] mt-2">
              All Events
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FutureEvents.map((futureEvent) => (
              <article
                key={futureEvent.slug}
                className="bg-white rounded-2xl p-6 md:p-8 border border-black/5 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="bg-[#0B1524] text-white rounded-xl w-16 h-16 flex flex-col items-center justify-center flex-shrink-0">
                    <span className="font-serif text-xl font-semibold leading-none">
                      {futureEvent.Date.split(" ")[1]}
                    </span>

                    <span className="font-mono text-[10px] uppercase tracking-widest mt-1 text-white/70">
                      {futureEvent.Date.split(" ")[0]}
                    </span>
                  </div>

                  <div>
                    <p className="font-mono text-sm text-black/60">
                      {futureEvent.time}
                    </p>
                    <p className="text-xs uppercase tracking-wider text-[#B8901F] mt-1">
                      EduNova Campus Event
                    </p>
                  </div>
                </div>

                <h3 className="font-serif text-xl md:text-2xl font-semibold text-[#14263F] mb-3">
                  {futureEvent.event}
                </h3>

                <p className="text-black/60 leading-relaxed mb-6">
                  {futureEvent.description}
                </p>

                <Link
                  to={`/events/${futureEvent.slug}`}
                  className="inline-flex items-center gap-2 text-[#14263F] font-medium border-b border-[#14263F]/30 pb-1 hover:gap-3 hover:border-[#14263F] transition-all"
                >
                  View Event Details <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}