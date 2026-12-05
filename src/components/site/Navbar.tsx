export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="font-display text-xl font-medium sm:text-2xl" aria-label="The Sunday House home">
          The Sunday House
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          <a href="#properties" className="transition-colors hover:text-foreground">The collection</a>
          <a href="#features" className="transition-colors hover:text-foreground">Amenities</a>
          <a href="#reviews" className="transition-colors hover:text-foreground">Guest notes</a>
        </nav>
        <a
          href="#book"
          className="inline-flex min-h-11 items-center border border-foreground px-4 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-background sm:px-5"
        >
          Reserve a stay
        </a>
      </div>
    </header>
  );
}