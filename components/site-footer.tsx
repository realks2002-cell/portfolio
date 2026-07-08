import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteStats } from "@/lib/projects";

const LINKS = [
  { label: "위시켓 파트너 프로필", href: "https://www.wishket.com/partners/p/realks22/" },
  { label: "GitHub", href: "https://github.com/realks2002-cell" },
  { label: "realks2002@gmail.com", href: "mailto:realks2002@gmail.com" },
];

export function SiteFooter() {
  const s = siteStats();
  return (
    <footer id="contact" className="mt-6 border-t-2 border-ink bg-surface-2">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="border-b border-line pb-8 text-center">
          <Link href="/" className="headline text-4xl text-ink">Bizstart</Link>
          <p className="meta mt-2.5 text-muted">
            기획 · 디자인 · 개발 · 배포 — Full-stack Product Builder
          </p>
        </div>

        <div className="grid gap-8 border-b border-line py-9 md:grid-cols-3">
          <div>
            <p className="kicker border-b border-line pb-2 text-faint">Contact</p>
            <div className="mt-3.5 flex flex-col gap-2.5">
              {LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-fit items-center gap-1.5 font-sans text-[14px] text-ink transition-colors hover:text-accent"
                >
                  {l.label}
                  <ArrowUpRight className="h-3.5 w-3.5 text-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="kicker border-b border-line pb-2 text-faint">Sections</p>
            <div className="mt-3.5 flex flex-col gap-2.5 font-sans text-[14px]">
              <Link href="/#about" className="w-fit text-ink transition-colors hover:text-accent">About · 회사소개</Link>
              <Link href="/#services" className="w-fit text-ink transition-colors hover:text-accent">Services · 서비스</Link>
              <Link href="/#team" className="hidden w-fit text-ink transition-colors hover:text-accent md:block">Team · 조직</Link>
              <Link href="/#work" className="w-fit text-ink transition-colors hover:text-accent">Work · 작업</Link>
            </div>
          </div>

          <div>
            <p className="kicker border-b border-line pb-2 text-faint">Colophon</p>
            <p className="mt-3.5 text-pretty text-[14.5px] leading-relaxed text-muted">
              새 프로젝트나 협업 문의는 위 채널로 편하게 연락 주세요. 기획부터
              배포까지 한 흐름으로 함께 만듭니다.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="meta text-faint">
            © {s.yearTo} Bizstart · {s.projects} stories · {s.yearFrom}–{s.yearTo}
          </p>
          <p className="meta text-faint">Built with Next.js · Deployed on Vercel</p>
        </div>
      </div>
    </footer>
  );
}
