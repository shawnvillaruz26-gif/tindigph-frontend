import React, { useEffect, useRef, useState } from "react";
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
  MapPin,
  Users,
  Lock,
  Phone,
  Trash2,
  ClipboardList,
} from "lucide-react";

const STORAGE_KEY = "tindigph_incident_logs";

const SITUATION_CARDS = [
  {
    title: "Bullying",
    subtitle: "Verbal, physical, or social exclusion",
    targetTab: "journey",
    icon: ShieldAlert,
    tone: "text-emerald-600 bg-emerald-500/10",
  },
  {
    title: "Online Harassment",
    subtitle: "Cyberbullying, group chats & DMs",
    targetTab: "journey",
    icon: Globe,
    tone: "text-sky-600 bg-sky-500/10",
  },
  {
    title: "Support Resources",
    subtitle: "Hotlines, counselors & safe steps",
    targetTab: "journey",
    icon: LifeBuoy,
    tone: "text-amber-600 bg-amber-500/10",
  },
  {
    title: "Coping & Healing",
    subtitle: "Safe reflection & peer empathy",
    targetTab: "wall",
    icon: Heart,
    tone: "text-rose-600 bg-rose-500/10",
  },
];

const QUICK_ACTIONS = [
  "Physical bullying",
  "Verbal or cyberbullying",
  "Feeling left out or isolated",
  "Supporting someone else",
];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

const formatDate = (date = new Date()) =>
  date.toLocaleDateString("en-PH", { month: "short", day: "numeric", year: "numeric" });

/** Reads logs defensively: corrupted or non-array data must never crash the page. */
const loadLogs = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

function SectionLabel({ children }) {
  return (
    <h2 className="px-1 text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
      {children}
    </h2>
  );
}

function Field({ id, label, optional = false, children }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block px-1 text-xs font-semibold text-[var(--text-secondary)]">
        {label}
        {optional && <span className="font-normal text-[var(--text-muted)]"> (optional)</span>}
      </label>
      <div className="neu-inset px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-[color-mix(in_srgb,var(--accent)_40%,transparent)]">
        {children}
      </div>
    </div>
  );
}

