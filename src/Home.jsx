import React, { useState, useEffect } from "react";
import {
  Plus,
  ArrowRight,
  ShieldAlert,
  Globe,
  LifeBuoy,
  Heart,
  FileText,
  Printer,
  MessageSquareHeart,
  CheckCircle2,
  MapPin,
  Users,
} from "lucide-react";

const SITUATION_CARDS = [
  {
    title: "Bullying",
    subtitle: "Verbal, physical, or social exclusion",
    targetTab: "journey",
    icon: ShieldAlert,
    accent: "text-emerald-500",
  },
  {
    title: "Online Harassment",
    subtitle: "Cyberbullying, group chats & DMs",
    targetTab: "journey",
    icon: Globe,
    accent: "text-sky-500",
  },
  {
    title: "Support Resources",
    subtitle: "Hotlines, counselors & safe steps",
    targetTab: "journey",
    icon: LifeBuoy,
    accent: "text-amber-500",
  },
  {
    title: "Coping & Healing",
    subtitle: "Safe reflection & peer empathy",
    targetTab: "wall",
    icon: Heart,
    accent: "text-rose-500",
  },
];

const QUICK_ACTIONS = [
  "Physical bullying",
  "Verbal or cyberbullying",
  "Feeling left out or isolated",
  "Supporting someone else",
];

export default function Home({ onNavigate }) {
  const [showDiaryForm, setShowDiaryForm] = useState(false);
  const [location, setLocation] = useState("");
  const [witnesses, setWitnesses] = useState("");
  const [details, setDetails] = useState("");
  const [logs, setLogs] = useState(() => {
    try {
      const saved = localStorage.getItem("tindigph_incident_logs");
      return saved
        ? JSON.parse(saved)
        : [
            {
              id: 1,
              location: "School Hallway",
              witnesses: "Amy",
              details: "Called names between classes.",
              date: new Date().toLocaleDateString("en-PH", {
                month: "short",
                day: "numeric",
                year: "numeric",
              }),
              status: "VERIFIED SAFE",
            },
          ];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("tindigph_incident_logs", JSON.stringify(logs));
  }, [logs]);

  const handleAddLog = (e) => {
    e.preventDefault();
    if (!location.trim() || !details.trim()) return;

    const newEntry = {
      id: Date.now(),
      location: location.trim(),
      witnesses: witnesses.trim() || "None listed",
      details: details.trim(),
      date: new Date().toLocaleDateString("en-PH", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      status: "PRIVATE LOG",
    };

    setLogs([newEntry, ...logs]);
    setLocation("");
    setWitnesses("");
    setDetails("");
    setShowDiaryForm(false);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Header */}
      <div className="neu-card p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
            Tindig PH • Safe Space & Advocacy
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Do you need help or want to speak up?
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            You do not have to face bullying, online harassment, or silence alone. Explore guided support, keep a private incident record, or share hope on the Empathy Wall.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setShowDiaryForm((prev) => !prev)}
            className="px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-amber-500 to-orange-500 shadow-md hover:brightness-105 transition inline-flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Record Incident</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("journey")}
            className="neu-btn px-5 py-3 font-bold text-xs sm:text-sm text-[var(--accent)] inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Guided Journey</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Two-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Left Column: Situation Cards & Guided Actions */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3.5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] px-1">
              Getting Help & Situation Cards
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SITUATION_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.title}
                    type="button"
                    onClick={() => onNavigate(card.targetTab)}
                    className="neu-card p-5 text-left hover:scale-[1.01] transition cursor-pointer space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className={`w-6 h-6 ${card.accent}`} />
                      <ArrowRight className="w-4 h-4 text-[var(--text-muted)]" />
                    </div>
                    <div>
                      <div className="font-extrabold text-base">{card.title}</div>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                        {card.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* What Should I Do Card */}
          <div className="neu-card p-6 sm:p-7 space-y-4">
            <div>
              <h3 className="text-lg font-extrabold">What should I do?</h3>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                Choose what is happening right now to get AI-guided advice
              </p>
            </div>

            <div className="space-y-2.5">
              {QUICK_ACTIONS.map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => onNavigate("journey")}
                  className="w-full px-4 py-3.5 neu-btn flex items-center justify-between text-left transition cursor-pointer"
                >
                  <span className="text-sm font-semibold">{label}</span>
                  <ArrowRight className="w-4 h-4 text-[var(--accent)]" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Private Incident Diary & My Timeline */}
        <div className="lg:col-span-5 space-y-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] px-1">
            Logging & Monitoring
          </h2>

          {/* Private Incident Diary */}
          <div className="neu-card p-6 space-y-4">
            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-base font-extrabold">Private Incident Diary</h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                  Keep a secure, local record of dates, places, and witnesses before reporting to a trusted adult or counselor.
                </p>
              </div>
            </div>

            {!showDiaryForm ? (
              <button
                type="button"
                onClick={() => setShowDiaryForm(true)}
                className="neu-btn px-4 py-2.5 text-xs font-bold text-amber-500 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Start New Log</span>
              </button>
            ) : (
              <form onSubmit={handleAddLog} className="space-y-3 pt-1">
                <div className="neu-inset px-3.5 py-2.5">
                  <input
                    type="text"
                    placeholder="Where did it happen? (e.g., School Hallway, GC)"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-transparent text-xs focus:outline-none"
                    required
                  />
                </div>
                <div className="neu-inset px-3.5 py-2.5">
                  <input
                    type="text"
                    placeholder="Witnesses (optional)"
                    value={witnesses}
                    onChange={(e) => setWitnesses(e.target.value)}
                    className="w-full bg-transparent text-xs focus:outline-none"
                  />
                </div>
                <div className="neu-inset px-3.5 py-2.5">
                  <textarea
                    rows={2}
                    placeholder="What happened?"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    className="w-full bg-transparent text-xs focus:outline-none resize-none"
                    required
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="neu-btn px-4 py-2 text-xs font-bold text-[var(--accent)] cursor-pointer"
                  >
                    Save Record
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowDiaryForm(false)}
                    className="px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* My Timeline & Reports */}
          <div className="neu-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold">My Timeline & Reports</h3>
              <span className="text-[11px] font-bold text-[var(--accent)]">
                {logs.length} {logs.length === 1 ? "Record" : "Records"}
              </span>
            </div>

            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {logs.map((log) => (
                <div key={log.id} className="neu-inset p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
                      <span>{log.location}</span>
                    </span>
                    <span className="text-[10px] font-bold text-emerald-500 inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{log.status}</span>
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">{log.details}</p>
                  <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)] pt-1">
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      <span>Witnesses: {log.witnesses}</span>
                    </span>
                    <span>{log.date}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => window.print()}
                className="neu-btn py-2.5 px-3 text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>Print / Save PDF</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("wall")}
                className="neu-btn py-2.5 px-3 text-xs font-bold text-[var(--accent)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <MessageSquareHeart className="w-3.5 h-3.5 text-rose-500" />
                <span>Empathy Wall</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}