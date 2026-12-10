import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { ClientOnly } from "@tanstack/react-router";
import gif from "@/assets/gif.gif.asset.json";
import cover from "@/assets/jericho_cover_photo.png.asset.json";
import episodes from "@/assets/jericho_episode_list.png.asset.json";
import imdb from "@/assets/jericho_imdb.png.asset.json";
import imdbDetails from "@/assets/jericho_imdb_details_page.png.asset.json";
import search from "@/assets/jericho_prime_search_results.png.asset.json";
import primeDetails from "@/assets/jericho_prime_video_details_page.png.asset.json";
import primeTitle from "@/assets/jericho_prime_video_title_page.png.asset.json";
import webSearch from "@/assets/jericho_web_search.png.asset.json";
import primeLogo from "@/assets/prime_video_transparent.png.asset.json";

const AnomalyChart = lazy(() => import("@/components/case/AnomalyChart"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jericho: A Metadata Anomaly — Case Study" },
      { name: "description", content: "How a 2016 series surfaced on Prime Video dated 2026, and how to audit release metadata with SQL." },
      { property: "og:title", content: "Jericho: A Metadata Anomaly — Case Study" },
      { property: "og:description", content: "One episode dated 2026, seven dated 2016. A case study in streaming metadata integrity." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const GALLERY = [
  { id: "EX-01", tag: "Episodes · Anomaly", src: episodes.url, w: 1902, h: 836, title: "Episode 1 dated Jul 10, 2026", cap: "Episodes 2–8 run Jan 13 – Feb 24, 2016. Episode 1 alone jumps ten years ahead." },
  { id: "EX-02", tag: "Title page", src: primeTitle.url, w: 1915, h: 867, title: "“Top Western” · #3 in western TV shows", cap: "The series header reads 2026, matching Episode 1, not Episodes 2–8." },
  { id: "EX-03", tag: "Search", src: search.url, w: 1912, h: 846, title: "Search lists Jericho as a 2026 title", cap: "Shown next to the 2006 and 2005 Jerichos as if it were new." },
  { id: "EX-04", tag: "Details", src: primeDetails.url, w: 1875, h: 695, title: "Prime Video details panel", cap: "Producer ITV, studio Acorn TV, year 2026. 4.5/5 from 100 ratings." },
  { id: "EX-05", tag: "Source of truth", src: imdb.url, w: 1758, h: 693, title: "IMDb: TV Series · 2016", cap: "8 episodes, 6.9/10. The authoritative year is 2016." },
  { id: "EX-06", tag: "Source of truth", src: imdbDetails.url, w: 1142, h: 760, title: "IMDb: creator and cast", cap: "Created by Steve Thompson. Same cast as the Prime listing, so same entity." },
  { id: "EX-07", tag: "Outside check", src: webSearch.url, w: 765, h: 686, title: "Search: “no new 2026 Western titled Jericho”", cap: "Confirms a single 2016 season, cancelled by ITV in April 2016." },
];

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${shown ? "in" : ""} ${className}`}>{children}</div>;
}

const Label = ({ children }: { children: ReactNode }) => (
  <span className="font-pixel text-xs uppercase tracking-widest text-muted-foreground">{children}</span>
);
const Em = ({ children }: { children: ReactNode }) => <em className="font-serif font-normal italic">{children}</em>;

function SectionHead({ n, title }: { n: string; title: ReactNode }) {
  return (
    <div className="grid grid-cols-[3.5rem_minmax(0,1fr)] border-b border-border sm:grid-cols-[5rem_minmax(0,1fr)] md:grid-cols-[8rem_minmax(0,1fr)]">
      <div className="border-r border-border p-3 font-pixel text-xl sm:p-5 sm:text-2xl md:p-6 md:text-4xl">{n}</div>
      <h2 className="min-w-0 p-4 text-2xl font-semibold leading-tight tracking-tight sm:p-5 sm:text-3xl md:p-6 md:text-5xl">{title}</h2>
    </div>
  );
}

function Index() {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % GALLERY.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + GALLERY.length) % GALLERY.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const current = open === null ? undefined : GALLERY[open];

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <main className="mx-auto max-w-7xl border-x border-border">
        <section id="hero" className="border-b border-border">
          <SectionHead n="01" title={<>One wrong date made a 2016 series <Em>look new</Em></>} />
          <div className="grid md:grid-cols-2">
            <Reveal className="p-5 sm:p-8 md:p-10">
              <Label>Prime Video · Jericho (ITV, 2016)</Label>
              <h1 className="mt-4 text-[2rem] font-semibold leading-[1.02] tracking-tight sm:text-4xl md:text-6xl md:leading-[0.98]">
                Back to the future: how one wrong date made Jericho (2016) <Em>“new”</Em> on Prime.
              </h1>
              <p className="mt-5 max-w-prose text-base leading-relaxed text-muted-foreground sm:text-lg md:mt-6">
                A 2016 ITV western showed up on Prime Video labeled 2026: Episode 1 is dated Jul 10, 2026, while Episodes 2–8 still say 2016. There are no new episodes and no remaster, just one date, and the series sits at #3 in Western TV shows.
              </p>
              <a href="https://www.cbr.com/western-jericho-prime-video-success-september-2026/" target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-11 items-center border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-signal md:mt-8">
                CBR noticed the surge too ↗
              </a>
            </Reveal>
            <Reveal className="flex items-center justify-center">
              <img src={gif.url} alt="Animated clip from Jericho" className="h-auto w-full" fetchPriority="high" />
            </Reveal>
          </div>
          <dl className="grid grid-cols-2 border-t border-border md:grid-cols-4">
            {[
              ["1 of 8", "episodes dated 2026"],
              ["+10 year", "discrepancy"],
              ["#3", "in Western TV shows"],
              ["0", "new episodes observed"],
            ].map(([k, v], i) => (
              <Reveal key={v} className={`border-border p-4 sm:p-6 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b md:border-b-0" : ""} ${i === 1 ? "md:border-r" : ""}`}>
                <dt className="sr-only">{v}</dt>
                <dd className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">{k}</dd>
                <div className="mt-2"><Label>{v}</Label></div>
              </Reveal>
            ))}
          </dl>
        </section>

        <section id="anomaly" className="border-b border-border">
          <SectionHead n="02" title={<>Episode 1 says 2026; the other seven say <Em>2016</Em></>} />
          <div className="grid md:grid-cols-[1fr_2fr]">
            <Reveal className="border-b border-border p-5 sm:p-8 md:border-b-0 md:border-r md:p-10">
              <Label>Release year · episodes 1–8</Label>
              <h3 className="mt-4 text-2xl font-semibold">One episode sits <Em>10 years ahead</Em></h3>
              <p className="mt-4 text-base leading-relaxed sm:text-lg">
                Seven episodes carry their original 2016 air dates. Episode 1 alone reads <strong>Jul 10, 2026</strong>, a date ten years after the series premiered, and one that matches the year shown on the series card. We call this a <strong>metadata anomaly</strong>.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Related risk: <strong className="text-foreground">metadata spoofing</strong>, faking release dates, tags and catalog labels so old content is distributed as new. The cause here is unknown, and there is no evidence of deliberate manipulation.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm">
                <span className="flex items-center gap-2"><span className="inline-block h-3 w-3 shrink-0 border border-border bg-signal" /> Episode dated 2026</span>
                <span className="flex items-center gap-2"><span className="inline-block h-3 w-3 shrink-0 border border-border bg-background" /> Episode dated 2016</span>
              </div>
            </Reveal>
            <Reveal className="min-w-0 p-2 sm:p-4 md:p-8">
              <ClientOnly fallback={<div className="h-80" />}>
                <Suspense fallback={<div className="h-80" />}>
                  <AnomalyChart />
                </Suspense>
              </ClientOnly>
            </Reveal>
          </div>
        </section>

        <section id="evidence" className="border-b border-border">
          <SectionHead n="03" title={<>Screenshots trace the mismatch across <Em>Prime Video and IMDb</Em></>} />
          <div className="grid border-b border-border md:grid-cols-[1fr_2fr]">
            <Reveal className="border-b border-border p-5 sm:p-8 md:border-b-0 md:border-r">
              <img src={cover.url} alt="Jericho cover featuring Clarke Peters, Jessica Raine and Hans Matheson" width={552} height={497} loading="lazy" className="h-auto w-full border border-border" />
            </Reveal>
            <Reveal className="p-5 sm:p-8 md:p-10">
              <Label>The series behind the listing</Label>
              <h3 className="mt-4 text-2xl font-semibold">One 2016 season, <Em>cancelled after eight episodes</Em></h3>
              <p className="mt-4 text-base leading-relaxed sm:text-xl">
                Jericho (2016) is an eight-episode British period drama styled like a “Western” in the 1870s Yorkshire Dales. After her husband dies and leaves her bankrupt, widow Annie Quaintain (Jessica Raine) moves with her two teenage children to Jericho, a lawless shantytown housing the laborers building a massive railway viaduct. To survive, she opens a boarding house and becomes entangled in a deadly secret with a mysterious worker named Johnny Jackson (Hans Matheson) and a shrewd railway agent named Ralph Coates (Clarke Peters). <Em>ITV canceled the series after one season.</Em>
              </p>
            </Reveal>
          </div>
          <div className="border-b border-border p-5 sm:p-6">
            <Label>Visual audit · EX-01 to EX-07</Label>
            <h3 className="mt-2 text-2xl font-semibold">Where the records disagree</h3>
            <p className="mt-2 text-sm text-muted-foreground">Open any screenshot to inspect the original at full size.</p>
          </div>
          <div className="grid gap-px bg-foreground md:grid-cols-2">
            {GALLERY.map((g, i) => (
              <Reveal key={g.id} className="bg-background">
                <button type="button" onClick={() => setOpen(i)} className="group block w-full p-3 text-left sm:p-4 md:p-6" aria-label={`Open ${g.id} full size`}>
                  <img src={g.src} alt={g.title} width={g.w} height={g.h} loading="lazy" className="h-auto w-full border border-border object-contain transition-opacity group-hover:opacity-90" />
                  <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                    <span className="h-fit bg-foreground px-2 py-0.5 font-pixel text-xs text-signal">{g.id}</span>
                    <div className="min-w-0">
                      <Label>{g.tag}</Label>
                      <p className="mt-1 font-semibold">{g.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{g.cap}</p>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="integrity" className="border-b border-border">
          <SectionHead n="04" title={<>Why <Em>catalog integrity</Em> matters</>} />
          <div className="grid md:grid-cols-[1fr_2fr]">
            <Reveal className="flex items-center justify-center p-6 sm:p-10">
              <img src={primeLogo.url} alt="Prime Video logo" width={576} height={250} loading="lazy" className="h-auto w-full max-w-sm" />
            </Reveal>
            <Reveal className="border-t border-border p-5 sm:p-8 md:border-l md:border-t-0 md:p-10">
              <div>
                <Label>Viewer experience</Label>
                <h3 className="mt-3 text-2xl font-semibold">Catalog defects can <Em>disrupt viewing</Em></h3>
                <p className="mt-4 text-base leading-relaxed sm:text-lg">
                  According to leaked 2023 documents detailed by Ars Technica and Quartz, 60% of Amazon Prime Video's content complaints stemmed from catalog defects, including nearly 10,000 records of missing episodes, wrong age ratings and scrambled episode orders. Linked to a 20% higher viewer drop-off rate, these issues resulted from human error, mismatched backend data and poor localization rather than deliberate manipulation. Despite disputes over whether these outdated metrics drove drop-offs, Amazon responded by deploying automated defect-detection tools and expanding language reviews.
                </p>
              </div>
              <div className="mt-8 border-t border-border pt-8">
                <Label>Business impact</Label>
                <h3 className="mt-3 text-2xl font-semibold">Accurate records protect <Em>trust and decisions</Em></h3>
                <p className="mt-4 text-base leading-relaxed sm:text-lg">
                  Data integrity is essential because accurate, consistent records underpin sound business decisions, reliable AI models, customer trust and regulatory compliance. Despite understanding its value, companies frequently compromise integrity, either by neglecting data hygiene to accelerate product launches and cut engineering costs, or by intentionally distorting metrics to inflate valuations, hit short-term targets and avoid bad press. While these shortcuts offer immediate gains, they create long-term operational risks that eventually surface through broken systems, regulatory penalties and reputational damage.
                </p>
              </div>
              <p className="mt-8 border-l-2 border-signal pl-4 text-sm leading-relaxed text-muted-foreground">Jericho's 2026 date has no known cause and no evidence of deliberate manipulation, and this case study does not claim the date caused its ranking.</p>
            </Reveal>
          </div>
        </section>

        <section id="audit">
          <SectionHead n="05" title={<>A read-only SQL query finds the <Em>mismatched year</Em></>} />
          <div className="grid border-b border-border md:grid-cols-3">
            {[
              ["Spot it", "Logged the date, runtime and rating of all 8 episodes. Only Episode 1 said 2026."],
              ["Match it", "Compared Prime to IMDb and Google on title, network, cast and episode count. Same show, one season, 2016."],
              ["Measure it", "1 of 8 episodes (12.5%) is off by 10 years. A re-release would change all of them, not one."],
            ].map(([t, d], i) => (
              <Reveal key={t} className={`border-border p-5 sm:p-6 md:p-8 ${i < 2 ? "border-b md:border-b-0 md:border-r" : ""}`}>
                <Label>Step 0{i + 1}</Label>
                <h3 className="mt-3 text-2xl font-semibold">{t}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="p-4 sm:p-6 md:p-10">
            <div className="flex items-center justify-between gap-3 border border-b-0 border-border px-3 py-2 sm:px-4">
              <Label>query.sql · read-only</Label>
              <span className="shrink-0 bg-foreground px-2 py-0.5 font-pixel text-xs text-signal">SELECT</span>
            </div>
            <pre className="overflow-x-auto border border-border bg-foreground p-3 text-[11px] leading-6 text-background sm:p-5 sm:text-sm sm:leading-relaxed"><code>{`SELECT season, episode, release_date, source_year
FROM episodes
WHERE show_title = 'Jericho'
  AND EXTRACT(YEAR FROM release_date) <> source_year;`}</code></pre>
            <div className="mt-6"><Label>Result · 1 row</Label></div>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full min-w-[480px] border-collapse border border-border text-left text-sm">
                <thead>
                  <tr>{["season", "episode", "release_date", "source_year"].map((h) => <th key={h} className="border border-border px-4 py-2 font-pixel font-normal">{h}</th>)}</tr>
                </thead>
                <tbody>
                  <tr className="bg-signal text-signal-foreground">
                    {["1", "1", "2026-07-10", "2016"].map((c, i) => <td key={i} className="border border-border px-4 py-2 font-mono">{c}</td>)}
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>
        </section>
      </main>
      <footer className="mx-auto max-w-7xl border-x border-t border-border p-5 sm:p-6"><Label>Case study · metadata anomaly · Jericho on Prime Video</Label></footer>

      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.id} className="fixed inset-0 z-50 flex flex-col bg-foreground/95 p-3 sm:p-4 md:p-8" onClick={() => setOpen(null)}>
          <div className="flex items-center justify-between gap-4 text-background">
            <span className="font-pixel text-signal">{current.id}</span>
            <button type="button" className="min-h-11 border border-background px-4 py-2 text-sm" onClick={() => setOpen(null)}>Close ✕</button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center py-3 sm:py-4">
            <img src={current.src} alt={current.title} className="max-h-full max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
          </div>
          <div className="grid grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center gap-2 text-background sm:gap-4" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="h-11 w-11 border border-background" onClick={() => setOpen(((open ?? 0) - 1 + GALLERY.length) % GALLERY.length)} aria-label="Previous">←</button>
            <p className="max-h-20 min-w-0 overflow-y-auto text-center text-xs leading-relaxed sm:text-sm"><strong>{current.title}</strong> · {current.cap}</p>
            <button type="button" className="h-11 w-11 border border-background" onClick={() => setOpen(((open ?? 0) + 1) % GALLERY.length)} aria-label="Next">→</button>
          </div>
        </div>
      )}
    </div>
  );
}
