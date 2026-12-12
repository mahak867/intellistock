"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Calculator, Landmark, LineChart, PiggyBank, Wallet } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { demoFan, demoOhlcv, demoQuote } from "@/lib/demo";

const DEMO = process.env.NEXT_PUBLIC_DEMO === "1";
const REPO = "https://github.com/mahak867/intellistock";
const TAPE = ["RELIANCE", "TCS", "HDFCBANK", "INFY", "ICICIBANK", "SBIN", "ITC", "HINDUNILVR", "M&M", "MARUTI", "TATASTEEL", "NTPC", "AXISBANK", "BAJAJ-AUTO"];
const inr = (n: number, d = 2) => n.toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });
const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;

const FEATURES = [
  { icon: Wallet, title: "Net worth in one place", body: "Bank accounts, deposits, funds and demat holdings, linked by consent through the Account Aggregator system or imported from a statement." },
  { icon: Briefcase, title: "Return against NIFTY 50", body: "XIRR per holding and overall, set against the same cash flows put into NIFTY 50, with dividends, bonuses and splits counted." },
  { icon: Calculator, title: "Tax lots and harvesting", body: "FIFO lots from your tradebook, gains by financial year, and how much long-term gain still fits in this year's ₹1.25 lakh exemption." },
  { icon: PiggyBank, title: "Mutual funds", body: "Import a CAMS, KFintech, NSDL or CDSL statement. Funds are valued at AMFI's daily NAV, with XIRR from your own transactions." },
  { icon: LineChart, title: "Price ranges, not tips", body: "An 80% band for the next 5 to 30 days, and how often that band held in out-of-sample testing. No buy or sell call unless the model earns one." },
  { icon: Landmark, title: "Zerodha, with guard rails", body: "Live holdings and limit orders from your own Kite Connect app. Every order is previewed and confirmed, and likely typos are refused." },
];

const TRUST = [
  ["No signals it cannot back", "The direction model did no better than assuming no change in testing, so the app shows ranges and risk instead of buy or sell calls."],
  ["Every number has a source", "Each screen says where its prices come from and how old they are: NSE end-of-day files, a local store, or synthetic demo data."],
  ["Not advice", "IntelliStock is not a SEBI-registered adviser. It replays the past and measures risk; the decisions stay yours."],
];

