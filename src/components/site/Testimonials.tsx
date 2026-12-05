import { Star, BadgeCheck, Zap, ShieldCheck } from "lucide-react";

const reviews = [
  {
    quote: "Felt like a private suite at a five-star hotel — without the hotel.",
    name: "Amara O.",
    place: "Lagos, NG",
  },
  {
    quote: "Spotless, stylish, and the concierge sorted everything before we asked.",
    name: "Daniel R.",
    place: "London, UK",
  },
  {
    quote: "Best shortlet stay we've ever booked. We're already planning the next trip.",
    name: "Priya & Sam",
    place: "Toronto, CA",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-primary">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="reviews" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 border-b border-border pb-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <span className="text-xs font-semibold uppercase text-primary">Guest notes</span>
            <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">
              4.9 <Star className="inline h-7 w-7 fill-primary text-primary" aria-label="stars" />
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">From more than 320 stays</p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><BadgeCheck className="h-4 w-4 text-primary" /> Verified Host</span>
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-primary" /> Superhost</span>
              <span className="inline-flex items-center gap-1.5"><Zap className="h-4 w-4 text-primary" /> Instant Book</span>
            </div>
          </div>
          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name} className="flex flex-col border-t border-border pt-4">
                <Stars />
                <blockquote className="mt-4 font-display text-lg leading-snug">“{r.quote}”</blockquote>
                <figcaption className="mt-5 text-sm">
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-muted-foreground">{r.place}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}