export default function Home({ onNavigate }) {
  const [showDiaryForm, setShowDiaryForm] = useState(false);
  const [location, setLocation] = useState("");
  const [witnesses, setWitnesses] = useState("");
  const [details, setDetails] = useState("");
  const [logs, setLogs] = useState(loadLogs);

  const diaryRef = useRef(null);
  const locationInputRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
    } catch {
      // Storage full or disabled (private mode): keep in-memory state only.
    }
  }, [logs]);

  // When the form opens, bring it into view and focus the first field,
  // so the hero CTA visibly does something even when the diary is off-screen.
  useEffect(() => {
    if (!showDiaryForm) return;
    diaryRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    locationInputRef.current?.focus({ preventScroll: true });
  }, [showDiaryForm]);

  const resetForm = () => {
    setLocation("");
    setWitnesses("");
    setDetails("");
    setShowDiaryForm(false);
  };

  const handleAddLog = (e) => {
    e.preventDefault();
    if (!location.trim() || !details.trim()) return;

    const newEntry = {
      id: Date.now(),
      location: location.trim(),
      witnesses: witnesses.trim() || "None listed",
      details: details.trim(),
      date: formatDate(),
      status: "PRIVATE LOG",
    };

    setLogs((prev) => [newEntry, ...prev]);
    resetForm();
  };

  const handleDeleteLog = (id) => {
    if (!window.confirm("Delete this record? This cannot be undone.")) return;
    setLogs((prev) => prev.filter((log) => log.id !== id));
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 animate-fadeIn">
      {/* Hero */}
      <section className="neu-card p-6 sm:p-10">
        <div className="max-w-2xl space-y-4">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
            Tindig PH • Safe Space & Advocacy
          </span>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-balance sm:text-5xl">
            Do you need help or want to speak up?
          </h1>
          <p className="max-w-prose text-base leading-relaxed text-[var(--text-secondary)]">
            You do not have to face bullying, online harassment, or silence alone. Explore guided
            support, keep a private incident record, or share hope on the Empathy Wall.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => onNavigate("journey")}
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3 text-sm font-bold text-white shadow-md transition duration-150 hover:brightness-105 active:brightness-95 cursor-pointer ${FOCUS_RING}`}
          >
            <span>Start Guided Journey</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setShowDiaryForm(true)}
            className={`neu-btn inline-flex min-h-11 items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-[var(--accent)] cursor-pointer ${FOCUS_RING}`}
          >
            <Plus className="h-4 w-4" />
            <span>Record Incident</span>
          </button>
        </div>

        <p className="mt-6 inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <Phone className="h-3.5 w-3.5 shrink-0 text-rose-500" />
          <span>
            In immediate danger? Call <strong className="text-[var(--text-secondary)]">911</strong>{" "}
            or tell a trusted adult right away.
          </span>
        </p>
      </section>

      {/* Two-column body */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left: Situation cards + quick actions */}
        <div className="space-y-8 lg:col-span-7">
          <section className="space-y-4">
            <SectionLabel>Getting Help & Situation Cards</SectionLabel>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SITUATION_CARDS.map(({ title, subtitle, targetTab, icon: Icon, tone }) => (
                <button
                  key={title}
                  type="button"
                  onClick={() => onNavigate(targetTab)}
                  className={`neu-card group flex min-h-[132px] flex-col justify-between gap-4 p-5 text-left transition duration-150 motion-safe:hover:-translate-y-0.5 cursor-pointer ${FOCUS_RING}`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <ArrowRight className="h-4 w-4 text-[var(--text-muted)] transition duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                  </div>
                  <div>
                    <div className="text-base font-extrabold">{title}</div>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">{subtitle}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="neu-card space-y-5 p-6 sm:p-7">
            <div>
              <h3 className="text-lg font-extrabold">What should I do?</h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Choose what is happening right now to get AI-guided advice.
              </p>
            </div>
            <div className="space-y-3">
              {QUICK_ACTIONS.map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => onNavigate("journey")}
                  className={`neu-btn group flex min-h-11 w-full items-center justify-between px-4 py-3.5 text-left cursor-pointer ${FOCUS_RING}`}
                >
                  <span className="text-sm font-semibold">{label}</span>
                  <ArrowRight className="h-4 w-4 text-[var(--accent)] transition duration-150 group-hover:translate-x-0.5" />
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Diary + timeline */}
        <div className="space-y-4 lg:col-span-5">
          <SectionLabel>Logging & Monitoring</SectionLabel>

          <div className="space-y-6">
            {/* Private Incident Diary */}
            <section ref={diaryRef} className="neu-card scroll-mt-6 space-y-5 p-6">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-500/10 text-amber-600">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold">Private Incident Diary</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Record dates, places, and witnesses before reporting to a trusted adult or
                    counselor.
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <Lock className="h-3 w-3" />
                    Saved only on this device. Nothing is uploaded.
                  </p>
                </div>
              </div>

              {!showDiaryForm ? (
                <button
                  type="button"
                  onClick={() => setShowDiaryForm(true)}
                  className={`neu-btn inline-flex min-h-11 items-center gap-1.5 px-4 py-2.5 text-sm font-bold text-amber-600 cursor-pointer ${FOCUS_RING}`}
                >
                  <Plus className="h-4 w-4" />
                  <span>Start New Log</span>
                </button>
              ) : (
                <form onSubmit={handleAddLog} className="space-y-4">
                  <Field id="log-location" label="Where did it happen?">
                    <input
                      id="log-location"
                      ref={locationInputRef}
                      type="text"
                      placeholder="e.g., School hallway, class GC"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      maxLength={120}
                      autoComplete="off"
                      className="w-full bg-transparent text-sm focus:outline-none"
                      required
                    />
                  </Field>
                  <Field id="log-witnesses" label="Witnesses" optional>
                    <input
                      id="log-witnesses"
                      type="text"
                      placeholder="Names of people who saw it"
                      value={witnesses}
                      onChange={(e) => setWitnesses(e.target.value)}
                      maxLength={120}
                      autoComplete="off"
                      className="w-full bg-transparent text-sm focus:outline-none"
                    />
                  </Field>
                  <Field id="log-details" label="What happened?">
                    <textarea
                      id="log-details"
                      rows={3}
                      placeholder="Describe what was said or done"
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      maxLength={1000}
                      className="w-full resize-none bg-transparent text-sm focus:outline-none"
                      required
                    />
                  </Field>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="submit"
                      disabled={!location.trim() || !details.trim()}
                      className={`neu-btn min-h-11 px-5 py-2.5 text-sm font-bold text-[var(--accent)] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
                    >
                      Save Record
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className={`min-h-11 rounded-xl px-4 py-2.5 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary,inherit)] cursor-pointer ${FOCUS_RING}`}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </section>

            {/* Timeline */}
            <section className="neu-card space-y-4 p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold">My Timeline & Reports</h3>
                <span className="rounded-full bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] px-2.5 py-1 text-xs font-bold text-[var(--accent)]">
                  {logs.length} {logs.length === 1 ? "Record" : "Records"}
                </span>
              </div>

              {logs.length === 0 ? (
                <div className="neu-inset flex flex-col items-center gap-2 px-4 py-8 text-center">
                  <ClipboardList className="h-6 w-6 text-[var(--text-muted)]" />
                  <p className="text-sm font-semibold">No records yet</p>
                  <p className="max-w-xs text-xs text-[var(--text-secondary)]">
                    Your saved incident logs will appear here, newest first.
                  </p>
                </div>
              ) : (
                <ul className="max-h-72 space-y-3 overflow-y-auto pr-1">
                  {logs.map((log) => (
                    <li key={log.id} className="neu-inset group space-y-2 p-4">
                      <div className="flex items-start justify-between gap-2">
                        <span className="flex min-w-0 items-center gap-1.5 text-sm font-extrabold">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                          <span className="truncate">{log.location}</span>
                        </span>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold tracking-wide text-emerald-600">
                            {log.status}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDeleteLog(log.id)}
                            aria-label={`Delete record at ${log.location}`}
                            className={`rounded-md p-1 text-[var(--text-muted)] hover:text-rose-500 cursor-pointer ${FOCUS_RING}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="whitespace-pre-line break-words text-sm text-[var(--text-secondary)]">
                        {log.details}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-1 text-xs text-[var(--text-muted)]">
                        <span className="inline-flex min-w-0 items-center gap-1">
                          <Users className="h-3 w-3 shrink-0" />
                          <span className="truncate">Witnesses: {log.witnesses}</span>
                        </span>
                        <time>{log.date}</time>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  disabled={logs.length === 0}
                  className={`neu-btn inline-flex min-h-11 items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-bold cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
                >
                  <Printer className="h-4 w-4 text-[var(--accent)]" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("wall")}
                  className={`neu-btn inline-flex min-h-11 items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-bold text-[var(--accent)] cursor-pointer ${FOCUS_RING}`}
                >
                  <MessageSquareHeart className="h-4 w-4 text-rose-500" />
                  <span>Empathy Wall</span>
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