export default function LandingPage() {
  const { token } = useAuth();
  const primary = token || DEMO
    ? { href: "/dashboard", label: token ? "Open your terminal" : "Open the live demo" }
    : { href: "/login", label: "Sign in" };

  return (
    <div className="min-h-dvh overflow-x-hidden">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 rounded-lg focus-visible:outline-2 outline-offset-4 outline-primary">
          <span className="font-display grid h-9 w-9 place-items-center rounded-xl bg-primary text-base font-extrabold text-primary-foreground">iS</span>
          <span className="font-display text-lg font-bold tracking-tight">IntelliStock</span>
        </Link>
        <nav aria-label="Site" className="flex items-center gap-1 text-sm">
          <a href="#features" className="hidden rounded-lg px-3 py-2 text-muted-foreground transition-colors duration-150 hover:text-foreground sm:block">Features</a>
          <a href={REPO} target="_blank" rel="noopener noreferrer" className="hidden rounded-lg px-3 py-2 text-muted-foreground transition-colors duration-150 hover:text-foreground sm:block">GitHub</a>
          {!token && <Link href="/login" className="rounded-lg px-3 py-2 text-muted-foreground transition-colors duration-150 hover:text-foreground">Sign in</Link>}
        </nav>
      </header>

      <Tape />

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-20">
          <div>
            <p className="rise font-num text-xs uppercase tracking-[0.18em] text-primary" style={stagger(0)}>For Indian investors · NSE and BSE</p>
            <h1 className="rise font-display mt-4 text-[2.6rem] font-bold leading-[1.04] tracking-tight sm:text-6xl" style={stagger(1)}>
              Everything you own, measured honestly.
            </h1>
            <p className="rise mt-6 max-w-xl text-[17px] leading-relaxed text-muted-foreground" style={stagger(2)}>
              Stocks, mutual funds, deposits and bank accounts in one view. See your real return against NIFTY 50, plan tax
              harvesting, and get likely price ranges instead of buy or sell tips.
            </p>
            <div className="rise mt-9 flex flex-wrap items-center gap-3" style={stagger(3)}>
              <Link href={primary.href}
                className="group inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-6 font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97] focus-visible:outline-2 outline-offset-2 outline-primary">
                {primary.label}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
              </Link>
              <a href={REPO} target="_blank" rel="noopener noreferrer"
                className="inline-flex h-12 items-center rounded-lg border border-border px-6 font-medium transition-[background-color,transform] duration-150 hover:bg-accent active:scale-[0.97] focus-visible:outline-2 outline-offset-2 outline-primary">
                Read the code
              </a>
            </div>
            {DEMO && !token && <p className="rise mt-4 text-xs text-muted-foreground" style={stagger(4)}>No sign-up. The demo runs on synthetic prices and says so on every screen.</p>}
          </div>
          <div className="rise" style={stagger(2)}><Preview /></div>
        </section>

        <section id="features" className="scroll-mt-6 border-t border-border bg-sidebar/60">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <h2 className="font-display max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">The parts of investing a broker app leaves out.</h2>
            <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title, body }) => (
                <li key={title} className="bg-card p-6">
                  <Icon className="h-5 w-5 text-primary" aria-hidden />
                  <h3 className="mt-4 font-medium">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Built to be trusted, not to excite.</h2>
          <dl className="mt-10 grid gap-8 sm:grid-cols-3">
            {TRUST.map(([k, v]) => (
              <div key={k} className="border-l-2 border-primary/60 pl-4">
                <dt className="font-medium">{k}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-xs text-muted-foreground sm:px-8">
          <p className="font-num">FastAPI · PostgreSQL · Redis and Celery · TensorFlow BiLSTM · Next.js · 321 automated tests</p>
          <a href={REPO} target="_blank" rel="noopener noreferrer" className="transition-colors duration-150 hover:text-foreground">MIT licensed on GitHub</a>
        </div>
      </footer>
    </div>
  );
}

/** A slow strip of demo quotes. Rendered twice so the loop has no seam; the second copy is hidden from screen readers. */
function Tape() {
  const rows = React.useMemo(() => TAPE.map(demoQuote), []);
  const items = (copy: boolean) => rows.map((q) => (
    <li key={(copy ? "b" : "a") + q.ticker} aria-hidden={copy || undefined} className="flex shrink-0 items-baseline gap-2 px-5">
      <span className="text-foreground">{q.ticker}</span>
      <span>₹{inr(q.price)}</span>
      <span className={q.chg >= 0 ? "text-success" : "text-destructive"}>{q.chg >= 0 ? "+" : ""}{q.chg.toFixed(2)}%</span>
    </li>
  ));
  return (
    <div className="tape-wrap relative flex items-center border-y border-border bg-sidebar text-xs">
      <span className="font-num z-10 shrink-0 border-r border-border bg-sidebar px-4 py-2.5 text-[11px] uppercase tracking-wider text-warning">Demo prices</span>
      <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_4%,#000_96%,transparent)]">
        <ul className="tape font-num flex w-max py-2.5 text-muted-foreground" aria-label="Demo quotes, synthetic prices">
          {items(false)}{items(true)}
        </ul>
      </div>
    </div>
  );
}

/** The terminal's forecast card, drawn from the same demo data the app uses. */
function Preview() {
  const { line, band, last, end } = React.useMemo(() => {
    const c = demoOhlcv("RELIANCE").slice(-90);
    const f = demoFan(c, 15);
    const vals = [...c.map((p) => p.close), ...f.flatMap((p) => [p.lo, p.hi])];
    const min = Math.min(...vals), max = Math.max(...vals);
    const W = 600, H = 260, n = c.length + f.length - 1, o = c.length - 1;
    const x = (i: number) => ((i / n) * W).toFixed(1);
    const y = (v: number) => (H - 16 - ((v - min) / (max - min)) * (H - 40)).toFixed(1);
    const start = `${x(o)},${y(c[o].close)}`;
    const top = f.map((p, i) => `${x(o + i + 1)},${y(p.hi)}`);
    const bot = f.map((p, i) => `${x(o + i + 1)},${y(p.lo)}`).reverse();
    return {
      line: c.map((p, i) => `${x(i)},${y(p.close)}`).join(" "),
      band: [start, ...top, ...bot, start].join(" "),
      last: c[o],
      end: f[f.length - 1],
    };
  }, []);
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_80px_-30px_rgba(139,136,240,0.35)]">
      <div className="flex items-end justify-between gap-4 border-b border-border px-5 py-4">
        <div>
          <p className="font-display text-2xl font-bold tracking-tight">RELIANCE</p>
          <p className="text-[11px] text-muted-foreground">NSE · daily · demo prices</p>
        </div>
        <p className="font-num text-xl">₹{inr(last.close)}</p>
      </div>
      <svg viewBox="0 0 600 260" className="block h-auto w-full" role="img" aria-label="Price over 90 days with a 15-day likely range fanning out to the right">
        <polygon points={band} fill="#8b88f0" fillOpacity=".16" />
        <polyline points={line} fill="none" stroke="#e8e7f0" strokeWidth="1.6" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <figcaption className="grid grid-cols-2 gap-4 border-t border-border px-5 py-4 text-sm">
        <div>
          <p className="text-xs text-muted-foreground">15-day likely range</p>
          <p className="font-num mt-0.5">{inr(end.lo, 0)} – {inr(end.hi, 0)}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Buy or sell call</p>
          <p className="mt-0.5">None, direction not proven</p>
        </div>
      </figcaption>
    </figure>
  );
}
