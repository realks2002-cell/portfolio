import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteStats } from "@/lib/projects";

export function SiteHeader() {
  const s = siteStats();
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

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
            className="headline flex-1 text-center text-[46px] tracking-tight text-ink md:text-[58px]"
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
        <div className="mx-auto flex h-11 max-w-6xl items-center justify-center gap-6 px-5 font-sans text-[14px] font-medium sm:gap-7">
          <Link href="/#about" className="transition-colors hover:text-accent">About</Link>
          <Link href="/#services" className="transition-colors hover:text-accent">Services</Link>
          <Link href="/#team" className="hidden transition-colors hover:text-accent md:block">Team</Link>
          <Link href="/#work" className="transition-colors hover:text-accent">Work</Link>
          <Link href="/#contact" className="transition-colors hover:text-accent">Contact</Link>
        </div>
      </nav>
    </header>
  );
}
