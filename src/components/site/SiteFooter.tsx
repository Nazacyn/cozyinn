export function SiteFooter() {
  return (
    <footer id="contact" className="bg-foreground text-background">
      <div id="book" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-12 border-b border-background/20 pb-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="font-display text-3xl font-medium">
              The Sunday House
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-background/70">
              Premium shortlet stays, thoughtfully chosen for time well spent.
            </p>
            <a
              href="mailto:hello@cozyinn.rentals"
              className="mt-6 inline-flex min-h-11 items-center bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Book your stay
            </a>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase text-background/60">Explore</h4>
            <ul className="space-y-2.5 text-sm text-background/90">
              <li><a href="#properties" className="transition-colors hover:text-primary">The collection</a></li>
              <li><a href="#features" className="transition-colors hover:text-primary">Amenities</a></li>
              <li><a href="#reviews" className="transition-colors hover:text-primary">Guest notes</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase text-background/60">Contact</h4>
            <ul className="space-y-2.5 text-sm text-background/90">
              <li>hello@cozyinn.rentals</li>
              <li>+1 (555) 010-7788</li>
              <li>Mon–Sun · 24/7</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-background/60 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} The Sunday House. All rights reserved.</span>
          <span>Made for time well spent.</span>
        </div>
      </div>

      {/*
        Chat widget mount point.
        TODO: Initialize chat widget here (e.g. Intercom, Crisp, custom).
        Keep this div present so the widget can attach without layout shifts.
      */}
      <div id="chat-widget-slot" aria-hidden="true" />
    </footer>
  );
}