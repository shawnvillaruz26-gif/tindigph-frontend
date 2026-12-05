import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  HeartHandshake,
  Eye,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Send,
  Users,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Download,
  Sun,
  Moon,
  Plus,
  MessageSquareHeart,
  BarChart3,
  Compass,
  Menu,
  X,
  Home as HomeIcon,
} from "lucide-react";
import Home from "./Home";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const PATH_DATA = {
  survivor: {
    label: "I've been hurt or bullied",
    tag: "Survivor Path",
    badgeTitle: "TINDIG PH SURVIVOR & HEALER",
    pledgeQuote: "I choose healing, self-worth, and breaking the silence.",
    accentHex: "#10b981",
    headline: "First, thank you for being here—and please hear this: it was never your fault.",
    intro:
      "Carrying the weight of someone else's cruelty can make you feel isolated, exhausted, or like you have to shrink yourself just to get through the day. You deserve to feel safe, respected, and heard.",
    stepsTitle: "WHAT SHOULD I DO?",
    steps: [
      {
        title: "Separate their cruelty from your worth",
        desc: "Bullying reflects the other person's insecurity or need for control—never your value as a human being.",
      },
      {
        title: "Keep a private record",
        desc: "If it's happening online or through texts, take screenshots and save dates before blocking or muting. Having proof gives you power.",
      },
      {
        title: "Let one trusted person in",
        desc: "Start with one friend, sibling, teacher, or counselor and simply say: 'I'm going through a hard time and just need someone to listen.'",
      },
      {
        title: "Protect your digital space",
        desc: "Turn off comments, mute toxic group chats, or take a break from apps that drain your peace.",
      },
    ],
    promptLabel: "Now that you're in a safe corner, how is your heart doing right now?",
    placeholder: "Share what you've been carrying... (No real names, completely anonymous)",
  },
  bystander: {
    label: "I've seen it happen to others",
    tag: "Upstander Path",
    badgeTitle: "CERTIFIED TINDIG PH UPSTANDER",
    pledgeQuote: "I refuse to be a silent audience. I choose empathy over apathy.",
    accentHex: "#0ea5e9",
    headline: "Noticing what’s wrong is the first step toward stopping it.",
    intro:
      "Most bullying continues not because everyone is cruel, but because good people freeze or feel unsure how to step in safely. Small, quiet actions shift the whole room.",
    stepsTitle: "WHAT CAN I DO SAFELY?",
    steps: [
      {
        title: "Use a low-risk distraction",
        desc: "Walk up to the targeted person and ask a random question ('Hey, do you know what room our next class is in?') to pull them out of the situation.",
      },
      {
        title: "Refuse to be an audience",
        desc: "Bullying thrives on attention. Don't laugh, don't react with emojis, and don't forward screenshots—walking away takes away their power.",
      },
      {
        title: "Check in privately afterward",
        desc: "Even if you froze in the moment, send a DM later: 'Hey, I saw what happened earlier. That wasn't okay, and I'm here if you want to sit together.'",
      },
      {
        title: "Report it safely",
        desc: "Let a trusted adult, moderator, or school counselor know what you witnessed, especially if someone is in danger.",
      },
    ],
    promptLabel: "The next time I see someone being targeted, one small action I commit to taking is...",
    placeholder: "Write your Upstander commitment...",
  },
  changer: {
    label: "I've hurt someone and want to change",
    tag: "Accountability Path",
    badgeTitle: "TINDIG PH ACCOUNTABILITY ALLY",
    pledgeQuote: "Real strength is owning my mistakes and choosing respect.",
    accentHex: "#f59e0b",
    headline: "Admitting that takes real honesty—and it means you're already ready to grow.",
    intro:
      "Sometimes hurting others comes from our own unspoken pain, anger, pressure to fit in, or not realizing how deeply our words stick. A past mistake doesn't define who you become next.",
    stepsTitle: "HOW DO I MAKE THINGS RIGHT?",
    steps: [
      {
        title: "Pause before you post or speak",
        desc: "Before hitting send or joking at someone's expense, ask: 'Would I want this said about someone I love—or about me on my worst day?'",
      },
      {
        title: "Own the impact without excuses",
        desc: "Drop the 'I was just joking' or 'You're too sensitive.' Real accountability sounds like: 'What I did was wrong, and I'm sorry for hurting you.'",
      },
      {
        title: "Respect their boundaries",
        desc: "Give the person space. An apology is about taking responsibility, not demanding instant forgiveness.",
      },
      {
        title: "Delete and stop the spread",
        desc: "If you shared a meme, screenshot, or rumor, delete it immediately and tell others in the group chat to drop it too.",
      },
    ],
    promptLabel:
      "Now that you understand how much bullying hurts, what step will you take to treat others—and yourself—with more kindness?",
    placeholder: "Share your honest reflection or step toward repair...",
  },
};

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    if (ctx.measureText(testLine).width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[n] + " ";
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currentY);
  return currentY;
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  const [step, setStep] = useState("gate");
  const [knowsBullying, setKnowsBullying] = useState(null);
  const [persona, setPersona] = useState(null);
  const [openAccordion, setOpenAccordion] = useState(0);

  const [reflection, setReflection] = useState("");
  const [publishToWall, setPublishToWall] = useState(true);
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [darkMode]);

  const fetchStats = async () => {
    try {
      const res = await fetch(`${API_URL}/api/stats`);
      if (res.ok) setStats(await res.json());
    } catch {
      // Non-blocking
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const resetSession = () => {
    setActiveTab("journey");
    setStep("gate");
    setKnowsBullying(null);
    setPersona(null);
    setAiResult(null);
    setReflection("");
    setErrorMsg("");
    setMobileMenuOpen(false);
  };

  const handleSelectPersona = async (selectedPersona) => {
    setPersona(selectedPersona);
    setStep("action");
    try {
      await fetch(`${API_URL}/api/checkin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          knows_about_bullying: Boolean(knowsBullying),
          persona: selectedPersona,
        }),
      });
      fetchStats();
    } catch {
      // Non-blocking
    }
  };

  const handleSubmitReflection = async (e) => {
    e.preventDefault();
    if (reflection.trim().length < 3) return;
    setLoadingAI(true);
    setErrorMsg("");

    try {
      const res = await fetch(`${API_URL}/api/reflect`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          persona,
          message: reflection,
          publish_to_wall: publishToWall,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || "Failed to connect to Tindig PH AI.");
      }
      const data = await res.json();

      if (!data.is_safe) {
        setErrorMsg(
          `Tindig PH Guardrail: ${data.safety_reason} Please rephrase without hate speech or real names.`
        );
      } else {
        setAiResult(data);
        await fetchStats();
        setStep("final");
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoadingAI(false);
    }
  };

  const handleDownloadPledgeCard = () => {
    if (!persona) return;
    const cfg = PATH_DATA[persona];
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");

    const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
    grad.addColorStop(0, darkMode ? "#171717" : "#0f172a");
    grad.addColorStop(1, darkMode ? "#262626" : "#1e293b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1350);

    ctx.strokeStyle = cfg.accentHex;
    ctx.lineWidth = 8;
    ctx.strokeRect(56, 56, 968, 1238);

    ctx.fillStyle = "#2dd4bf";
    ctx.font = "bold 36px system-ui, sans-serif";
    ctx.fillText("TINDIG PH • ANTI-BULLYING CAMPAIGN", 110, 150);

    ctx.fillStyle = cfg.accentHex;
    ctx.font = "bold 28px system-ui, sans-serif";
    ctx.fillText(cfg.badgeTitle, 110, 230);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 62px system-ui, sans-serif";
    const lastY = wrapCanvasText(ctx, `"${cfg.pledgeQuote}"`, 110, 380, 860, 82);

    if (aiResult?.ethical_principle) {
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "italic 30px system-ui, sans-serif";
      wrapCanvasText(ctx, aiResult.ethical_principle, 110, lastY + 110, 860, 44);
    }

    ctx.fillStyle = "#94a3b8";
    ctx.font = "26px system-ui, sans-serif";
    ctx.fillText("Tumindig laban sa bullying • Choose empathy over silence", 110, 1180);
    ctx.fillStyle = "#2dd4bf";
    ctx.font = "bold 28px system-ui, sans-serif";
    ctx.fillText("#TindigPH  #StopBullying  #EthicsHackathon", 110, 1230);

    const link = document.createElement("a");
    link.download = `TindigPH-Pledge-${persona}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const activeConfig = persona ? PATH_DATA[persona] : null;

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between px-5 py-4 neu-sidebar sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
            className="w-10 h-10 neu-btn flex items-center justify-center text-[var(--accent)]"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <span className="font-extrabold text-lg tracking-tight">
            <span className="text-[var(--accent)]">Tindig</span> PH
          </span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="w-10 h-10 neu-btn flex items-center justify-center"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Left Neumorphic Sidebar */}
      <aside
        className={`${
          mobileMenuOpen ? "fixed inset-0 z-20 pt-20" : "hidden"
        } md:flex md:w-72 md:shrink-0 md:sticky md:top-0 md:h-screen flex-col justify-between p-6 neu-sidebar overflow-y-auto`}
      >
        <div className="space-y-7">
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="w-11 h-11 neu-btn flex items-center justify-center text-[var(--accent)] cursor-pointer"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <div>
              <div className="flex items-center gap-1.5 font-extrabold text-xl tracking-tight leading-none">
                <span className="text-[var(--accent)]">Tindig</span>
                <span>PH</span>
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mt-1">
                Anti-Bullying Hub
              </div>
            </div>
          </div>

          <button
            onClick={resetSession}
            className="w-full py-3.5 px-5 neu-btn font-bold text-sm text-[var(--accent)] flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Reflection</span>
          </button>

          <div className="space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-widest text-[var(--text-muted)] text-center">
              Menu
            </div>
            <nav className="space-y-2.5">
              <button
                onClick={() => {
                  setActiveTab("home");
                  setMobileMenuOpen(false);
                }}
                className={`w-full py-3 px-4 rounded-2xl text-sm font-semibold flex items-center gap-3 transition cursor-pointer ${
                  activeTab === "home" ? "neu-btn-active text-[var(--accent)]" : "hover:opacity-80"
                }`}
              >
                <HomeIcon className="w-4 h-4 text-[var(--accent)]" />
                <span>Home</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab("journey");
                  setMobileMenuOpen(false);
                }}
                className={`w-full py-3 px-4 rounded-2xl text-sm font-semibold flex items-center gap-3 transition cursor-pointer ${
                  activeTab === "journey" ? "neu-btn-active text-[var(--accent)]" : "hover:opacity-80"
                }`}
              >
                <Compass className="w-4 h-4 text-[var(--accent)]" />
                <span>Guided Journey</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab("wall");
                  fetchStats();
                  setMobileMenuOpen(false);
                }}
                className={`w-full py-3 px-4 rounded-2xl text-sm font-semibold flex items-center gap-3 transition cursor-pointer ${
                  activeTab === "wall" ? "neu-btn-active text-[var(--accent)]" : "hover:opacity-80"
                }`}
              >
                <MessageSquareHeart className="w-4 h-4 text-rose-500" />
                <span>Empathy Wall</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab("pulse");
                  fetchStats();
                  setMobileMenuOpen(false);
                }}
                className={`w-full py-3 px-4 rounded-2xl text-sm font-semibold flex items-center gap-3 transition cursor-pointer ${
                  activeTab === "pulse" ? "neu-btn-active text-[var(--accent)]" : "hover:opacity-80"
                }`}
              >
                <BarChart3 className="w-4 h-4 text-amber-500" />
                <span>Campaign Pulse</span>
              </button>
            </nav>
          </div>

          <div className="space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-widest text-[var(--text-muted)] text-center">
              Advocacy
            </div>
            <div className="py-3 px-4 neu-btn text-xs font-bold text-center text-[var(--accent)] flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Stand Against Bullying</span>
            </div>
          </div>
        </div>

        <div className="space-y-3 pt-6">
          <div className="text-[11px] font-bold uppercase tracking-widest text-[var(--text-muted)] text-center">
            AI Guardian
          </div>
          <div className="py-2.5 px-4 neu-inset text-xs font-semibold text-center text-[var(--text-secondary)]">
            Gemini 3.6 Flash • Active
          </div>
          {stats && (
            <div className="py-3 px-4 neu-btn flex items-center justify-between text-xs font-semibold">
              <span className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center font-bold">
                  T
                </span>
                <span>{stats.metrics.total_checkins} Check-ins</span>
              </span>
              <span className="text-[var(--accent)]">Live</span>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-5 sm:px-10 py-8 sm:py-12">
        {/* TAB 0: HOME DASHBOARD */}
        {activeTab === "home" && (
          <Home
            onNavigate={(tab) => {
              setActiveTab(tab);
              if (tab === "wall" || tab === "pulse") fetchStats();
            }}
          />
        )}

        {/* TAB 2: PUBLIC EMPATHY WALL */}
        {activeTab === "wall" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="neu-card p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                Community Support • AI Moderated
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">Tindig PH Empathy Wall</h1>
              <p className="text-sm text-[var(--text-secondary)] mt-2">
                Real, anonymous reflections and commitments from students choosing empathy over bullying.
              </p>
            </div>

            {stats && stats.wall.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-5">
                {stats.wall.map((item) => (
                  <div key={item.id} className="neu-card p-6 flex flex-col justify-between space-y-4">
                    <p className="text-sm sm:text-base italic leading-relaxed">"{item.message}"</p>
                    <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                      <span>• {item.persona}</span>
                      <span className="text-[var(--text-muted)] font-normal">Verified Safe</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="neu-card p-8 text-center text-sm text-[var(--text-secondary)]">
                No reflections posted yet. Start your journey to add the first message!
              </div>
            )}
          </div>
        )}

        {/* TAB 3: CAMPAIGN PULSE */}
        {activeTab === "pulse" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="neu-card p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                Live Anti-Bullying Social Experiment
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">Tindig PH Campaign Pulse</h1>
              <p className="text-sm text-[var(--text-secondary)] mt-2">
                Anonymized statistical breakdown of participants standing against bullying across three paths.
              </p>
            </div>

            {stats && (
              <>
                <div className="grid sm:grid-cols-3 gap-5 text-center">
                  <div className="neu-card p-6">
                    <div className="text-3xl font-extrabold text-emerald-500">
                      {stats.metrics.personas.survivor}
                    </div>
                    <div className="text-xs font-semibold text-[var(--text-secondary)] mt-1">
                      Survivors Supported
                    </div>
                  </div>
                  <div className="neu-card p-6">
                    <div className="text-3xl font-extrabold text-sky-500">
                      {stats.metrics.personas.bystander}
                    </div>
                    <div className="text-xs font-semibold text-[var(--text-secondary)] mt-1">
                      Active Upstanders
                    </div>
                  </div>
                  <div className="neu-card p-6">
                    <div className="text-3xl font-extrabold text-amber-500">
                      {stats.metrics.personas.changer}
                    </div>
                    <div className="text-xs font-semibold text-[var(--text-secondary)] mt-1">
                      Chose Accountability
                    </div>
                  </div>
                </div>

                <div className="neu-card p-6 sm:p-8 space-y-4">
                  <h3 className="font-bold text-base">Awareness Check-In Ratio</h3>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="neu-inset p-4">
                      <div className="text-2xl font-bold text-[var(--accent)]">{stats.metrics.knows_yes}</div>
                      <div className="text-xs text-[var(--text-secondary)] mt-1">
                        Already Aware of Impact
                      </div>
                    </div>
                    <div className="neu-inset p-4">
                      <div className="text-2xl font-bold text-[var(--text-primary)]">
                        {stats.metrics.knows_no}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)] mt-1">
                        Learned Through Tindig PH
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* TAB 1: GUIDED JOURNEY */}
        {activeTab === "journey" && (
          <>
            {step === "gate" && (
              <div className="space-y-8 animate-fadeIn">
                <div className="neu-card p-7 sm:p-9 space-y-3">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                    Tindig PH • Anti-Bullying & Applied Ethics
                  </span>
                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                    Do you know how deeply bullying affects someone?
                  </h1>
                  <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed">
                    Whether you’ve carried the weight of someone else’s cruelty, watched from the sidelines, or
                    made mistakes yourself—this space is built for honesty, courage, and healing.
                  </p>
                </div>

                {knowsBullying === null ? (
                  <div className="grid sm:grid-cols-2 gap-5">
                    <button
                      onClick={() => setKnowsBullying(true)}
                      className="neu-card p-6 text-left hover:scale-[1.01] transition cursor-pointer group"
                    >
                      <div className="text-lg font-bold text-[var(--accent)] mb-1">
                        Yes, I’ve seen or felt it
                      </div>
                      <p className="text-sm text-[var(--text-secondary)]">
                        I understand the emotional weight it leaves behind.
                      </p>
                    </button>

                    <button
                      onClick={() => setKnowsBullying(false)}
                      className="neu-card p-6 text-left hover:scale-[1.01] transition cursor-pointer group"
                    >
                      <div className="text-lg font-bold text-[var(--accent)] mb-1">
                        Not really, tell me more
                      </div>
                      <p className="text-sm text-[var(--text-secondary)]">
                        Show me what bullying looks like and why it matters.
                      </p>
                    </button>
                  </div>
                ) : (
                  <div className="neu-card p-6 sm:p-8 space-y-6 animate-fadeIn">
                    {knowsBullying ? (
                      <p className="leading-relaxed text-sm sm:text-base">
                        Then you know how deeply it can hurt—and how lonely it can make someone feel. Maybe
                        you've carried the weight of someone else's cruelty, or maybe you're carrying the guilt
                        of hurting someone yourself. Whatever brought you here,{" "}
                        <strong className="text-[var(--accent)]">your feelings are valid</strong>, and you don't
                        have to carry them alone.
                      </p>
                    ) : (
                      <div className="space-y-4">
                        <p className="leading-relaxed text-sm sm:text-base">
                          That’s completely okay—none of us are born knowing everything. Globally,{" "}
                          <span className="text-[var(--accent)] font-bold">1 in 3 students (32%)</span>{" "}
                          experiences bullying (UNESCO), and PISA assessments consistently report some of the
                          highest school bullying rates in the Philippines.
                        </p>
                        <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
                          {[
                            ["Physical", "Hitting, pushing, tripping, or damaging personal belongings."],
                            ["Verbal", "Name-calling, insults, teasing, or cruel jokes at someone's expense."],
                            ["Social", "Leaving someone out on purpose, spreading rumors, or public shaming."],
                            ["Cyberbullying", "Hurtful DMs, embarrassing photos, or piling on in group chats."],
                          ].map(([title, desc]) => (
                            <div key={title} className="neu-inset p-4">
                              <div className="font-bold text-[var(--accent)] text-sm">{title}</div>
                              <div className="text-xs text-[var(--text-secondary)] mt-1">{desc}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <button
                      onClick={() => setStep("persona")}
                      className="w-full py-3.5 px-6 neu-btn font-bold text-[var(--accent)] cursor-pointer"
                    >
                      Continue to Your Path →
                    </button>
                  </div>
                )}
              </div>
            )}

            {step === "persona" && (
              <div className="space-y-6 animate-fadeIn">
                <button
                  onClick={() => setStep("gate")}
                  className="neu-btn px-4 py-2 inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>

                <div className="neu-card p-6 sm:p-8">
                  <h2 className="text-2xl sm:text-3xl font-extrabold">Where are you standing right now?</h2>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">
                    Choose the path closest to your experience. Everything here is 100% anonymous.
                  </p>
                </div>

                <div className="space-y-4">
                  <button
                    onClick={() => handleSelectPersona("survivor")}
                    className="w-full neu-card p-6 text-left flex items-start gap-4 hover:scale-[1.01] transition cursor-pointer"
                  >
                    <HeartHandshake className="w-7 h-7 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-lg">I've been hurt or bullied</div>
                      <p className="text-sm text-[var(--text-secondary)] mt-1">
                        Get practical steps to protect your peace, document evidence, and heal at your own pace.
                      </p>
                    </div>
                  </button>

                  <button
                    onClick={() => handleSelectPersona("bystander")}
                    className="w-full neu-card p-6 text-left flex items-start gap-4 hover:scale-[1.01] transition cursor-pointer"
                  >
                    <Eye className="w-7 h-7 text-sky-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-lg">I've seen it happen to others</div>
                      <p className="text-sm text-[var(--text-secondary)] mt-1">
                        Learn low-risk ways to intervene, refuse to be an audience, and support targeted peers.
                      </p>
                    </div>
                  </button>

                  <button
                    onClick={() => handleSelectPersona("changer")}
                    className="w-full neu-card p-6 text-left flex items-start gap-4 hover:scale-[1.01] transition cursor-pointer"
                  >
                    <RefreshCw className="w-7 h-7 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-lg">I've hurt someone and want to change</div>
                      <p className="text-sm text-[var(--text-secondary)] mt-1">
                        No shaming—just honest accountability, understanding impact, and making things right.
                      </p>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {step === "action" && activeConfig && (
              <div className="space-y-7 animate-fadeIn">
                <button
                  onClick={() => setStep("persona")}
                  className="neu-btn px-4 py-2 inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Change Path
                </button>

                <div className="neu-card p-6 sm:p-8 space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                    {activeConfig.tag}
                  </span>
                  <h2 className="text-2xl font-extrabold leading-snug">{activeConfig.headline}</h2>
                  <p className="text-[var(--text-secondary)] leading-relaxed text-sm sm:text-base">
                    {activeConfig.intro}
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] px-1">
                    {activeConfig.stepsTitle}
                  </h3>
                  {activeConfig.steps.map((item, idx) => {
                    const isOpen = openAccordion === idx;
                    return (
                      <div key={item.title} className="neu-card overflow-hidden">
                        <button
                          onClick={() => setOpenAccordion(isOpen ? -1 : idx)}
                          className="w-full px-6 py-4 flex items-center justify-between text-left font-bold text-sm sm:text-base cursor-pointer"
                        >
                          <span>
                            {idx + 1}. {item.title}
                          </span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-[var(--accent)]" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[var(--text-muted)]" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-5 text-sm text-[var(--text-secondary)] pt-1">
                            {item.desc}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <form onSubmit={handleSubmitReflection} className="neu-card p-6 sm:p-8 space-y-5">
                  <div className="flex items-center gap-2 text-[var(--accent)] font-bold text-xs uppercase tracking-wider">
                    <Sparkles className="w-4 h-4" />
                    <span>Tindig PH AI Reflection & Wall</span>
                  </div>
                  <label className="block text-base font-bold">{activeConfig.promptLabel}</label>

                  <div className="neu-inset p-3.5">
                    <textarea
                      rows={4}
                      required
                      value={reflection}
                      onChange={(e) => setReflection(e.target.value)}
                      placeholder={activeConfig.placeholder}
                      className="w-full bg-transparent text-sm focus:outline-none resize-none"
                    />
                  </div>

                  <label className="flex items-center gap-2.5 text-xs text-[var(--text-secondary)] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={publishToWall}
                      onChange={(e) => setPublishToWall(e.target.checked)}
                      className="accent-teal-500"
                    />
                    <span>
                      Share anonymously on the Tindig PH Empathy Wall (AI-moderated to block hate speech & names)
                    </span>
                  </label>

                  {errorMsg && (
                    <div className="flex items-start gap-2 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-500 text-xs font-medium">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loadingAI || reflection.trim().length < 3}
                    className="w-full py-3.5 px-6 neu-btn font-bold text-[var(--accent)] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {loadingAI ? (
                      <span>Generating Ethical Reflection...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Receive Personal Reflection & Finish</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

            {step === "final" && aiResult && (
              <div className="space-y-8 animate-fadeIn">
                <div className="neu-card p-6 sm:p-8 space-y-5">
                  <div className="flex items-center gap-2 text-[var(--accent)] font-bold">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>A Note For You</span>
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed">{aiResult.empathy_response}</p>
                  <div className="neu-inset p-5">
                    <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent)] mb-1">
                      Applied Ethics Takeaway
                    </div>
                    <p className="text-sm text-[var(--text-secondary)]">{aiResult.ethical_principle}</p>
                  </div>
                </div>

                <div className="neu-card p-6 sm:p-8 text-center space-y-4">
                  <h3 className="text-xl font-extrabold">
                    Thank you for standing with Tindig PH.
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] max-w-xl mx-auto">
                    Opening up about your thoughts and experiences takes courage, and we're grateful you're here.
                    Everything you've shared is safe with us.
                  </p>

                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <button
                      onClick={handleDownloadPledgeCard}
                      className="neu-btn px-5 py-3 text-xs sm:text-sm font-bold text-[var(--accent)] inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Pledge Card (IG/FB Story)</span>
                    </button>

                    <button
                      onClick={() => setActiveTab("wall")}
                      className="neu-btn px-5 py-3 text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Users className="w-4 h-4" />
                      <span>View Empathy Wall</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}