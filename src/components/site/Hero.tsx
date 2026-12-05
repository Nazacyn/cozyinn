import heroImg from "@/assets/hero-interior.jpg";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[82svh] items-end overflow-hidden">
      <img
        src={heroImg}
        alt="A considered living room with warm light and a city view"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-foreground/65" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-28 sm:px-6 sm:pb-20 lg:pb-24">
        <div className="max-w-4xl">
          <p className="mb-5 text-xs font-semibold uppercase text-background/80 sm:text-sm">
            The Sunday House <span className="px-2 text-primary" aria-hidden="true">/</span> Premium shortlet stays
          </p>
          <h1 className="font-display text-5xl font-medium leading-[0.98] text-background sm:text-7xl lg:text-8xl">
            Your Premium Home
            <br className="hidden sm:block" />
            <em className="not-italic text-primary">Away From Home</em>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-background/85 sm:text-lg">
            Curated apartments designed for effortless comfort. Stay a night, a week, or a season.
          </p>
          <a
            href="#properties"
            className="mt-8 inline-flex min-h-12 items-center gap-3 bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:mt-10 sm:px-8"
          >
            Explore the collection
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <a
        href="#book"
        className="fixed inset-x-4 bottom-4 z-30 min-h-12 items-center justify-center bg-primary px-5 py-3 text-center font-semibold text-primary-foreground shadow-lg md:hidden"
      >
        Book your stay
      </a>
    </section>
  );
}