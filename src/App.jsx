import React from "react";
import {
  ArrowRight,
  ChevronRight,
  MessageSquareHeart,
  Heart,
  Shield,
  ShieldCheck,
  Sprout,
  Ear,
  HeartHandshake,
  Eye,
  GraduationCap,
  Lock,
  Sparkles,
  Phone,
} from "lucide-react";

/* Shared focus ring: visible for keyboard users, invisible for mouse clicks. */
const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

const TRUST_BADGES = [
  { label: "100% Anonymous", icon: Lock },
  { label: "AI-Moderated", icon: Sparkles },
  { label: "Free Support", icon: HeartHandshake },
];

/* Each hero row now leads somewhere, instead of being a static label. */
const HERO_PATHS = [
  {
    title: "Listen",
    desc: "Read real stories on the Freedom Wall",
    icon: Ear,
    target: "wall",
    tone: "text-teal-600 bg-teal-500/10 dark:text-teal-400",
  },
  {
    title: "Support",
    desc: "Get guided, judgment-free next steps",
    icon: HeartHandshake,
    target: "journey",
    tone: "text-sky-600 bg-sky-500/10 dark:text-sky-400",
  },
  {
    title: "Heal",
    desc: "Reflect and share at your own pace",
    icon: Sprout,
    target: "journey",
    tone: "text-rose-600 bg-rose-500/10 dark:text-rose-400",
  },
];

const AUDIENCE = [
  {
    title: "Students Experiencing Bullying",
    desc: "Survivors seeking support",
    icon: Heart,
    tone: "text-emerald-600 bg-emerald-500/10 dark:text-emerald-400",
  },
  {
    title: "Individuals Who Have Hurt Others",
    desc: "Accountability & growth",
    icon: Shield,
    tone: "text-amber-600 bg-amber-500/10 dark:text-amber-400",
  },
  {
    title: "Bystanders & Peer Allies",
    desc: "Upstanders taking safe action",
    icon: Eye,
    tone: "text-sky-600 bg-sky-500/10 dark:text-sky-400",
  },
  {
    title: "Educators & Counselors",
    desc: "Trusted support network",
    icon: GraduationCap,
    tone: "text-indigo-600 bg-indigo-500/10 dark:text-indigo-400",
  },
];

export default function Home({ onNavigate }) {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 animate-fadeIn sm:space-y-20">
      {/* 1. Hero */}
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: message + actions */}
        <div className="space-y-7 lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            Awareness · Support · Positive Change
          </span>

          <h1 className="text-[2.6rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-slate-800 dark:text-white sm:text-6xl">
            Stand Up. Speak Out.
            <span className="mt-1 block text-[var(--accent)]">Heal Together.</span>
          </h1>

          <div className="max-w-xl space-y-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            <p>
              Bullying leaves marks no one sees—scars that linger long after the noise fades. Whether you’re
              carrying the heavy weight of being bullied or ready to leave a past of hurting others behind, this is
              your safe space.
            </p>
            <p className="text-base">
              Share your unfiltered truth on our Freedom Wall, read the real experiences of others, and break the
              silence that keeps the cycle alive.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onNavigate("journey")}
              className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-6 py-3.5 text-base font-extrabold text-white shadow-[0_14px_28px_-12px_var(--accent)] transition duration-150 hover:brightness-105 active:scale-[0.98] cursor-pointer ${FOCUS}`}
            >
              <span>Explore SafeSpace</span>
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate("wall")}
              className={`neu-btn inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 text-base font-bold cursor-pointer ${FOCUS}`}
            >
              <MessageSquareHeart className="h-4 w-4 text-rose-500" />
              <span>Freedom Wall</span>
            </button>
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[var(--text-secondary)]">
            {TRUST_BADGES.map(({ label, icon: Icon }) => (
              <li key={label} className="inline-flex items-center gap-2">
                <Icon className="h-4 w-4 text-[var(--accent)]" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: actionable "start where you are" card */}
        <aside aria-labelledby="hero-card-title" className="neu-card space-y-6 p-6 sm:p-8 lg:col-span-5">
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Start where you are
            </p>
            <h2
              id="hero-card-title"
              className="text-2xl font-extrabold leading-snug tracking-tight text-slate-800 text-balance dark:text-zinc-100"
            >
              Everyone deserves to feel safe, respected, and heard.
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              Whether you have been hurt, hurt someone else, or witnessed bullying, there is a constructive next
              step.
            </p>
          </div>

          <div className="space-y-2.5">
            {HERO_PATHS.map(({ title, desc, icon: Icon, target, tone }) => (
              <button
                key={title}
                type="button"
                onClick={() => onNavigate(target)}
                className={`group flex w-full items-center gap-4 rounded-2xl border border-slate-200/70 bg-slate-50/80 px-4 py-3.5 text-left transition duration-150 hover:border-[color-mix(in_srgb,var(--accent)_40%,transparent)] hover:bg-white dark:border-zinc-800 dark:bg-zinc-800/40 dark:hover:bg-zinc-800/80 cursor-pointer ${FOCUS}`}
              >
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tone}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-extrabold text-slate-800 dark:text-zinc-100">{title}</span>
                  <span className="block text-sm text-[var(--text-muted)]">{desc}</span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
              </button>
            ))}
          </div>

          <p className="flex items-start gap-2 border-t border-slate-200/70 pt-5 text-xs text-[var(--text-muted)] dark:border-zinc-800">
            <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
            <span>
              In immediate danger? Go somewhere safe and call{" "}
              <strong className="text-[var(--text-secondary)]">911</strong> or tell a trusted adult.
            </span>
          </p>
        </aside>
      </section>

      {/* 2. Audience */}
      <section aria-labelledby="audience-title" className="space-y-8">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
            Who we're here for
          </p>
          <h2
            id="audience-title"
            className="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white sm:text-4xl"
          >
            Our Audience
          </h2>
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">
            Isang ligtas at mapagkalingang komunidad para sa lahat ng apektado at nagnanais ng pagbabago at
            paghilom.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCE.map(({ title, desc, icon: Icon, tone }) => (
            <button
              key={title}
              type="button"
              onClick={() => onNavigate("journey")}
              className={`neu-card group flex flex-col items-start p-6 text-left transition duration-150 motion-safe:hover:-translate-y-0.5 cursor-pointer ${FOCUS}`}
            >
              <span className={`grid h-12 w-12 place-items-center rounded-2xl ${tone}`}>
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-base font-extrabold leading-snug text-slate-800 dark:text-zinc-100">
                {title}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">{desc}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-bold text-[var(--accent)]">
                Get started
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </span>
            </button>
          ))}
        </div>

        <p className="flex items-center justify-center gap-2 text-xs text-[var(--text-muted)]">
          <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
          Every post is anonymous and checked by AI before it appears on the wall.
        </p>
      </section>
    </div>
  );
}
