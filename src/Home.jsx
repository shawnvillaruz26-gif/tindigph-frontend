import React from "react";
import {
  ArrowRight,
  MessageSquareHeart,
  Heart,
  Shield,
  LifeBuoy,
  Ear,
  Users,
  AlertCircle,
  Eye,
  GraduationCap
} from "lucide-react";

export default function Home({ onNavigate }) {
  const audience = [
    {
      title: "Students Experiencing Bullying",
      desc: "Survivors seeking support",
      icon: Heart,
      color: "text-emerald-500 bg-emerald-500/10"
    },
    {
      title: "Individuals Who Have Hurt Others",
      desc: "Accountability & growth",
      icon: Shield,
      color: "text-amber-500 bg-amber-500/10"
    },
    {
      title: "Bystanders & Peer Allies",
      desc: "Upstanders taking safe action",
      icon: Eye,
      color: "text-sky-500 bg-sky-500/10"
    },
    {
      title: "Educators & Counselors",
      desc: "Trusted support network",
      icon: GraduationCap,
      color: "text-indigo-500 bg-indigo-500/10"
    }
  ];

  return (
    <div className="space-y-12 animate-fadeIn max-w-5xl mx-auto px-4">
      {/* 1. Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Text & Action */}
        <div className="lg:col-span-7 space-y-6">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[var(--accent)] bg-[var(--accent-soft)] px-3 py-1 rounded-full">
            AWARENESS • SUPPORT • POSITIVE CHANGE
          </span>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-slate-800 dark:text-white">
            Stand Up. <br />
            Speak Out. <br />
            <span className="text-[var(--accent)]">Heal Together.</span>
          </h1>

          <div className="space-y-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-lg">
            <p>
              Bullying leaves marks no one sees—scars that linger long after the noise fades. Whether you’re
              carrying the heavy weight of being bullied or ready to leave a past of hurting others behind, this
              is your safe space.
            </p>
            <p>
              Share your unfiltered truth on our Freedom Wall, read the real experiences of others, and break
              the silence that keeps the cycle alive.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-4">
            {/* Exploration / Guided Journey */}
            <button
              type="button"
              onClick={() => onNavigate("journey")}
              className="px-6 py-4 rounded-2xl font-extrabold text-sm sm:text-base text-white bg-[var(--accent)] hover:brightness-105 active:scale-95 transition flex items-center gap-2 cursor-pointer shadow-lg shadow-[var(--accent-soft)]"
            >
              <span>Explore SafeSpace</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Public Freedom Wall */}
            <button
              type="button"
              onClick={() => onNavigate("wall")}
              className="neu-btn px-6 py-4 font-bold text-sm sm:text-base inline-flex items-center gap-2.5 cursor-pointer"
            >
              <MessageSquareHeart className="w-4 h-4 text-rose-500" />
              <span>Freedom Wall</span>
            </button>
          </div>

          {/* Badges / Micro trust signals */}
          <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-[var(--text-muted)] items-center">
            <span className="flex items-center gap-1.5 bg-slate-100 dark:bg-zinc-800 px-3 py-1.5 rounded-full">
              🛡️ 100% Anonymous
            </span>
            <span className="flex items-center gap-1.5 bg-slate-100 dark:bg-zinc-800 px-3 py-1.5 rounded-full">
              🧠 AI-Moderated
            </span>
            <span className="flex items-center gap-1.5 bg-slate-100 dark:bg-zinc-800 px-3 py-1.5 rounded-full">
              🤝 Free Support
            </span>
          </div>
        </div>

        {/* Right: Informational Highlight Box */}
        <div className="lg:col-span-5 neu-card p-6 sm:p-7 space-y-5">
          <h2 className="text-xl font-extrabold text-slate-800 dark:text-zinc-100 leading-tight">
            Everyone deserves to feel safe, respected, and heard.
          </h2>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Whether you have been hurt, hurt someone else, or witnessed bullying, there is a constructive next step.
          </p>

          <div className="space-y-3">
            {/* Listen */}
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-zinc-800/40 border border-slate-100 dark:border-zinc-800/80">
              <div className="p-2 rounded-xl bg-teal-500/10 text-teal-600 shrink-0">
                <Ear className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-extrabold text-xs text-slate-800 dark:text-zinc-200">Listen</h3>
                <p className="text-[10px] text-[var(--text-muted)] mt-0.5">Hear stories, understand deeply.</p>
              </div>
            </div>

            {/* Support */}
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-zinc-800/40 border border-slate-100 dark:border-zinc-800/80">
              <div className="p-2 rounded-xl bg-sky-500/10 text-sky-600 shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-extrabold text-xs text-slate-800 dark:text-zinc-200">Support</h3>
                <p className="text-[10px] text-[var(--text-muted)] mt-0.5">Help, guide, and protect.</p>
              </div>
            </div>

            {/* Heal */}
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-zinc-800/40 border border-slate-100 dark:border-zinc-800/80">
              <div className="p-2 rounded-xl bg-rose-500/10 text-rose-600 shrink-0">
                <LifeBuoy className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-extrabold text-xs text-slate-800 dark:text-zinc-200">Heal</h3>
                <p className="text-[10px] text-[var(--text-muted)] mt-0.5">Growth, wellness, and peace.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Audience / Participants Section */}
      <div className="space-y-6 pt-6 border-t border-slate-200/50 dark:border-zinc-800/40">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white">Our Audience</h2>
          <p className="text-sm text-[var(--text-secondary)] max-w-xl mx-auto">
            Isang ligtas at mapagkalingang komunidad para sa lahat ng apektado at nagnanais ng pagbabago at paghilom.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {audience.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className="neu-card p-5 text-center flex flex-col items-center space-y-4 hover:scale-[1.01] transition"
              >
                <div className={`p-3.5 rounded-full ${item.color} shrink-0`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-extrabold text-xs sm:text-sm text-slate-800 dark:text-zinc-100 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-[var(--text-muted)]">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}