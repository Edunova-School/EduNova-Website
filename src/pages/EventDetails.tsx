import { Link, useParams } from "react-router-dom";
import { FutureEvents } from "../data/futureEvents";

export default function EventDetails() {
  const { slug } = useParams<{ slug: string }>();

  const event = FutureEvents.find(
    (futureEvent) => futureEvent.slug === slug
  );

  if (!event) {
    return (
      <main className="min-h-screen bg-[#F6F6F2] flex flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#0B1524]">
          Event Not Found
        </h1>

        <p className="text-black/60 mt-3">
          The event you're looking for doesn't exist or may have been removed.
        </p>

        <Link
          to="/events"
          className="mt-6 text-[#14263F] border-b border-[#14263F] pb-1"
        >
          Back to All Events →
        </Link>
      </main>
    );
  }

  return (
    <main className="bg-[#F6F6F2] min-h-screen">
      {/* Hero */}
      <section className="bg-[#0B1524] text-white px-8 md:px-16 py-20">
        <div className="max-w-5xl mx-auto">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-10"
          >
            <span aria-hidden="true">←</span> All Events
          </Link>

          <p className="font-mono text-sm tracking-[0.2em] uppercase text-[#B8901F] mb-4">
            EduNova Campus Event
          </p>

          <h1 className="font-serif text-4xl md:text-6xl font-semibold leading-tight max-w-4xl">
            {event.event}
          </h1>

          <p className="text-white/60 mt-6 text-lg">
            {event.Date} · {event.time}
          </p>
        </div>
      </section>

      {/* Event Information */}
      <section className="px-8 md:px-16 py-16">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <p className="font-mono text-sm uppercase tracking-widest text-[#B8901F] mb-3">
              About This Event
            </p>

            <h2 className="font-serif text-3xl font-semibold text-[#0B1524] mb-6">
              Event Overview
            </h2>

            <p className="text-black/70 text-lg leading-relaxed">
              {event.description}
            </p>

            <p className="text-black/60 leading-relaxed mt-6">
              Join the EduNova community for this event. It is an opportunity
              to learn, connect with others, and take part in activities that
              support academic and personal development.
            </p>
          </div>

          <aside className="bg-white rounded-2xl p-7 h-fit border border-black/5">
            <h3 className="font-serif text-xl font-semibold text-[#14263F] mb-6">
              Event Information
            </h3>

            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-black/40">
                  Date
                </p>
                <p className="text-[#14263F] font-medium mt-1">
                  {event.Date}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-black/40">
                  Time
                </p>
                <p className="text-[#14263F] font-medium mt-1">
                  {event.time}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-black/40">
                  Organizer
                </p>
                <p className="text-[#14263F] font-medium mt-1">
                  EduNova University
                </p>
              </div>
            </div>

            <Link
              to="/events"
              className="mt-8 flex items-center justify-center w-full bg-[#0B1524] text-white py-3 rounded-lg hover:bg-[#14263F] transition-colors"
            >
              Explore Other Events
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}