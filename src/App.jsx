import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";

const SRC_LEN = 366.5;
const CUT_LEN = 45.5;
const YT = "https://www.youtube.com/watch?v=zROmsPELTMY";

// Each kept piece: where it sits in the Short, where it came from in the tutorial, the narration, and why.
const EDL = [
  { at: 0, from: 0, to: 20.05, card: "New video in, notes and tasks out",
    line: "Turn YouTube videos into notes and tasks with AI. Describe it once, in plain words… Taskade builds the flow.",
    why: "The first twenty seconds already pitch the whole idea: one prompt in, four steps out. They stay as they are, with a hook line above so it reads even on mute." },
  { at: 20.05, from: 335, to: 346.45, card: "Check the preview, then hit create",
    line: "Taskade shows a preview first, step by step. New video, transcribe a YouTube video, write with AI, and add a task.",
    why: "Straight from the promise to the proof. The Short skips building it by hand and shows that the one-prompt version really works." },
  { at: 31.5, from: 346.45, to: 348.45, card: "Ready to edit, with no code anywhere",
    line: "The flow is ready to edit.",
    why: "Two seconds, cut before the line about AI credits. Pricing details fit the long video and the description better than a Short." },
  { at: 33.5, from: 357, to: 366.4, card: "Start with one channel and build yours today",
    line: "Start with one channel, turn every new video into notes. Build yours at taskade.com.",
    why: "Your own call to action stays whole, then an end card with the URL." },
];
const END = { at: 42.9, len: 2.6 };
const DROPPED = [
  { from: 20.05, to: 258, line: "In this guide, you build it by hand… the YouTube trigger, transcribe, Ask AI, add a task, then the same flow for RSS feeds." },
  { from: 258, to: 313, line: "App Kits: a content repurposing agent, an RSS feed inbox, a feed manager…" },
  { from: 348.45, to: 357, line: "Like any flow you build by hand, generating a flow with AI uses AI credits. Editing it by hand does not." },
];

