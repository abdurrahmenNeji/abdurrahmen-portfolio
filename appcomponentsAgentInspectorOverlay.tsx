"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface AgentDef {
  id: string;
  name: string;
  color: string;
  bg: string;
}

interface LayerTarget {
  id: number;
  label: string;
  top: number;
  left: number;
  width: number;
  height: number;
}

const AGENTS: AgentDef[] = [
  { id: "sec", name: "SecAudit", color: "#22d3ee", bg: "rgba(34, 211, 238, 0.10)" },
  { id: "qa", name: "Playwright", color: "#f43f5e", bg: "rgba(244, 63, 94, 0.08)" },
  { id: "net", name: "NetScan", color: "#a855f7", bg: "rgba(168, 85, 247, 0.08)" },
  { id: "a11y", name: "A11yBot", color: "#f59e0b", bg: "rgba(245, 158, 11, 0.08)" },
  { id: "perf", name: "PerfOps", color: "#10b981", bg: "rgba(16, 185, 129, 0.08)" },
];

const SPEEDS = [1, 2, 0.5] as const;

function getLayerLabel(el: HTMLElement, idx: number): string {
  const custom = el.dataset.inspect;
  if (custom) return custom;

  const aria = el.getAttribute("aria-label");
  if (aria) return aria.slice(0, 28);

  if ([invalid URL]) return `#${[invalid URL]}`;

  const heading = el.querySelector("h1, h2, h3");
  const rawText = (heading?.textContent || el.textContent || "").replace(/\s+/g, " ").trim();
  const tag = el.tagName.toLowerCase();

  if (rawText) {
    const short = rawText.length > 24 ? `${rawText.slice(0, 23)}…` : rawText;
    return `${tag} · ${short}`;
  }
  return `${tag} · layer-${idx + 1}`;
}

function collectInspectableNodes(): HTMLElement[] {
  const selector = [
    "[data-inspect]",
    "nav",
    "section",
    "h1",
    "h2",
    "h3",
    "article",
    "form",
    "footer",
    "main a[href]",
    "main button",
    "main [class*='rounded-']",
  ].join(",");

  const raw = Array.from(document.querySelectorAll<HTMLElement>(selector));
  const seen = new Set<HTMLElement>();
  const filtered: HTMLElement[] = [];

  for (const el of raw) {
    if (seen.has(el) || el.closest("[data-agent-overlay]")) continue;
    seen.add(el);
    const rect = el.getBoundingClientRect();
    if (rect.width < 36 || rect.height < 20) continue;
    if (rect.width > window.innerWidth * 0.98 && rect.height > window.innerHeight * 0.95) continue;
    filtered.push(el);
  }

  return filtered;
}

