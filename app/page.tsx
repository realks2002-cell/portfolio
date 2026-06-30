import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  projects, siteStats, splitTitle, cover, dek, projectTech, resultLabel,
} from "@/lib/projects";
import { WorkGallery } from "@/components/work-gallery";

const CAPS = [
  { n: "01", t: "기획 · PM", d: "요구사항 정의, 범위 산정, 화면·플로우 설계까지 직접 잡습니다." },
  { n: "02", t: "디자인 · UX", d: "디자인 시스템과 반응형 UI, 군더더기 없는 사용성을 만듭니다." },
  { n: "03", t: "풀스택 개발", d: "Next.js·React Native·Node, DB·API·외부 연동을 전부 구현합니다." },
  { n: "04", t: "배포 · 운영", d: "Vercel·AWS 배포부터 모니터링과 유지보수까지 책임집니다." },
];

export default function Home() {
  const s = siteStats();
  const TOP_ID = "298130"; // 대표작: 건설회사 현장 통합 관리 플랫폼
  const top = projects.find((p) => p.id === TOP_ID) ?? projects[0];
  const side = projects.filter((p) => p.id !== top.id).slice(0, 5);
  const { main: topMain } = splitTitle(top.title);
  const topTech = projectTech(top).slice(0, 4);

  const freq: Record<string, number> = {};
  projects.forEach((p) => projectTech(p).forEach((t) => (freq[t] = (freq[t] || 0) + 1)));
  const stack = Object.entries(freq).sort((a, b) => b[1] - a[1]).map(([t]) => t).slice(0, 22);

  return (
    <div className="mx-auto max-w-6xl px-5">
      {/* ── lead headline ── */}
      <section className="border-b border-line py-9 text-center">
        <p className="kicker text-accent">Full-stack · Web · Mobile · AI</p>
        <h1 className="headline mx-auto mt-3 max-w-4xl text-balance text-4xl leading-[1.06] md:text-[3.3rem]">
          고객의 아이디어를 현실로,
          <br className="hidden md:block" /> 기획부터 배포까지 한 번에.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-[16.5px] leading-relaxed text-muted">
          웹 · 모바일 · AI · 자동화 — 고객의 간단한 아이디어 하나로
          프로젝트를 직접 기획하고, 디자인하고, 개발합니다.
        </p>
      </section>

      {/* ── front page: top story + sidebar ── */}
      <section className="grid gap-8 border-b-2 border-ink py-10 lg:grid-cols-3">
        {/* top story */}
        <article className="lg:col-span-2 lg:border-r lg:border-line lg:pr-8">
          <Link href={`/work/${top.id}`} className="group block">
            {cover(top) && (
              <div className="overflow-hidden bg-surface-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cover(top)!}
                  alt={topMain}
                  className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            )}
            <p className="kicker mt-4 text-accent">대표작 · {top.fields[0]}</p>
            <h2 className="headline mt-2 text-3xl leading-tight decoration-1 underline-offset-2 group-hover:underline md:text-[2.5rem]">
              {topMain}
            </h2>
          </Link>
          <p className="mt-3 text-pretty text-[16.5px] leading-relaxed text-ink">
            {dek(top)}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line pt-3">
            <span className="meta text-faint">{top.role}</span>
            <span className="meta text-faint">{top.period}</span>
            <span className="meta text-faint">{topTech.join(" · ")}</span>
            {top.resultUrl && (
              <a
                href={top.resultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/r ml-auto inline-flex items-center gap-1 font-sans text-[13px] font-semibold text-accent hover:text-accent-hover"
              >
                결과물 {resultLabel(top.resultUrl)} 보기
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/r:translate-x-0.5 group-hover/r:-translate-y-0.5" />
              </a>
            )}
          </div>
        </article>

        {/* sidebar */}
        <aside className="space-y-7">
          <div>
            <p className="kicker border-b-2 border-ink pb-1.5">More Stories</p>
            <div className="divide-y divide-line">
              {side.map((p) => {
                const { main } = splitTitle(p.title);
                return (
                  <Link key={p.id} href={`/work/${p.id}`} className="group flex gap-3 py-4">
                    {cover(p) && (
                      <div className="h-16 w-20 shrink-0 overflow-hidden bg-surface-2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={cover(p)!} alt={main} className="h-full w-full object-cover object-top" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="kicker text-accent">{p.fields[0]}</p>
                      <h3 className="headline mt-1 text-[15px] leading-snug text-ink group-hover:underline">{main}</h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </aside>
      </section>

      {/* ── selected work ── */}
      <section id="work" className="scroll-mt-4 py-12">
        <div className="mb-7 flex items-baseline justify-between border-b-2 border-ink pb-2">
          <h2 className="headline text-2xl">Selected Work</h2>
          <span className="meta text-faint">전체 {s.projects}편 · 클릭해 자세히</span>
        </div>
        <WorkGallery />
      </section>

      {/* ── about · editorial ── */}
      <section id="about" className="scroll-mt-4 border-t-2 border-ink py-14">
        <p className="kicker text-center text-accent">Editorial</p>
        <blockquote className="headline mx-auto mt-4 max-w-3xl text-balance text-center text-2xl leading-snug md:text-[2rem]">
          “기획·디자인·개발·배포를 한 팀이 끝까지 책임지면, 결정이 빠르고 결과가 단단해집니다.”
        </blockquote>
        <p className="meta mt-5 text-center text-faint">— Bizstart, Full-stack Product Builder</p>

        <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-4">
          {CAPS.map((c) => (
            <div key={c.n} className="bg-bg p-6">
              <div className="headline text-2xl text-accent">{c.n}</div>
              <h3 className="mt-2 font-sans text-[15px] font-bold text-ink">{c.t}</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{c.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <p className="kicker border-b border-ink pb-1.5 text-faint">Tech Stack</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-sans text-[14px] text-muted">
            {stack.map((t) => (
              <span key={t} className="transition-colors hover:text-accent">{t}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