const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function Countdown() {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? 46 : 366);
  useEffect(() => {
    if (reduce) return;
    let raf;
    const t0 = performance.now() + 500;
    const step = (t) => {
      const p = Math.min(1, Math.max(0, (t - t0) / 1900));
      const e = 1 - Math.pow(1 - p, 3);
      setN(Math.round(366 - 320 * e));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);
  return <span className="inline-block min-w-[3.6ch] tabular-nums">{mmss(n)}</span>;
}

function Player({ vref, t, playing, muted, setMuted }) {
  const toggle = () => { const v = vref.current; if (!v) return; v.paused ? v.play() : v.pause(); };
  return (
    <div className="w-full">
      <div className="relative overflow-hidden rounded-[22px] bg-plum shadow-[0_30px_60px_-30px_rgba(28,10,26,.55)]" style={{ aspectRatio: "9 / 16" }}>
        <video ref={vref} src="./v/recut.mp4" poster="./v/recut.jpg" playsInline muted loop preload="auto"
          className="absolute inset-0 h-full w-full object-cover" />
        <button onClick={toggle} className="absolute inset-0" aria-label={playing ? "Pause" : "Play"} />
      </div>
      <div className="mt-3 flex items-center gap-3 text-[13px] text-dim">
        <button onClick={toggle} className="rounded-full bg-ink px-4 py-1.5 font-medium text-paper hover:bg-[#2b2b31]">{playing ? "Pause" : "Play"}</button>
        <button onClick={() => { const v = vref.current; const m = !muted; setMuted(m); if (v) v.muted = m; }}
          className="rounded-full border border-line bg-card px-4 py-1.5 font-medium text-ink hover:border-ink">{muted ? "Sound on" : "Mute"}</button>
        <div className="h-[3px] flex-1 overflow-hidden rounded bg-line" aria-hidden="true">
          <div className="h-full bg-mag" style={{ width: `${Math.min(100, (t / CUT_LEN) * 100)}%` }} />
        </div>
        <span className="font-mono tabular-nums">{mmss(t)}</span>
      </div>
    </div>
  );
}

function Hero(props) {
  return (
    <section className="relative overflow-hidden">
      <div className="halo pointer-events-none absolute inset-x-0 top-0 h-[720px]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1160px] items-center gap-12 px-5 pb-20 pt-6 md:grid-cols-[1.3fr_1fr] md:gap-16 md:px-8 md:pb-28 md:pt-12">
        <div>
          <h1 className="text-[44px] font-extrabold leading-[1] tracking-[-0.05em] md:text-[76px]">
            Your 6-minute tutorial, as a Short.
          </h1>
          <div className="promptbox mt-8 max-w-[560px] rounded-[20px] p-4 shadow-[0_10px_40px_-20px_rgba(120,90,200,.45)] md:p-5">
            <p className="text-[15px] leading-relaxed text-[#3b3a40] md:text-[16px]">
              Cut “Turn YouTube Videos Into Notes, Tasks and Posts With AI” into a vertical Short that still shows the one-prompt flow working.
            </p>
            <div className="mt-4 flex items-end justify-between gap-4">
              <span className="font-mono text-[12px] text-dim">tutorial 6:06 → Short</span>
              <span className="text-[40px] font-extrabold leading-none tracking-[-0.04em] text-mag md:text-[52px]"><Countdown /></span>
            </div>
          </div>
          <p className="mt-7 max-w-[54ch] text-[16px] leading-relaxed text-dim md:text-[17px]">
            Same footage, same narration, nothing added to the product. Four pieces of your tutorial, re-framed for 9:16 with a hook line on each one. Tap a row in the edit list to jump to that cut.
          </p>
        </div>
        <div className="mx-auto w-full max-w-[330px] md:max-w-[350px]">
          <Player {...props} />
        </div>
      </div>
    </section>
  );
}

function Bar({ label, len, scale, children }) {
  return (
    <div>
      <div className="mb-2 flex justify-between font-mono text-[12px] text-dim"><span>{label}</span><span className="tabular-nums">{mmss(len)}</span></div>
      <div className="relative h-10 rounded-[10px]" style={{ width: `${(len / scale) * 100}%`, minWidth: "100%" }}>{children}</div>
    </div>
  );
}

function EditList({ t, jump }) {
  const cur = EDL.findIndex((e, i) => t >= e.at && t < (EDL[i + 1]?.at ?? END.at));
  return (
    <section id="edits" className="border-t border-line bg-card">
      <div className="mx-auto max-w-[1160px] px-5 py-20 md:px-8 md:py-28">
        <h2 className="max-w-[18ch] text-[34px] font-extrabold leading-[1.05] tracking-[-0.045em] md:text-[50px]">
          Four cuts from six minutes
        </h2>
        <p className="mt-4 max-w-[62ch] text-[16px] leading-relaxed text-dim">
          The top bar is the whole tutorial. The pink slivers are what the Short keeps. Everything striped is still great for search and for people who want to build it by hand, so the Short can point there.
        </p>

        <div className="mt-10 space-y-7">
          <Bar label="tutorial" len={SRC_LEN} scale={SRC_LEN}>
            <div className="cutbar absolute inset-0 rounded-[10px]" />
            {EDL.map((e, i) => (
              <button key={i} onClick={() => jump(i)} aria-label={`Play cut ${i + 1}`}
                className={`absolute top-0 h-full min-w-[6px] rounded-[4px] transition-colors ${cur === i ? "bg-ink" : "bg-mag hover:bg-ink"}`}
                style={{ left: `${(e.from / SRC_LEN) * 100}%`, width: `calc(${((e.to - e.from) / SRC_LEN) * 100}% - 1px)` }} />
            ))}
          </Bar>
          <Bar label="short" len={CUT_LEN} scale={CUT_LEN}>
            {EDL.map((e, i) => {
              const len = (EDL[i + 1]?.at ?? END.at) - e.at;
              return (
                <button key={i} onClick={() => jump(i)} aria-label={`Play cut ${i + 1}`}
                  className={`absolute top-0 h-full rounded-[4px] text-[12px] font-semibold text-paper transition-colors ${cur === i ? "bg-ink" : "bg-mag hover:bg-ink"}`}
                  style={{ left: `${(e.at / CUT_LEN) * 100}%`, width: `calc(${(len / CUT_LEN) * 100}% - 2px)` }}>{len > 3 ? i + 1 : ""}</button>
              );
            })}
            <div className="absolute top-0 flex h-full items-center justify-center rounded-[4px] bg-plum font-mono text-[10px] text-[#ffc4ec]"
              style={{ left: `${(END.at / CUT_LEN) * 100}%`, width: `${(END.len / CUT_LEN) * 100}%` }} title="End card">end</div>
          </Bar>
        </div>

        <ol className="mt-14 divide-y divide-line border-y border-line">
          {EDL.map((e, i) => (
            <li key={i}>
              <button onClick={() => jump(i)}
                className={`grid w-full grid-cols-[2rem_1fr] gap-x-4 gap-y-2 rounded-[12px] px-2 py-6 text-left transition-colors md:grid-cols-[2rem_8rem_1.25fr_1fr] md:gap-x-8 ${cur === i ? "bg-paper" : "hover:bg-paper/70"}`}>
                <span className={`text-[15px] font-extrabold tabular-nums ${cur === i ? "text-mag" : ""}`}>{i + 1}</span>
                <span className="font-mono text-[12px] leading-6 text-dim tabular-nums">
                  {mmss(e.at)} in the Short<span className="md:block"><span className="md:hidden">, </span>was {mmss(e.from)}</span>
                </span>
                <span className="col-start-2 md:col-start-auto">
                  <span className="block text-[19px] font-semibold leading-snug tracking-[-0.02em] md:text-[21px]">{e.card}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-dim">“{e.line}”</span>
                </span>
                <span className="col-start-2 text-[15px] leading-relaxed text-[#3b3a40] md:col-start-auto">{e.why}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-8 md:grid-cols-[1fr_2fr]">
          <h3 className="text-[22px] font-extrabold tracking-[-0.03em]">What stays in the long video</h3>
          <ul className="space-y-4">
            {DROPPED.map((d, i) => (
              <li key={i} className="text-[16px] leading-relaxed text-dim">
                <span className="mr-3 font-mono text-[12px] tabular-nums">{mmss(d.from)}–{mmss(d.to)}</span>
                <span className="text-[#55535a] line-through decoration-[#cfc7ba]">{d.line}</span>
              </li>
            ))}
            <li className="text-[15px] leading-relaxed text-[#3b3a40]">
              None of it is wrong. A Short has one job: make a builder want to try it. The tutorial does the teaching, so the Short's description can link to it.{" "}
              <a className="underline decoration-line underline-offset-4 hover:decoration-ink" href={YT}>Watch the full tutorial</a>.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Me() {
  return (
    <section id="me" className="border-t border-line">
      <div className="mx-auto grid max-w-[1160px] gap-10 px-5 py-20 md:grid-cols-[1fr_1.4fr] md:px-8 md:py-28">
        <h2 className="text-[34px] font-extrabold leading-[1.05] tracking-[-0.045em] md:text-[50px]">Who made this</h2>
        <div className="text-[17px] leading-relaxed">
          <p>
            I'm Dhruv Paleja, 20, from Mumbai, studying B.Tech in AI at NMIMS. I've edited short-form video for two years in Premiere, CapCut, DaVinci and Edits, and I make AI UGC with Google Flow. I also build with React, Next.js and FastAPI, and our astrology app at Soul Yatri is used by 5,000 astrologers.
          </p>
          <p className="mt-4">
            I applied for the Community / Social Media role on Wellfound on 10 December. The role is about showing what Genesis builds on Shorts, Reels and TikTok. Your channel already has the raw material, clean tutorials with headlines and captions, and each one can carry a Short like this.
          </p>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            <a className="underline decoration-line underline-offset-4 hover:decoration-ink" href="https://yatrimedia.com">yatrimedia.com</a>
            <a className="underline decoration-line underline-offset-4 hover:decoration-ink" href="https://www.linkedin.com/in/dhruvpaleja">LinkedIn</a>
            <a className="underline decoration-line underline-offset-4 hover:decoration-ink" href="https://x.com/dhruvpaleja_19">X</a>
            <a className="underline decoration-line underline-offset-4 hover:decoration-ink" href="mailto:dhruvpaleja19@gmail.com">dhruvpaleja19@gmail.com</a>
          </p>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const vref = useRef(null);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis();
    let id;
    const raf = (x) => { lenis.raf(x); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);

  useEffect(() => {
    const v = vref.current;
    if (!v) return;
    const tick = () => setT(v.currentTime);
    const on = () => setPlaying(true);
    const off = () => setPlaying(false);
    v.addEventListener("timeupdate", tick); v.addEventListener("play", on); v.addEventListener("pause", off);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {});
    return () => { v.removeEventListener("timeupdate", tick); v.removeEventListener("play", on); v.removeEventListener("pause", off); };
  }, []);

  const jump = (i) => {
    const v = vref.current;
    if (!v) return;
    v.currentTime = EDL[i].at + 0.02;
    v.muted = muted;
    v.play().catch(() => {});
  };

  return (
    <>
      <div className="bg-ink px-5 py-2 text-center text-[13px] text-[#c9c6cf]">
        Unofficial concept by Dhruv Paleja. Not Taskade's site, and not affiliated with Taskade.
      </div>
      <header className="relative z-10 mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-5 py-5 md:px-8">
        <p className="text-[15px] font-extrabold tracking-[-0.03em] md:text-[17px]">A Taskade tutorial, cut for Shorts</p>
        <a href="#me" className="shrink-0 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-[14px] font-semibold text-paper hover:bg-[#2b2b31]">Who made this</a>
      </header>
      <main>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <Hero vref={vref} t={t} playing={playing} muted={muted} setMuted={setMuted} />
        </motion.div>
        <EditList t={t} jump={jump} />
        <Me />
      </main>
      <footer className="border-t border-line px-5 py-8 text-center text-[13px] leading-relaxed text-dim md:px-8">
        A concept made by Dhruv Paleja to apply for a role. Taskade is a trademark of its owner. The Short uses footage from Taskade's public YouTube tutorial; it was made for this page and hasn't been posted anywhere.
      </footer>
    </>
  );
}
