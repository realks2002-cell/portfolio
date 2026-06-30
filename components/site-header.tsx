import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, splitTitle, siteStats } from "@/lib/projects";

export function SiteHeader() {
  const s = siteStats();
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const titles = projects.map((p) => splitTitle(p.title).main);

  return (
    <header className="border-b-2 border-ink bg-bg">
      {/* utility row */}
      <div className="border-b border-line">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-5">
          <span className="meta text-muted">{today}</span>
          <span className="meta hidden text-faint sm:block">PORTFOLIO EDITION</span>
          <a
            href="https://www.wishket.com/partners/p/realks22/"
            target="_blank"
            rel="noopener noreferrer"
            className="meta inline-flex items-center gap-1 font-semibold text-ink transition-colors hover:text-accent"
          >
            위시켓 프로필 <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* masthead */}
      <div className="mx-auto max-w-6xl px-5 py-6">
        <div className="flex items-center justify-between gap-4">
          <span className="meta hidden w-28 text-faint md:block">EST. {s.yearFrom}</span>
          <Link
            href="/"
            className="headline flex-1 text-center text-5xl tracking-tight text-ink md:text-6xl"
          >
            Bizstart
          </Link>
          <span className="meta hidden w-28 text-right text-faint md:block">
            {s.projects} STORIES
          </span>
        </div>
      </div>

      {/* section nav */}
      <nav className="border-y border-ink">
        <div className="mx-auto flex h-11 max-w-6xl items-center justify-center gap-7 px-5 font-sans text-[14px] font-medium">
          <Link href="/#work" className="transition-colors hover:text-accent">Work</Link>
          <Link href="/#about" className="transition-colors hover:text-accent">About</Link>
          <a href="https://github.com/realks2002-cell" target="_blank" rel="noopener noreferrer" className="hidden transition-colors hover:text-accent sm:block">GitHub</a>
          <Link href="/#contact" className="transition-colors hover:text-accent">Contact</Link>
        </div>
      </nav>

      {/* live ticker */}
      <div className="overflow-hidden border-b border-line bg-surface-2">
        <div className="mx-auto flex h-9 max-w-6xl items-center gap-3 px-5">
          <span className="kicker flex shrink-0 items-center gap-1.5 text-accent">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Available
          </span>
          <div className="relative flex-1 overflow-hidden">
            <div className="ticker-track meta text-ink">
              {[...titles, ...titles].map((t, i) => (
                <span key={i} className="mx-3 inline-flex items-center gap-3">
                  {t}
                  <span className="text-accent">◆</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
