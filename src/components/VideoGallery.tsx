"use client";
import { useEffect, useRef, useState } from "react";
import { Loader2, Play, RotateCcw, X } from "lucide-react";

export type VideoItem = {
  title: string; kind: string; desc: string; src: string; poster?: string; vertical?: boolean;
};

export default function VideoGallery({ videos }: { videos: VideoItem[] }) {
  const [active, setActive] = useState<VideoItem | null>(null);
  const [phase, setPhase] = useState<"loading" | "open">("loading");
  const [failed, setFailed] = useState<VideoItem | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [showSpinner, setShowSpinner] = useState(false);
  const [prefetch, setPrefetch] = useState(false);
  const tokenRef = useRef(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // Prefetch metadata (moov + first frames) once the section is near view,
  // so a tap starts from cache instead of a cold connection.
  useEffect(() => {
    const el = gridRef.current;
    if (!el || prefetch) return;
    const io = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) { setPrefetch(true); io.disconnect(); } },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [prefetch]);

  const close = () => {
    tokenRef.current++;
    videoRef.current?.pause();
    setActive(null);
    setShowSpinner(false);
    window.dispatchEvent(new Event("vp:lightbox-close"));
  };

  const tap = (v: VideoItem) => {
    tokenRef.current++;
    setFailed(null);
    setPhase("loading");
    setShowSpinner(false);
    setActive(v);
    setAttempt((a) => a + 1);
    const token = tokenRef.current;
    // Buffering wheel only if loading actually takes a moment.
    window.setTimeout(() => {
      if (tokenRef.current === token) setShowSpinner(true);
    }, 250);
  };

  useEffect(() => {
    if (!active || phase !== "open") return;
    window.dispatchEvent(new Event("vp:lightbox-open"));
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, phase]);

  return (
    <>
      <div ref={gridRef} className="mb-14 grid items-start gap-6 sm:grid-cols-2">
        {videos.map((v) => {
          const isLoading = active?.src === v.src && phase === "loading" && showSpinner;
          const isFailed = failed?.src === v.src;
          return (
          <article key={v.title} className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60">
            <button type="button" onClick={() => tap(v)} aria-label={`Play ${v.title}`}
              className="group relative block aspect-video w-full overflow-hidden bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={v.poster} alt={v.title} loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
              <span className="absolute inset-0 flex items-center justify-center">
                {isLoading ? (
                  <span className="flex flex-col items-center gap-2 text-white">
                    <Loader2 className="h-12 w-12 animate-spin" />
                    <span className="rounded-full bg-black/60 px-3 py-1 text-xs font-semibold">Loading video…</span>
                  </span>
                ) : isFailed ? (
                  <span className="flex flex-col items-center gap-2 text-white">
                    <RotateCcw className="h-10 w-10" />
                    <span className="rounded-full bg-black/60 px-3 py-1 text-xs font-semibold">Tap to retry</span>
                  </span>
                ) : (
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/55 ring-2 ring-white/70 backdrop-blur-sm transition group-hover:bg-purple-600/80">
                    <Play className="ml-0.5 h-6 w-6 fill-white text-white" />
                  </span>
                )}
              </span>
            </button>
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-purple-300">{v.kind}</p>
              <h4 className="mt-1.5 text-xl font-extrabold text-white">{v.title}</h4>
              <p className="mt-1.5 text-zinc-400">{v.desc}</p>
            </div>
          </article>
          );
        })}
      </div>

      {/* Metadata prefetch, only after the section scrolls near view */}
      {prefetch && videos.filter((v) => v.src !== active?.src).map((v) => (
        <video key={`meta-${v.src}`} src={v.src} preload="metadata" muted playsInline
          className="hidden" aria-hidden="true" tabIndex={-1} />
      ))}

      {/* Single video element: starts loading on tap (hidden, spinner in card),
          opens in place on loadeddata — one download, no restart. */}
      {active && (
        <div role="dialog" aria-modal="true" aria-label={active.title}
          className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm transition-opacity duration-200 ${phase === "open" ? "opacity-100" : "pointer-events-none opacity-0"}`}
          onClick={close} aria-hidden={phase !== "open"}>
          <button type="button" onClick={close} aria-label="Close video"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/30 transition hover:bg-white/25">
            <X className="h-6 w-6" />
          </button>
          <figure className="flex max-h-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <video key={`${active.src}-${attempt}`}
              ref={(el) => { videoRef.current = el; if (el) el.dataset.token = String(tokenRef.current); }}
              src={active.src} poster={active.poster}
              controls playsInline preload="auto"
              className="max-h-[82vh] w-auto max-w-[94vw] rounded-2xl bg-black shadow-2xl"
              style={active.vertical ? { aspectRatio: "9 / 16" } : { aspectRatio: "16 / 9", width: "min(94vw, 1100px)" }}
              onLoadedData={(e) => {
                const el = e.currentTarget;
                if (Number(el.dataset.token) !== tokenRef.current) return; // stale tap
                if (!el.currentSrc.endsWith(active.src)) return;
                setShowSpinner(false);
                setPhase("open");
                el.play().catch(() => { /* controls visible; user can press play */ });
              }}
              onError={(e) => {
                const el = e.currentTarget;
                if (Number(el.dataset.token) !== tokenRef.current) return;
                if (attempt < 3) { setAttempt((a) => a + 1); }
                else { setFailed(active); setActive(null); setShowSpinner(false); }
              }} />
            <figcaption className="mt-3 text-center text-sm font-semibold text-zinc-200">{active.title}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
