import React, { useState, useEffect, useRef } from "react";
import {
  Shield,
  ShieldCheck,
  Lock,
  ArrowRight,
  ChevronRight,
  Ear,
  HeartHandshake,
  Sprout,
  UserCheck,
  Users,
  GraduationCap,
  CheckCircle2,
  ChevronDown,
  Send,
  AlertTriangle,
  ArrowLeft,
  Menu,
  X,
  Hand,
  MessageCircle,
  UserMinus,
  Smartphone,
  Phone,
  Loader2,
  PlayCircle,
  LogOut,
  BookOpen,
  Compass,
  MessageSquareHeart,
  RefreshCw,
  Sparkles,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
const CURRENT_YEAR = new Date().getFullYear();
/* Quick Exit target: a neutral page. replace() keeps this site out of the Back-button history. */
const QUICK_EXIT_URL = "https://www.google.com/search?q=weather+today";

/* ------------------------------------------------------------------ */
/* Design tokens: one place for repeated class strings (DRY)           */
/* ------------------------------------------------------------------ */
const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7372] focus-visible:ring-offset-2 focus-visible:ring-offset-[#eef5f7]";
const BTN_BASE = `ss-press inline-flex items-center justify-center gap-2 rounded-xl font-bold text-sm min-h-11 transition duration-150 ease-out cursor-pointer active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100 ${FOCUS}`;
const BTN_PRIMARY = `${BTN_BASE} px-6 py-3 bg-[#3d7372] text-white shadow-[0_10px_24px_-10px_rgba(61,115,114,0.8)] hover:bg-[#315f5e] active:bg-[#2a5251]`;
const BTN_SECONDARY = `${BTN_BASE} px-6 py-3 bg-white text-[#0e273c] border border-[#0e273c]/15 hover:border-[#3d7372]/50 hover:text-[#3d7372]`;
const CARD = "bg-white rounded-3xl border border-[#0e273c]/[0.06] shadow-[0_18px_40px_-18px_rgba(14,39,60,0.18)]";
const TILE = "grid place-items-center rounded-xl bg-[#dceceb] text-[#2c5e5d] shrink-0";
const TEXT_MUTED = "text-[#4a6070]";

/* Enter animation for pages/steps. Reduced-motion users get an instant swap. */
const MOTION_CSS = `
@keyframes ss-fade-up { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
.ss-enter { animation: ss-fade-up 320ms cubic-bezier(0.2, 0.7, 0.2, 1) both; }
@media (prefers-reduced-motion: reduce) {
  .ss-enter { animation: none; }
  .ss-press, .ss-press * { transition: none !important; transform: none !important; }
}`;

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */
const PATH_DATA = {
  survivor: {
    label: "I’ve been bullied",
    headline: "First, thank you for being here—and please hear this: it was never your fault.",
    intro:
      "Carrying the weight of someone else’s cruelty can make you feel isolated, exhausted, or like you have to shrink yourself just to get through the day. You don't have to carry that alone anymore. You deserve to feel safe, respected, and heard. Let’s walk through ways to protect your peace, heal at your own pace, and find people who are in your corner.",
    steps: [
      {
        title: "Remind yourself of the truth",
        desc: "Bullying reflects the other person's insecurity or need for control—never your worth as a human being.",
      },
      {
        title: "Save evidence before blocking or muting",
        desc: "If it’s happening online or through texts, take clear screenshots with dates, usernames, or links before blocking or muting. Having a record gives you options if you decide to report it later.",
      },
      {
        title: "Let one trusted person in",
        desc: "You don't have to tell everyone. Start with one friend, sibling, teacher, counselor, or family member and simply say, \"I'm going through a hard time and just need someone to listen.\"",
      },
      {
        title: "Protect your digital and physical space",
        desc: "Turn off comments, mute group chats, take breaks from draining apps, and stay near safe people or spaces during breaks and dismissal.",
      },
    ],
    promptLabel:
      "Now that we understand a little more of what you’ve been carrying, how is your heart doing right now?",
    placeholder: "Share your unfiltered truth on our Freedom Wall...",
    prompts: ["Today I felt…", "I wish someone knew…", "Something that helped me was…"],
  },
  bystander: {
    label: "I witnessed bullying",
    headline: "Noticing what happened—and wanting to help—already sets you apart.",
    intro:
      "Witnessing bullying can leave you frozen, unsure what to say, or worried about becoming the next target. You don’t have to put yourself in danger to make a real difference. Small, safe actions from an ally remind the person being targeted that they aren’t invisible—and take away the crowd that bullying feeds on.",
    steps: [
      {
        title: "Use a safe, low-risk distraction",
        desc: "You don’t need to confront anyone aggressively. Walk up to the person being targeted and change the moment—ask about class, borrow a pen, or invite them to walk with you.",
      },
      {
        title: "Refuse to be an audience",
        desc: "Bullying thrives on attention. Don’t laugh, record, forward screenshots, or stay to watch—walking away or changing the subject removes the reward.",
      },
      {
        title: "Check in privately afterward",
        desc: "Even if you froze in the moment, sending a message later like \"Hey, I saw what happened earlier. That wasn’t okay, and I’m here if you want company\" reminds them they aren’t alone.",
      },
      {
        title: "Report it to a trusted adult",
        desc: "Let a guidance counselor, teacher, or moderator know what you witnessed—especially if someone is being threatened or repeatedly targeted.",
      },
    ],
    promptLabel:
      "What did you witness, and how do you want to show up as a safe ally next time?",
    placeholder: "Share your reflection on our Freedom Wall...",
    prompts: ["When I saw it happen, I felt…", "A safe way I can help is…", "I want others to know…"],
  },
  changer: {
    label: "I am a bully",
    headline: "Admitting that takes real honesty—and it means you’re already ready to grow.",
    intro:
      "Sometimes hurting others comes from our own pain, anger, pressure to fit in, or not realizing how deeply our words stick. A past mistake doesn't have to define who you become next. This isn't a place to shame you; it’s a space to understand why it happens, learn how to make things right, and choose a better way forward.",
    steps: [
      {
        title: "Stop the behavior immediately",
        desc: "Don’t repeat the words, jokes, or actions that caused harm—even if others laugh or egg you on. Stopping the behavior is the clearest sign of real change.",
      },
      {
        title: "Notice your triggers and think about impact",
        desc: "Pay attention to what sets it off—anger, stress, wanting attention, or group pressure—and picture how the other person felt afterward. Impact matters more than intent.",
      },
      {
        title: "Make a sincere apology without excuses",
        desc: "Own what you did plainly without saying \"it was just a joke\" or blaming them. Apologizing is about accountability, not forcing a quick fix.",
      },
      {
        title: "Pause and choose a different response",
        desc: "When you feel angry or pressured, step back, take a breath, and walk away from pile-ons or mean group chats before reacting.",
      },
      {
        title: "Ask for guidance and respect boundaries",
        desc: "Talk with a trusted adult or school counselor about what’s behind the behavior, and respect the other person’s space if they need time.",
      },
    ],
    promptLabel:
      "Now that you understand how much bullying hurts, what steps do you want to take to treat others—and yourself—with more kindness?",
    placeholder: "Share your honest reflection on our Freedom Wall...",
    prompts: ["I realized that…", "When I feel triggered, I will…", "I want to make it right by…"],
  },
};

const AUDIENCE_CARDS = [
  { title: "Students Experiencing Bullying", subtitle: "Survivors seeking support", icon: UserCheck },
  { title: "Individuals Who Have Hurt Others", subtitle: "Accountability & growth", icon: HeartHandshake },
  { title: "Bystanders & Peer Allies", subtitle: "Upstanders taking safe action", icon: Users },
  { title: "Educators & Counselors", subtitle: "Trusted support network", icon: GraduationCap },
];

const BULLYING_TYPES = [
  { title: "Physical Bullying", icon: Hand, desc: "Hitting, pushing, tripping, or damaging someone’s personal belongings." },
  { title: "Verbal Bullying", icon: MessageCircle, desc: "Name-calling, insults, teasing, or making cruel jokes at someone’s expense." },
  { title: "Social Bullying", icon: UserMinus, desc: "Leaving someone out on purpose, spreading rumors, or embarrassing them in front of others." },
  { title: "Cyberbullying", icon: Smartphone, desc: "Sending hurtful messages, posting embarrassing photos, or leaving mean comments online and in group chats." },
];

const HOW_IT_WORKS = [
  {
    icon: BookOpen,
    title: "Understand",
    desc: "Learn what bullying looks like and how it quietly affects people.",
  },
  {
    icon: Compass,
    title: "Get guidance",
    desc: "Choose your path and get practical, judgment-free next steps.",
  },
  {
    icon: MessageSquareHeart,
    title: "Share anonymously",
    desc: "Post a reflection to the Freedom Wall. AI checks it for safety first.",
  },
];

const JOURNEY_STEPS = [
  { key: "gate", label: "Understand" },
  { key: "persona", label: "Your path" },
  { key: "action", label: "Take action" },
];

const WALL_FILTERS = [
  { key: "all", label: "All stories" },
  { key: "survivor", label: "Survivors" },
  { key: "bystander", label: "Upstanders" },
  { key: "changer", label: "Choosing to Be Better" },
];

const TRUST_BADGES = [
  { label: "100% Anonymous", icon: Lock },
  { label: "AI-Moderated", icon: ShieldCheck },
  { label: "Free Support", icon: CheckCircle2 },
];

/* ------------------------------------------------------------------ */
/* Small presentational components                                     */
/* ------------------------------------------------------------------ */
function Eyebrow({ children, className = "" }) {
  return (
    <div className={`text-xs font-extrabold uppercase tracking-[0.14em] text-[#3d7372] ${className}`}>
      {children}
    </div>
  );
}

function BackButton({ onClick, children = "Back" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-bold text-[#0e273c] hover:bg-white/70 transition duration-150 active:scale-95 cursor-pointer ${FOCUS}`}
    >
      <ArrowLeft className="w-4 h-4" /> {children}
    </button>
  );
}

function SectionHeading({ eyebrow, title, children, center = false, compact = false }) {
  return (
    <div className={`space-y-3 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2
        className={`font-extrabold tracking-tight text-[#0e273c] text-balance ${
          compact ? "text-3xl leading-tight" : "text-3xl sm:text-4xl"
        }`}
      >
        {title}
      </h2>
      {children && (
        <p className={`leading-relaxed ${compact ? "text-base" : "text-base sm:text-lg"} ${TEXT_MUTED}`}>{children}</p>
      )}
    </div>
  );
}

function NavLink({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "location" : undefined}
      className={`ss-press rounded-lg px-3 py-2 transition duration-150 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3d7372] ${
        active ? "text-[#0e273c] bg-white/80" : "text-[#3b5262] hover:text-[#0e273c] hover:bg-white/60"
      }`}
    >
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* App                                                                 */
/* ------------------------------------------------------------------ */
export default function App() {
  const [view, setView] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const [step, setStep] = useState("gate");
  const [knowsBullying, setKnowsBullying] = useState(null);
  const [persona, setPersona] = useState(null);
  const [openAccordion, setOpenAccordion] = useState(0);

  const [reflection, setReflection] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [wallPosts, setWallPosts] = useState([]);
  const [wallLoading, setWallLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("top");
  const [wallError, setWallError] = useState(false);
  const [wallFilter, setWallFilter] = useState("all");
  const reflectionRef = useRef(null);

  const fetchWall = async () => {
    setWallError(false);
    try {
      const res = await fetch(`${API_URL}/api/stats`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setWallPosts(Array.isArray(data.wall) ? data.wall : []);
    } catch {
      setWallError(true);
    } finally {
      setWallLoading(false);
    }
  };

  const retryWall = () => {
    setWallLoading(true);
    fetchWall();
  };

  const quickExit = () => {
    window.location.replace(QUICK_EXIT_URL);
  };

  const addPrompt = (prompt) => {
    setReflection((prev) => {
      const base = prev.trimEnd();
      return (base ? `${base} ${prompt} ` : `${prompt} `).slice(0, 1000);
    });
    requestAnimationFrame(() => {
      const el = reflectionRef.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    });
  };

  useEffect(() => {
    fetchWall();
  }, []);

  // Scroll-spy: highlight the nav item for the section currently under the header.
  useEffect(() => {
    if (view !== "home") return;
    const ids = ["our-audience", "about-bullying"];
    let frame = 0;
    const update = () => {
      frame = 0;
      const current = ids.filter((id) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top <= 140;
      });
      setActiveSection(current.at(-1) ?? "top");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [view]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const startJourney = () => {
    setView("journey");
    setStep("gate");
    setKnowsBullying(null);
    setPersona(null);
    setAiResult(null);
    setReflection("");
    setErrorMsg("");
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateSection = (targetView, sectionId) => {
    setView(targetView);
    setMobileOpen(false);
    if (targetView === "wall") fetchWall();
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goToStep = (nextStep) => {
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectPersona = async (selectedPersona) => {
    setPersona(selectedPersona);
    setOpenAccordion(0);
    goToStep("action");
    try {
      await fetch(`${API_URL}/api/checkin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          knows_about_bullying: Boolean(knowsBullying),
          persona: selectedPersona,
        }),
      });
    } catch {
      // Non-blocking
    }
  };

  const handleSubmitReflection = async (e) => {
    e.preventDefault();
    if (loadingAI || reflection.trim().length < 3) return;
    setLoadingAI(true);
    setErrorMsg("");

    try {
      const res = await fetch(`${API_URL}/api/reflect`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ persona, message: reflection, publish_to_wall: true }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || "Failed to connect to SafeSpace.");
      }
      const data = await res.json();

      if (!data.is_safe) {
        setErrorMsg(
          `SafeSpace Guardrail: ${data.safety_reason || "Message flagged by safety check."} Please rephrase without real names, usernames, or harmful language.`
        );
      } else {
        setAiResult(data);
        await fetchWall();
        goToStep("final");
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoadingAI(false);
    }
  };

  const activeConfig = persona ? PATH_DATA[persona] : null;
  const journeyIndex = JOURNEY_STEPS.findIndex((s) => s.key === step);

  const wallCounts = {
    all: wallPosts.length,
    survivor: wallPosts.filter((p) => p.persona === "survivor").length,
    bystander: wallPosts.filter((p) => p.persona === "bystander").length,
    changer: wallPosts.filter((p) => p.persona === "changer").length,
  };
  const visiblePosts =
    wallFilter === "all" ? wallPosts : wallPosts.filter((p) => p.persona === wallFilter);

  const NAV_ITEMS = [
    { label: "Home", onClick: () => navigateSection("home"), active: view === "home" && activeSection === "top" },
    { label: "Awareness Video", onClick: () => navigateSection("video"), active: view === "video" },
    {
      label: "Our Audience",
      onClick: () => navigateSection("home", "our-audience"),
      active: view === "home" && activeSection === "our-audience",
    },
    {
      label: "About Bullying",
      onClick: () => navigateSection("home", "about-bullying"),
      active: view === "home" && activeSection === "about-bullying",
    },
  ];

  const HERO_PATHS = [
    { title: "Listen", desc: "Read stories on the Freedom Wall", icon: Ear, onClick: () => navigateSection("wall") },
    { title: "Support", desc: "Guided, judgment-free next steps", icon: HeartHandshake, onClick: startJourney },
    { title: "Heal", desc: "Reflect and share at your pace", icon: Sprout, onClick: startJourney },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#eef5f7] text-[#112432] font-sans antialiased">
      <style>{MOTION_CSS}</style>

      {/* Safety bar: the one message that matters most on every page */}
      <div className="bg-[#0e273c] text-white/90 text-xs sm:text-sm py-2.5 px-4">
        <p className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-center">
          <Phone className="w-3.5 h-3.5 shrink-0 text-amber-300" />
          <span>
            In immediate danger? Go somewhere safe and call <strong className="text-white">911</strong> or tell a
            trusted adult.
          </span>
        </p>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#eef5f7]/85 backdrop-blur-md border-b border-[#0e273c]/[0.07]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigateSection("home")}
            className={`flex items-center gap-2.5 rounded-xl cursor-pointer ${FOCUS}`}
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4a8786] to-[#2f5f5e] text-white grid place-items-center shadow-sm">
              <Shield className="w-5 h-5" />
            </span>
            <span className="font-extrabold text-xl tracking-tight text-[#0e273c]">SafeSpace</span>
          </button>

          <div className="flex items-center gap-2">
            <nav aria-label="Main" className="hidden lg:flex items-center gap-1 text-sm font-semibold">
              {NAV_ITEMS.map((item) => (
                <NavLink key={item.label} active={item.active} onClick={item.onClick}>
                  {item.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => navigateSection("wall")}
                aria-current={view === "wall" ? "page" : undefined}
                className={`${BTN_BASE} ml-3 px-4 py-2 min-h-10 bg-[#0e273c] text-white hover:bg-[#1a3a55]`}
              >
                Freedom Wall
              </button>
            </nav>

            <button
              type="button"
              onClick={quickExit}
              title="Leave this site immediately"
              className={`${BTN_BASE} min-h-10 px-3 lg:ml-1 bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 hover:border-rose-300`}
            >
              <LogOut className="w-4 h-4" />
              <span>Quick Exit</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className={`lg:hidden grid place-items-center w-11 h-11 rounded-xl text-[#0e273c] hover:bg-white/70 ${FOCUS}`}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="ss-enter lg:hidden bg-white border-b border-slate-200 px-5 pb-5 pt-2 space-y-1 text-sm font-semibold text-[#0e273c] shadow-lg"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className={`block w-full text-left px-3 py-3 rounded-xl hover:bg-[#eef5f7] ${FOCUS}`}
              >
                {item.label}
              </button>
            ))}
            <button type="button" onClick={() => navigateSection("wall")} className={`${BTN_PRIMARY} w-full mt-2`}>
              Freedom Wall
            </button>
          </nav>
        )}
      </header>

      {/* FRONT PAGE */}
      {view === "home" && (
        <main className="ss-enter flex-1">
          {/* Hero */}
          <section className="relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_420px_at_90%_-10%,rgba(61,115,114,0.16),transparent_60%),radial-gradient(600px_360px_at_-5%_110%,rgba(245,180,80,0.12),transparent_60%)]"
            />
            <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left */}
              <div className="lg:col-span-7 space-y-7">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/80 border border-[#3d7372]/15 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#3d7372]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3d7372]" />
                  Awareness · Support · Positive Change
                </span>

                <h1 className="isolate text-[2.6rem] sm:text-6xl font-extrabold tracking-[-0.035em] leading-[1.04] text-[#0e273c]">
                  Stand Up. Speak Out.
                  <br />
                  Heal{" "}
                  <span className="relative whitespace-nowrap text-[#3d7372]">
                    Together.
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-2 -bottom-1 h-2 rounded-full bg-amber-300/60 -z-10"
                    />
                  </span>
                </h1>

                <p className="text-lg sm:text-xl text-[#3b5262] leading-relaxed max-w-xl">
                  A safe, anonymous place to understand bullying, find support, and choose a kinder path forward.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button type="button" onClick={startJourney} className={`${BTN_PRIMARY} group`}>
                    <span>Start Your Journey</span>
                    <ArrowRight className="w-4 h-4 transition group-hover:translate-x-0.5" />
                  </button>
                  <button type="button" onClick={() => navigateSection("video")} className={`${BTN_SECONDARY} group`}>
                    <PlayCircle className="w-4 h-4 text-[#3d7372] transition-transform duration-200 group-hover:scale-110" />
                    <span>Watch Awareness Video</span>
                  </button>
                </div>

                <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#3b5262]">
                  {TRUST_BADGES.map(({ label, icon: Icon }) => (
                    <li key={label} className="inline-flex items-center gap-2">
                      <Icon className="w-4 h-4 text-[#3d7372]" />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right: actionable path card */}
              <aside aria-labelledby="hero-card-title" className="lg:col-span-5">
                <div className={`${CARD} p-6 sm:p-7`}>
                  <Eyebrow className="text-[#7a8d9a]">Start where you are</Eyebrow>
                  <h2
                    id="hero-card-title"
                    className="mt-2 text-2xl font-extrabold tracking-tight leading-snug text-[#0e273c] text-balance"
                  >
                    Everyone deserves to feel safe, respected, and heard.
                  </h2>

                  <div className="mt-5 space-y-2">
                    {HERO_PATHS.map(({ title, desc, icon: Icon, onClick }) => (
                      <button
                        key={title}
                        type="button"
                        onClick={onClick}
                        className={`group w-full flex items-center gap-4 rounded-2xl border border-transparent bg-[#f3f8f9] px-4 py-3 text-left transition ss-press duration-200 ease-out hover:bg-white hover:border-[#3d7372]/25 hover:shadow-sm active:scale-[0.98] cursor-pointer ${FOCUS}`}
                      >
                        <span className={`${TILE} w-11 h-11 transition group-hover:bg-[#3d7372] group-hover:text-white`}>
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block font-extrabold text-[#0e273c]">{title}</span>
                          <span className={`block text-sm ${TEXT_MUTED}`}>{desc}</span>
                        </span>
                        <ChevronRight className="w-5 h-5 text-[#9aabb6] transition group-hover:translate-x-0.5 group-hover:text-[#3d7372]" />
                      </button>
                    ))}
                  </div>

                  <p className={`mt-5 pt-4 border-t border-[#0e273c]/[0.07] flex items-start gap-2 text-xs ${TEXT_MUTED}`}>
                    <Lock className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#3d7372]" />
                    No sign-up. Posts are anonymous and checked by AI before they appear.
                  </p>
                </div>
              </aside>
            </div>
          </section>

          {/* How it works */}
          <section aria-labelledby="how-title" className="max-w-6xl mx-auto px-5 sm:px-8 pb-20">
            <div className={`${CARD} p-7 sm:p-10`}>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div className="space-y-2">
                  <Eyebrow>How SafeSpace works</Eyebrow>
                  <h2 id="how-title" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0e273c]">
                    Three gentle steps, at your own pace
                  </h2>
                </div>
                <p className={`text-sm max-w-sm ${TEXT_MUTED}`}>
                  No account, no names. You can stop or come back anytime.
                </p>
              </div>

              <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
                {HOW_IT_WORKS.map(({ icon: Icon, title, desc }, i) => (
                  <li key={title} className="relative flex gap-4 md:flex-col">
                    {i < HOW_IT_WORKS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden md:block absolute top-6 left-16 right-0 h-px bg-gradient-to-r from-[#3d7372]/30 to-transparent"
                      />
                    )}
                    <span className={`${TILE} relative w-12 h-12 rounded-2xl`}>
                      <Icon className="w-6 h-6" />
                      <span className="absolute -top-1.5 -right-1.5 grid place-items-center w-5 h-5 rounded-full bg-[#0e273c] text-white text-[10px] font-extrabold">
                        {i + 1}
                      </span>
                    </span>
                    <div>
                      <h3 className="font-extrabold text-[#0e273c]">{title}</h3>
                      <p className={`mt-1 text-sm leading-relaxed ${TEXT_MUTED}`}>{desc}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8 pt-6 border-t border-[#0e273c]/[0.07] flex flex-col sm:flex-row sm:items-center gap-3">
                <button type="button" onClick={startJourney} className={`${BTN_PRIMARY} group`}>
                  Begin step 1 <ArrowRight className="w-4 h-4 transition group-hover:translate-x-0.5" />
                </button>
                <span className={`text-xs ${TEXT_MUTED}`}>Takes about 5 minutes.</span>
              </div>
            </div>
          </section>

          {/* Our Audience */}
          <section id="our-audience" className="bg-white border-y border-[#0e273c]/[0.06] scroll-mt-20">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 space-y-10">
              <SectionHeading eyebrow="Who we're here for" title="Our Audience" center>
                A safe, supportive space for everyone affected by bullying, seeking to heal or choose a better path.
              </SectionHeading>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {AUDIENCE_CARDS.map(({ title, subtitle, icon: Icon }) => (
                  <button
                    key={title}
                    type="button"
                    onClick={startJourney}
                    className={`group flex flex-col items-start rounded-2xl border border-[#0e273c]/[0.08] bg-[#f7fafb] p-6 text-left transition hover:bg-white ss-press hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] duration-200 ease-out hover:shadow-[0_18px_40px_-18px_rgba(14,39,60,0.25)] hover:border-[#3d7372]/30 cursor-pointer ${FOCUS}`}
                  >
                    <span className={`${TILE} w-12 h-12`}>
                      <Icon className="w-6 h-6" />
                    </span>
                    <h3 className="mt-5 font-extrabold text-base leading-snug text-[#0e273c] lg:min-h-[2.75rem]">{title}</h3>
                    <p className={`mt-1 text-sm ${TEXT_MUTED}`}>{subtitle}</p>
                    <span className="mt-auto pt-4 inline-flex items-center gap-1 text-sm font-bold text-[#3d7372]">
                      Get started <ArrowRight className="w-3.5 h-3.5 transition group-hover:translate-x-0.5" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* About Bullying */}
          <section id="about-bullying" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 scroll-mt-20">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <SectionHeading eyebrow="About Bullying" title="Understanding How Bullying Hurts" compact>
                  Bullying leaves marks no one sees—scars that linger long after the noise fades. At its heart, it is
                  any repeated behavior that makes another person feel unsafe, unwanted, or small.
                </SectionHeading>
              </div>
              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {BULLYING_TYPES.map(({ title, desc, icon: Icon }) => (
                  <article key={title} className={`${CARD} rounded-2xl p-6`}>
                    <span className={`${TILE} w-10 h-10`}>
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="mt-4 font-extrabold text-[#0e273c]">{title}</h3>
                    <p className={`mt-1.5 text-sm leading-relaxed ${TEXT_MUTED}`}>{desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Closing CTA */}
          <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-20">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1a3d57] via-[#0e273c] to-[#0a1d2d] px-7 py-10 sm:px-12 sm:py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div
                aria-hidden="true"
                className="absolute -right-20 -top-20 w-72 h-72 rounded-full border border-white/10 shadow-[0_0_0_40px_rgba(255,255,255,0.03),0_0_0_80px_rgba(255,255,255,0.02)]"
              />
              <div className="relative max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white text-balance">
                  Your story matters. You don’t have to carry it alone.
                </h2>
                <p className="mt-2 text-white/70">Take a few quiet minutes with the guided journey—no account needed.</p>
              </div>
              <button
                type="button"
                onClick={startJourney}
                className={`${BTN_BASE} relative px-6 py-3 bg-white text-[#0e273c] hover:bg-[#dceceb] shrink-0 focus-visible:ring-offset-[#0e273c]`}
              >
                Start Your Journey <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        </main>
      )}

      {/* AWARENESS VIDEO */}
      {view === "video" && (
        <main className="ss-enter flex-1 w-full max-w-4xl mx-auto px-5 sm:px-8 py-12 space-y-6">
          <BackButton onClick={() => navigateSection("home")}>Back to Home</BackButton>

          <div className={`${CARD} p-7 sm:p-9 space-y-6`}>
            <div className="space-y-2">
              <Eyebrow>Anti-Bullying Alliance • Awareness Video</Eyebrow>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0e273c] text-balance">
                Understanding Bullying as a Group Behaviour
              </h1>
              <p className={`text-base leading-relaxed ${TEXT_MUTED}`}>
                Bullying rarely involves just two people—discover the group roles involved and how positive choices can
                help stop it.
              </p>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-[#0e273c] aspect-video shadow-md">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube-nocookie.com/embed/XcPzUW2GaiY?autoplay=1&mute=1&loop=1&playlist=XcPzUW2GaiY&rel=0"
                title="Understanding bullying as a group behaviour - Subtitled"
                allow="autoplay; encrypted-media; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="pt-4 border-t border-[#0e273c]/[0.07] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className={`text-sm ${TEXT_MUTED}`}>
                Video starts muted for browser autoplay—click the speaker icon inside the player to turn on sound.
              </p>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={startJourney} className={`${BTN_PRIMARY} group`}>
                  Start Your Journey <ArrowRight className="w-4 h-4 transition group-hover:translate-x-0.5" />
                </button>
                <button type="button" onClick={() => navigateSection("wall")} className={BTN_SECONDARY}>
                  Freedom Wall
                </button>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* FREEDOM WALL */}
      {view === "wall" && (
        <main className="ss-enter flex-1 w-full max-w-5xl mx-auto px-5 sm:px-8 py-12 space-y-8">
          <div className={`${CARD} p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5`}>
            <div>
              <Eyebrow>100% Anonymous • AI-Moderated</Eyebrow>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0e273c] mt-2 flex items-center gap-3">
                Freedom Wall
                {!wallLoading && !wallError && wallPosts.length > 0 && (
                  <span className="rounded-full bg-[#dceceb] px-2.5 py-0.5 text-sm font-bold text-[#2c5e5d] tabular-nums">
                    {wallPosts.length}
                  </span>
                )}
              </h1>
              <p className={`mt-2 ${TEXT_MUTED}`}>
                Share your unfiltered truth, read the real experiences of others, and break the silence.
              </p>
            </div>
            <button type="button" onClick={startJourney} className={`${BTN_PRIMARY} shrink-0`}>
              <Send className="w-4 h-4" /> Share Your Truth
            </button>
          </div>

          {wallLoading ? (
            <div className="grid sm:grid-cols-2 gap-5" aria-busy="true" aria-label="Loading posts">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className={`${CARD} rounded-2xl p-6 space-y-3 animate-pulse`}>
                  <div className="h-3 rounded bg-slate-200 w-full" />
                  <div className="h-3 rounded bg-slate-200 w-5/6" />
                  <div className="h-3 rounded bg-slate-200 w-2/3" />
                  <div className="h-2.5 rounded bg-slate-100 w-24 mt-4" />
                </div>
              ))}
            </div>
          ) : wallError ? (
            <div role="alert" className={`${CARD} p-10 text-center space-y-3`}>
              <span className="grid place-items-center w-12 h-12 mx-auto rounded-xl bg-rose-50 text-rose-600">
                <AlertTriangle className="w-6 h-6" />
              </span>
              <p className="font-extrabold text-[#0e273c]">We couldn’t load the wall right now</p>
              <p className={`text-sm ${TEXT_MUTED}`}>Check your connection and try again in a moment.</p>
              <button type="button" onClick={retryWall} className={`${BTN_SECONDARY} mt-2`}>
                <RefreshCw className="w-4 h-4" /> Try again
              </button>
            </div>
          ) : wallPosts.length > 0 ? (
            <div className="space-y-5">
              <div role="group" aria-label="Filter stories" className="flex flex-wrap gap-2">
                {WALL_FILTERS.map(({ key, label }) => {
                  const selected = wallFilter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setWallFilter(key)}
                      className={`${BTN_BASE} min-h-10 px-4 rounded-full ${
                        selected
                          ? "bg-[#0e273c] text-white"
                          : "bg-white text-[#3b5262] border border-[#0e273c]/10 hover:border-[#3d7372]/40 hover:text-[#0e273c]"
                      }`}
                    >
                      {label}
                      <span
                        className={`rounded-full px-1.5 text-xs tabular-nums ${
                          selected ? "bg-white/15 text-white" : "bg-[#eef5f7] text-[#4a6070]"
                        }`}
                      >
                        {wallCounts[key]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {visiblePosts.length === 0 ? (
                <p className={`${CARD} rounded-2xl p-8 text-center text-sm ${TEXT_MUTED}`}>
                  No stories in this category yet.
                </p>
              ) : (
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
                  {visiblePosts.map((item) => {
                    const isChanger = item.persona === "changer";
                    const isBystander = item.persona === "bystander";
                    return (
                      <figure
                        key={item.id}
                        className={`ss-enter ${CARD} rounded-2xl p-6 mb-5 break-inside-avoid flex flex-col gap-5 transition hover:shadow-[0_22px_44px_-18px_rgba(14,39,60,0.28)]`}
                      >
                        <span aria-hidden="true" className="text-4xl leading-none font-serif text-[#3d7372]/30 -mb-4">
                          “
                        </span>
                        <blockquote className="text-base text-[#1e3545] leading-relaxed break-words whitespace-pre-line">
                          {item.message}
                        </blockquote>
                        <figcaption>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider ${
                              isChanger
                                ? "bg-amber-50 text-amber-700"
                                : isBystander
                                ? "bg-sky-50 text-sky-700"
                                : "bg-[#dceceb] text-[#2c5e5d]"
                            }`}
                          >
                            {isChanger ? (
                              <Sprout className="w-3 h-3" />
                            ) : isBystander ? (
                              <Users className="w-3 h-3" />
                            ) : (
                              <HeartHandshake className="w-3 h-3" />
                            )}
                            {isChanger
                              ? "Choosing to Be Better"
                              : isBystander
                              ? "Upstander Ally"
                              : "Survivor"}
                          </span>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className={`${CARD} p-10 text-center space-y-3`}>
              <span className={`${TILE} w-12 h-12 mx-auto`}>
                <MessageCircle className="w-6 h-6" />
              </span>
              <p className="font-extrabold text-[#0e273c]">No reflections posted yet</p>
              <p className={`text-sm ${TEXT_MUTED}`}>Start your journey to share the first message.</p>
              <button type="button" onClick={startJourney} className={`${BTN_PRIMARY} mt-2`}>
                Start Your Journey
              </button>
            </div>
          )}
        </main>
      )}

      {/* GUIDED JOURNEY */}
      {view === "journey" && (
        <main className="ss-enter flex-1 w-full max-w-3xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
          {/* Progress */}
          {step !== "final" && (
            <ol aria-label="Journey progress" className="mb-8 grid grid-cols-3 gap-2">
              {JOURNEY_STEPS.map(({ key, label }, i) => {
                const done = i < journeyIndex;
                const current = i === journeyIndex;
                return (
                  <li key={key} aria-current={current ? "step" : undefined} className="space-y-2">
                    <span
                      className={`block h-1.5 rounded-full transition-colors duration-500 ${
                        i <= journeyIndex ? "bg-[#3d7372]" : "bg-[#0e273c]/10"
                      }`}
                    />
                    <span
                      className={`flex items-center gap-1.5 text-xs font-bold ${
                        current ? "text-[#0e273c]" : done ? "text-[#3d7372]" : "text-[#8a9ba7]"
                      }`}
                    >
                      {done && <CheckCircle2 className="w-3.5 h-3.5" />}
                      {label}
                    </span>
                  </li>
                );
              })}
            </ol>
          )}

          {/* STEP 1: DO YOU KNOW ABOUT BULLYING? */}
          {step === "gate" && (
            <div className="ss-enter space-y-6">
              <BackButton onClick={() => navigateSection("home")}>Home</BackButton>

              <div className={`${CARD} p-7 sm:p-9 space-y-3`}>
                <Eyebrow>Step 1 of 3</Eyebrow>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0e273c]">
                  Do you know about bullying?
                </h1>
                <p className={`text-base leading-relaxed ${TEXT_MUTED}`}>
                  An interactive website designed to support people who have experienced bullying and help those who
                  bully change their behavior.
                </p>
              </div>

              {knowsBullying === null ? (
                <div className="ss-enter grid sm:grid-cols-2 gap-4">
                  {[
                    { value: true, title: "Yes", desc: "I know how deeply bullying can hurt." },
                    { value: false, title: "No", desc: "Tell me more about bullying and how it affects people." },
                  ].map((opt) => (
                    <button
                      key={opt.title}
                      type="button"
                      onClick={() => setKnowsBullying(opt.value)}
                      className={`group flex flex-col ${CARD} rounded-2xl p-6 text-left transition hover:border-[#3d7372]/40 ss-press hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] duration-200 ease-out cursor-pointer ${FOCUS}`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="text-xl font-extrabold text-[#3d7372]">{opt.title}</span>
                        <ChevronRight className="w-5 h-5 text-[#9aabb6] group-hover:text-[#3d7372]" />
                      </div>
                      <p className={`mt-1 text-sm ${TEXT_MUTED}`}>{opt.desc}</p>
                    </button>
                  ))}
                </div>
              ) : (
                <div className={`ss-enter ${CARD} p-7 sm:p-9 space-y-6`}>
                  {knowsBullying ? (
                    <div className="space-y-4 text-base text-[#1e3545] leading-relaxed">
                      <p className="font-bold text-[#3d7372]">
                        Then you know how deeply it can hurt—and how lonely it can make someone feel.
                      </p>
                      <p>
                        Maybe you’ve carried the weight of someone else’s cruelty, or maybe you’re carrying the guilt of
                        hurting someone yourself. Whatever brought you here,{" "}
                        <strong className="text-[#0e273c]">your feelings are valid</strong>, and you don't have to carry
                        them alone. Let’s take the next step toward healing, understanding, and making sure no one has to
                        go through this by themselves.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4 text-base text-[#1e3545] leading-relaxed">
                      <p className="font-bold text-[#3d7372]">That’s completely okay—none of us are born knowing everything.</p>
                      <p>
                        Bullying is a widespread, serious issue affecting roughly{" "}
                        <strong className="text-[#0e273c]">1 in 3 students globally</strong> (about 32% of youth aged
                        13–15 experience bullying at school in a given month, according to UNESCO). In the Philippines,
                        international assessments (PISA) consistently show some of the highest reported school bullying
                        rates in the world, with roughly 1 in 3 Filipino students reporting being bullied at school.
                      </p>
                      <p>
                        Bullying isn't always loud or easy to spot. At its heart, it’s any repeated behavior that makes
                        another person feel unsafe, unwanted, or small and it can happen in a few different ways:
                      </p>
                      <div className="grid sm:grid-cols-2 gap-3 pt-1">
                        {BULLYING_TYPES.map(({ title, desc, icon: Icon }) => (
                          <div key={title} className="flex gap-3 rounded-2xl bg-[#f3f8f9] p-4 border border-[#dceceb]">
                            <Icon className="w-5 h-5 shrink-0 text-[#3d7372] mt-0.5" />
                            <div>
                              <div className="font-bold text-[#0e273c] text-sm">{title}</div>
                              <div className={`text-sm mt-0.5 ${TEXT_MUTED}`}>{desc}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <p className={`text-sm pt-1 ${TEXT_MUTED}`}>
                        Take a moment to explore how these affect real people because understanding is the first step
                        toward caring.
                      </p>
                    </div>
                  )}

                  <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                    <button type="button" onClick={() => setKnowsBullying(null)} className={BTN_SECONDARY}>
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button type="button" onClick={() => goToStep("persona")} className={`${BTN_PRIMARY} sm:flex-1`}>
                      Continue <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: WHO ARE YOU? */}
          {step === "persona" && (
            <div className="ss-enter space-y-6">
              <BackButton onClick={() => goToStep("gate")} />

              <div className={`${CARD} p-7 sm:p-8`}>
                <Eyebrow>Step 2 of 3</Eyebrow>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0e273c]">Who are you?</h2>
                <p className={`mt-1 ${TEXT_MUTED}`}>Choose the path that speaks to your truth.</p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  {
                    key: "survivor",
                    icon: UserCheck,
                    title: "I’ve been bullied",
                    desc: "Protect your peace, heal at your own pace, and find people who are in your corner.",
                  },
                  {
                    key: "bystander",
                    icon: Users,
                    title: "I witnessed bullying",
                    desc: "Learn safe, low-risk ways to stand with someone without putting yourself in harm’s way.",
                  },
                  {
                    key: "changer",
                    icon: Sprout,
                    title: "I am a bully",
                    desc: "A space without shame—understand why it happens, make things right, and choose a better path.",
                  },
                ].map(({ key, icon: Icon, title, desc }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleSelectPersona(key)}
                    className={`group flex flex-col items-start ${CARD} p-6 text-left transition hover:border-[#3d7372]/40 ss-press hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] duration-200 ease-out cursor-pointer ${FOCUS}`}
                  >
                    <span className={`${TILE} w-12 h-12 rounded-2xl transition group-hover:bg-[#3d7372] group-hover:text-white`}>
                      <Icon className="w-6 h-6" />
                    </span>
                    <div className="mt-5 font-extrabold text-lg text-[#0e273c]">{title}</div>
                    <p className={`mt-2 text-sm leading-relaxed ${TEXT_MUTED}`}>{desc}</p>
                    <span className="mt-auto pt-5 inline-flex items-center gap-1 text-sm font-bold text-[#3d7372]">
                      Choose this path <ArrowRight className="w-3.5 h-3.5 transition group-hover:translate-x-0.5" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: WHAT SHOULD I DO? + FREEDOM WALL INPUT */}
          {step === "action" && activeConfig && (
            <div className="ss-enter space-y-6">
              <BackButton onClick={() => goToStep("persona")} />

              <div className={`${CARD} p-7 sm:p-8 space-y-3`}>
                <Eyebrow>Step 3 of 3 · {activeConfig.label}</Eyebrow>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0e273c] leading-snug text-balance">
                  {activeConfig.headline}
                </h2>
                <p className={`text-base leading-relaxed ${TEXT_MUTED}`}>{activeConfig.intro}</p>
              </div>

              <section aria-labelledby="what-to-do" className="space-y-3">
                <h3 id="what-to-do" className="px-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#3d7372]">
                  What should I do?
                </h3>
                {activeConfig.steps.map((item, idx) => {
                  const isOpen = openAccordion === idx;
                  const panelId = `step-panel-${idx}`;
                  return (
                    <div
                      key={item.title}
                      className={`bg-white rounded-2xl border overflow-hidden transition-colors ${
                        isOpen ? "border-[#3d7372]/40 shadow-sm" : "border-[#0e273c]/[0.08]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenAccordion(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className={`w-full px-5 py-4 flex items-center gap-4 text-left font-bold text-[#0e273c] transition-colors hover:bg-[#f7fafb] active:bg-[#eef5f7] cursor-pointer ${FOCUS} focus-visible:ring-inset`}
                      >
                        <span
                          className={`grid place-items-center w-8 h-8 rounded-full text-sm font-extrabold shrink-0 transition-colors ${
                            isOpen ? "bg-[#3d7372] text-white" : "bg-[#dceceb] text-[#2c5e5d]"
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span className="flex-1">{item.title}</span>
                        <ChevronDown
                          className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-[#3d7372]" : "text-slate-400"}`}
                        />
                      </button>
                      <div
                        id={panelId}
                        role="region"
                        aria-hidden={!isOpen}
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className={`pl-[4.25rem] pr-6 pb-5 text-sm sm:text-base leading-relaxed ${TEXT_MUTED}`}>
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </section>

              <form onSubmit={handleSubmitReflection} className={`${CARD} p-7 sm:p-8 space-y-5`}>
                <Eyebrow>Freedom Wall</Eyebrow>
                <label htmlFor="reflection" className="block text-lg font-bold text-[#0e273c] leading-snug">
                  {activeConfig.promptLabel}
                </label>

                <div className="flex flex-wrap items-center gap-2">
                  <span className={`inline-flex items-center gap-1 text-xs font-semibold ${TEXT_MUTED}`}>
                    <Sparkles className="w-3.5 h-3.5 text-[#3d7372]" /> Need a start?
                  </span>
                  {activeConfig.prompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => addPrompt(prompt)}
                      className={`ss-press rounded-full border border-[#3d7372]/25 bg-[#f3f8f9] px-3 py-1.5 text-xs font-semibold text-[#2c5e5d] transition duration-150 hover:bg-[#dceceb] active:scale-95 cursor-pointer ${FOCUS}`}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                <div>
                  <textarea
                    ref={reflectionRef}
                    id="reflection"
                    rows={5}
                    required
                    maxLength={1000}
                    value={reflection}
                    onChange={(e) => setReflection(e.target.value)}
                    placeholder={activeConfig.placeholder}
                    aria-describedby="reflection-hint"
                    className="w-full rounded-2xl bg-[#f3f8f9] border border-[#dceceb] p-4 text-base text-[#0e273c] placeholder:text-[#8a9ba7] focus:outline-none focus:bg-white focus:border-[#3d7372] focus:ring-4 focus:ring-[#3d7372]/10 resize-none transition"
                  />
                  <div id="reflection-hint" className={`mt-2 flex justify-between gap-4 text-xs ${TEXT_MUTED}`}>
                    <span className="inline-flex items-center gap-1.5">
                      <Lock className="w-3 h-3" /> Anonymous. Please don’t include real names, handles, or school details.
                    </span>
                    <span className={`tabular-nums ${reflection.length > 900 ? "font-bold text-amber-700" : ""}`}>
                      {reflection.length}/1000
                    </span>
                  </div>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm"
                  >
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loadingAI || reflection.trim().length < 3}
                  className={`${BTN_PRIMARY} w-full py-3.5`}
                >
                  {loadingAI ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Posting to Freedom Wall...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Post to Freedom Wall</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

          {/* FINAL */}
          {step === "final" && aiResult && (
            <div className="ss-enter space-y-6">
              <div className={`${CARD} p-7 sm:p-8 space-y-3 border-l-4 border-l-[#3d7372]`}>
                <div className="flex items-center gap-2 text-[#3d7372] font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>A Note For You</span>
                </div>
                <p className="text-lg text-[#1e3545] leading-relaxed">{aiResult.empathy_response}</p>
                {aiResult.ethical_principle && (
                  <p className={`pt-2 border-t border-[#0e273c]/[0.07] text-xs sm:text-sm ${TEXT_MUTED}`}>
                    <strong className="text-[#0e273c]">Reflection principle:</strong> {aiResult.ethical_principle}
                  </p>
                )}
              </div>

              <div className={`${CARD} p-6 sm:p-7 flex flex-col sm:flex-row gap-4 sm:items-center`}>
                <span className="grid place-items-center w-12 h-12 shrink-0 rounded-2xl bg-rose-50 text-rose-600">
                  <Phone className="w-6 h-6" />
                </span>
                <div className="flex-1">
                  <h3 className="font-extrabold text-[#0e273c]">Need to talk to someone right now?</h3>
                  <p className={`mt-1 text-sm leading-relaxed ${TEXT_MUTED}`}>
                    Call the NCMH Crisis Hotline at <strong className="text-[#0e273c]">1553</strong> (toll-free) or{" "}
                    <strong className="text-[#0e273c]">911</strong> for emergencies. Your school guidance counselor is
                    also there for you.
                  </p>
                </div>
              </div>

              <div className={`${CARD} p-8 sm:p-10 text-center space-y-4`}>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0e273c] text-balance">
                  Thank you for trusting us with who you really are.
                </h3>
                <p className={`max-w-xl mx-auto leading-relaxed ${TEXT_MUTED}`}>
                  Opening up about your thoughts and experiences takes courage, and we’re grateful you’re here.
                  Everything you’ve shared is safe with us.
                </p>
                <div className="pt-3 flex flex-col sm:flex-row justify-center gap-3">
                  <button type="button" onClick={() => navigateSection("wall")} className={BTN_PRIMARY}>
                    <Users className="w-4 h-4" /> View Freedom Wall
                  </button>
                  <button type="button" onClick={() => navigateSection("home")} className={BTN_SECONDARY}>
                    Back to Home
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* Footer */}
      <footer className="mt-auto bg-[#0e273c] text-white/70">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm">
          <div className="flex items-center gap-2.5 text-white">
            <Shield className="w-5 h-5 text-[#8cc5c3]" />
            <span className="font-extrabold">SafeSpace</span>
            <span className="text-white/50">· Stand Up. Speak Out. Heal Together.</span>
          </div>
          <p className="text-xs text-white/50 max-w-sm">
            An educational support space—not a counseling or emergency service. In danger? Call 911.
          </p>
        </div>

        {/* Copyright bar */}
        <div className="border-t border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-white/45">
            <p>
              © {CURRENT_YEAR} <span className="font-semibold text-white/70">SafeSpace</span>. All rights reserved.
            </p>
            <p>Made with care for every student who needs to be heard.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}