export default function AgentInspectorOverlay() {
  const [enabled, setEnabled] = useState(true);
  const [touring, setTouring] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(0);
  const [muted, setMuted] = useState(true);
  const [visibleTargets, setVisibleTargets] = useState<LayerTarget[]>([]);
  const [totalLayers, setTotalLayers] = useState(0);
  const [scannedCount, setScannedCount] = useState(0);
  const [tick, setTick] = useState(0);
  const [viewport, setViewport] = useState({ w: 1280, h: 800 });

  const nodesRef = useRef<HTMLElement[]>([]);
  const visitedRef = useRef<Set<number>>(new Set());
  const audioCtxRef = useRef<AudioContext | null>(null);
  const tourIndexRef = useRef(0);

  const speed = SPEEDS[speedIdx];

  const playTickSound = useCallback(() => {
    if (muted) return;
    try {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtor) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtor();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(680 + (Math.random() * 240 - 120), ctx.currentTime);
      gain.gain.setValueAtTime(0.018, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.055);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.06);
    } catch {
      // Ignore audio autoplay restrictions
    }
  }, [muted]);

  const measureVisible = useCallback(() => {
    const allNodes = nodesRef.current;
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    setViewport({ w: vw, h: vh });

    const nextVisible: LayerTarget[] = [];
    for (let i = 0; i < allNodes.length; i += 1) {
      const el = allNodes[i];
      const r = el.getBoundingClientRect();
      const inView = r.bottom > 24 && [invalid URL] < vh - 24 && r.right > 0 && r.left < vw;
      if (inView) {
        visitedRef.current.add(i);
        nextVisible.push({
          id: i,
          label: getLayerLabel(el, i),
          top: Math.max(4, [invalid URL]),
          left: Math.max(4, r.left),
          width: Math.min(r.width, vw - 8),
          height: Math.min(r.height, vh - 8),
        });
      }
    }

    setVisibleTargets(nextVisible);
    setScannedCount(visitedRef.current.size);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const raf = window.requestAnimationFrame(() => {
      if (prefersReduced) {
        setEnabled(false);
      }
      const nodes = collectInspectableNodes();
      nodesRef.current = nodes;
      setTotalLayers(nodes.length);
      measureVisible();
    });

    const onScrollOrResize = () => {
      measureVisible();
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [measureVisible]);

  useEffect(() => {
    if (!enabled || visibleTargets.length === 0) return;
    const intervalMs = Math.round(1450 / speed);
    const id = window.setInterval(() => {
      setTick((t) => t + 1);
      playTickSound();
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [enabled, speed, visibleTargets.length, playTickSound]);

  useEffect(() => {
    if (!enabled || !touring) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("section, footer"));
    if (sections.length === 0) return;

    const scrollNext = () => {
      const target = sections[tourIndexRef.current % sections.length];
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      tourIndexRef.current += 1;
    };

    scrollNext();
    const id = window.setInterval(scrollNext, Math.round(2800 / speed));
    return () => window.clearInterval(id);
  }, [enabled, touring, speed]);

  if (!enabled) {
    return (
      <div data-agent-overlay className="fixed right-5 bottom-5 z-50">
        <button
          type="button"
          onClick={() => setEnabled(true)}
          className="flex items-center gap-2 rounded-full border border-white/15 bg-zinc-950/90 px-3.5 py-2 text-xs font-medium text-zinc-100 shadow-xl backdrop-blur-md transition hover:scale-105 hover:bg-zinc-900"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
          <span className="font-mono">Live Agents</span>
        </button>
      </div>
    );
  }

  const isMobile = viewport.w < 768;
  const activeAgents = isMobile ? AGENTS.slice(0, 2) : AGENTS;
  const primaryTarget =
    visibleTargets.length > 0 ? visibleTargets[tick % visibleTargets.length] : null;

  return (
    <div data-agent-overlay className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {primaryTarget && (
        <>
          <div
            className="fixed inset-x-0 h-px bg-rose-500/45 transition-all duration-500 ease-out"
            style={{ top: [invalid URL] }}
          />
          <div
            className="fixed inset-y-0 w-px bg-cyan-400/45 transition-all duration-500 ease-out"
            style={{ left: primaryTarget.left }}
          />
          <div
            className="fixed rounded-md border-[1.5px] border-sky-400/90 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              top: [invalid URL],
              left: primaryTarget.left,
              width: primaryTarget.width,
              height: primaryTarget.height,
              backgroundColor: "rgba(56, 189, 248, 0.06)",
            }}
          >
            <span className="absolute -top-1 -left-1 h-2 w-2 rounded-[2px] border border-sky-400 bg-zinc-950" />
            <span className="absolute -top-1 -right-1 h-2 w-2 rounded-[2px] border border-sky-400 bg-zinc-950" />
            <span className="absolute -bottom-1 -left-1 h-2 w-2 rounded-[2px] border border-sky-400 bg-zinc-950" />
            <span className="absolute -bottom-1 -right-1 h-2 w-2 rounded-[2px] border border-sky-400 bg-zinc-950" />
            <div className="absolute -top-6 left-0 flex items-center gap-1.5 whitespace-nowrap rounded bg-sky-500 px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-950 shadow-sm">
              <span>{primaryTarget.label}</span>
              <span className="opacity-75">
                {Math.round(primaryTarget.width)}×{Math.round(primaryTarget.height)}
              </span>
            </div>
          </div>
        </>
      )}

      {visibleTargets.length > 0 &&
        [invalid URL]((agent, idx) => {
          const stride = Math.max(1, Math.floor(visibleTargets.length / activeAgents.length));
          const target = visibleTargets[(tick + idx * stride) % visibleTargets.length];
          const cursorX = Math.min(
            viewport.w - 96,
            Math.max(12, target.left + target.width * (0.25 + ((idx * 17) % 55) / 100))
          );
          const cursorY = Math.min(
            viewport.h - 90,
            Math.max(16, [invalid URL] + target.height * (0.25 + ((idx * 23) % 50) / 100))
          );

          return (
            <div key={[invalid URL]}>
              {idx > 0 && [invalid URL] !== primaryTarget?.id && (
                <div
                  className="fixed rounded border border-dashed transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    top: [invalid URL],
                    left: target.left,
                    width: target.width,
                    height: target.height,
                    borderColor: `${agent.color}99`,
                    backgroundColor: [invalid URL],
                  }}
                />
              )}

              <div
                className="fixed top-0 left-0 will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `translate3d(${cursorX}px, ${cursorY}px, 0)` }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
                >
                  <path
                    d="M4 3L19.5 11.2L12.6 13.4L9.8 20.2L4 3Z"
                    fill={agent.color}
                    stroke="#ffffff"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  className="ml-3 -mt-1 inline-block rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-950 shadow-md"
                  style={{ backgroundColor: agent.color }}
                >
                  {[invalid URL]}
                </span>
              </div>
            </div>
          );
        })}

      <div className="pointer-events-auto fixed bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-white/15 bg-zinc-950/90 px-3.5 py-2 text-xs text-zinc-100 shadow-2xl backdrop-blur-md">
        <div className="flex -space-x-1.5">
          {[invalid URL]((a) => (
            <span
              key={[invalid URL]}
              title={[invalid URL]}
              className="h-2.5 w-2.5 rounded-full ring-2 ring-zinc-950"
              style={{ backgroundColor: a.color }}
            />
          ))}
        </div>

        <span className="whitespace-nowrap font-mono text-[11px] text-zinc-200">
          {activeAgents.length} agents · {scannedCount} / {totalLayers} layers
        </span>

        <span className="h-3.5 w-px bg-white/15" />

        <button
          type="button"
          onClick={() => setTouring((v) => !v)}
          className={`rounded-full px-2.5 py-0.5 font-medium transition ${
            touring
              ? "bg-cyan-400 text-zinc-950"
              : "bg-white/10 text-zinc-100 hover:bg-white/20"
          }`}
        >
          {touring ? "Stop" : "Tour"}
        </button>

        <button
          type="button"
          onClick={() => setSpeedIdx((i) => (i + 1) % SPEEDS.length)}
          title="Change agent speed"
          className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[11px] text-zinc-100 transition hover:bg-white/20"
        >
          {speed}x
        </button>

        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
          title={muted ? "Unmute subtle click audio" : "Mute audio"}
          className="rounded-full p-1 text-zinc-300 transition hover:bg-white/15 hover:text-white"
        >
          {muted ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            setTouring(false);
            setEnabled(false);
          }}
          aria-label="Close live agent inspector"
          title="Hide overlay"
          className="rounded-full p-1 text-zinc-400 transition hover:bg-white/15 hover:text-white"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>
  );
}