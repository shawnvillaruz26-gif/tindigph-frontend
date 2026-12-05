import React, { useState, useEffect } from "react";
import {
  HeartHandshake,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Send,
  Users,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Sun,
  Moon,
  MessageSquareHeart,
  Compass,
  Menu,
  X,
  Home as HomeIcon,
} from "lucide-react";
import Home from "./Home";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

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
        title: "Keep a private record",
        desc: "If it’s happening online or through texts, take screenshots and save dates before blocking or muting the person. You don't have to use them today, but having proof gives you power.",
      },
      {
        title: "Let one trusted person in",
        desc: "You don't have to tell everyone. Start with one friend, sibling, teacher, counselor, or family member and simply say, \"I'm going through a hard time and just need someone to listen.\"",
      },
      {
        title: "Protect your digital space",
        desc: "Turn off comments, mute group chats, or take a break from apps that drain your peace.",
      },
    ],
    promptLabel:
      "Now that we understand a little more of what you’ve been carrying, how is your heart doing right now?",
    placeholder: "Share your unfiltered truth on our Freedom Wall...",
  },
  changer: {
    label: "I am a bully",
    headline: "Admitting that takes real honesty—and it means you’re already ready to grow.",
    intro:
      "Sometimes hurting others comes from our own pain, anger, pressure to fit in, or not realizing how deeply our words stick. A past mistake doesn't have to define who you become next. This isn't a place to shame you; it’s a space to understand why it happens, learn how to make things right, and choose a better way forward.",
    steps: [
      {
        title: "Use a low-risk distraction",
        desc: "You don't have to confront a bully head-on. Walk up to the person being targeted and ask a random question (\"Hey, do you know what room our next class is in?\" or \"Can you help me find something?\") to pull them out of the situation.",
      },
      {
        title: "Refuse to be an audience",
        desc: "Bullying thrives on attention. Don't laugh, don't share screenshots, and don't record videos—walking away or changing the subject takes away the bully’s power.",
      },
      {
        title: "Check in privately afterward",
        desc: "Even if you froze in the moment, sending a text later like \"Hey, I saw what happened earlier. That wasn't okay, and I'm here if you want to sit together tomorrow\" reminds them they aren't alone.",
      },
      {
        title: "Report it safely",
        desc: "Let a trusted adult, moderator, or school staff member know what you witnessed—especially if someone is in danger.",
      },
    ],
    promptLabel:
      "Now that you understand how much bullying hurts, what steps do you want to take to treat others—and yourself—with more kindness?",
    placeholder: "Share your honest reflection on our Freedom Wall...",
  },
};

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  const [step, setStep] = useState("gate");
  const [knowsBullying, setKnowsBullying] = useState(null);
  const [persona, setPersona] = useState(null);
  const [openAccordion, setOpenAccordion] = useState(0);

  const [reflection, setReflection] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [wallPosts, setWallPosts] = useState([]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [darkMode]);

  const fetchWall = async () => {
    try {
      const res = await fetch(`${API_URL}/api/stats`);
      if (res.ok) {
        const data = await res.json();
        setWallPosts(data.wall || []);
      }
    } catch {
      // Non-blocking
    }
  };

  useEffect(() => {
    fetchWall();
  }, []);

  const startJourney = () => {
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
    setOpenAccordion(0);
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
          publish_to_wall: true,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || "Failed to connect to SafeSpace.");
      }
      const data = await res.json();

      if (!data.is_safe) {
        setErrorMsg(
          `SafeSpace Guardrail: ${data.safety_reason} Please rephrase without hate speech or real names.`
        );
      } else {
        setAiResult(data);
        await fetchWall();
        setStep("final");
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoadingAI(false);
    }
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
            <span className="text-[var(--accent)]">Safe</span>Space
          </span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="w-10 h-10 neu-btn flex items-center justify-center"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Left Sidebar */}
      <aside
        className={`${
          mobileMenuOpen ? "fixed inset-0 z-20 pt-20" : "hidden"
        } md:flex md:w-64 md:shrink-0 md:sticky md:top-0 md:h-screen flex-col justify-between p-6 neu-sidebar`}
      >
        <div className="space-y-8">
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="w-11 h-11 neu-btn flex items-center justify-center text-[var(--accent)] cursor-pointer"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <div>
              <div className="font-extrabold text-xl tracking-tight leading-none">
                <span className="text-[var(--accent)]">Safe</span>Space
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mt-1">
                Anti-Bullying Space
              </div>
            </div>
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
              onClick={startJourney}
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
                fetchWall();
                setMobileMenuOpen(false);
              }}
              className={`w-full py-3 px-4 rounded-2xl text-sm font-semibold flex items-center gap-3 transition cursor-pointer ${
                activeTab === "wall" ? "neu-btn-active text-[var(--accent)]" : "hover:opacity-80"
              }`}
            >
              <MessageSquareHeart className="w-4 h-4 text-rose-500" />
              <span>Freedom Wall</span>
            </button>
          </nav>
        </div>

        <div className="py-2.5 px-4 neu-inset text-xs font-semibold text-center text-[var(--text-secondary)]">
          SafeSpace • Anonymous
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-5 sm:px-10 py-8 sm:py-12">
        {/* FRONT PAGE */}
        {activeTab === "home" && (
          <Home
            onNavigate={(tab) => {
              if (tab === "journey") startJourney();
              else {
                setActiveTab(tab);
                fetchWall();
              }
            }}
          />
        )}

        {/* FREEDOM WALL */}
        {activeTab === "wall" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="neu-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold">Freedom Wall</h1>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  Share your unfiltered truth, read the real experiences of others, and break the silence.
                </p>
              </div>
              <button
                onClick={startJourney}
                className="neu-btn px-5 py-3 text-xs sm:text-sm font-bold text-[var(--accent)] shrink-0 cursor-pointer"
              >
                + Share Your Truth
              </button>
            </div>

            {wallPosts.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-5">
                {wallPosts.map((item) => (
                  <div key={item.id} className="neu-card p-6 flex flex-col justify-between space-y-4">
                    <p className="text-sm sm:text-base italic leading-relaxed">"{item.message}"</p>
                    <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                      • {item.persona === "changer" ? "Choosing to Be Better" : "Survivor"}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="neu-card p-8 text-center text-sm text-[var(--text-secondary)]">
                No reflections posted yet. Be the first to share on the Freedom Wall!
              </div>
            )}
          </div>
        )}

        {/* GUIDED JOURNEY */}
        {activeTab === "journey" && (
          <>
            {/* PAGE 1: DO YOU KNOW ABOUT BULLYING? */}
            {step === "gate" && (
              <div className="space-y-8 animate-fadeIn">
                <div className="neu-card p-7 sm:p-9 space-y-3">
                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                    Do you know about bullying?
                  </h1>
                  <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed">
                    An interactive website designed to support people who have experienced bullying and help
                    those who bully change their behavior.
                  </p>
                </div>

                {knowsBullying === null ? (
                  <div className="grid sm:grid-cols-2 gap-5">
                    <button
                      onClick={() => setKnowsBullying(true)}
                      className="neu-card p-6 text-left hover:scale-[1.01] transition cursor-pointer"
                    >
                      <div className="text-xl font-extrabold text-[var(--accent)] mb-1">Yes</div>
                      <p className="text-sm text-[var(--text-secondary)]">
                        I know how deeply bullying can hurt.
                      </p>
                    </button>

                    <button
                      onClick={() => setKnowsBullying(false)}
                      className="neu-card p-6 text-left hover:scale-[1.01] transition cursor-pointer"
                    >
                      <div className="text-xl font-extrabold text-[var(--accent)] mb-1">No</div>
                      <p className="text-sm text-[var(--text-secondary)]">
                        Tell me more about bullying and how it affects people.
                      </p>
                    </button>
                  </div>
                ) : (
                  <div className="neu-card p-6 sm:p-8 space-y-6 animate-fadeIn">
                    {knowsBullying ? (
                      <div className="space-y-4 leading-relaxed text-sm sm:text-base">
                        <p className="font-bold text-[var(--accent)]">
                          Then you know how deeply it can hurt—and how lonely it can make someone feel.
                        </p>
                        <p>
                          Maybe you’ve carried the weight of someone else’s cruelty, or maybe you’re carrying
                          the guilt of hurting someone yourself. Whatever brought you here,{" "}
                          <strong className="text-[var(--accent)]">your feelings are valid</strong>, and you
                          don't have to carry them alone. Let’s take the next step toward healing,
                          understanding, and making sure no one has to go through this by themselves.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4 leading-relaxed text-sm sm:text-base">
                        <p className="font-bold text-[var(--accent)]">
                          That’s completely okay—none of us are born knowing everything.
                        </p>
                        <p>
                          Bullying is a widespread, serious issue affecting roughly{" "}
                          <span className="text-[var(--accent)] font-bold">1 in 3 students globally</span>{" "}
                          (about 32% of youth aged 13–15 experience bullying at school in a given month,
                          according to UNESCO). In the Philippines, international assessments (PISA)
                          consistently show some of the highest reported school bullying rates in the world,
                          with roughly 1 in 3 Filipino students reporting being bullied at school.
                        </p>
                        <p>
                          Bullying isn't always loud or easy to spot. At its heart, it’s any repeated behavior
                          that makes another person feel unsafe, unwanted, or small and it can happen in a few
                          different ways:
                        </p>
                        <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
                          {[
                            [
                              "Physical Bullying",
                              "Hitting, pushing, tripping, or damaging someone’s personal belongings.",
                            ],
                            [
                              "Verbal Bullying",
                              "Name-calling, insults, teasing, or making cruel jokes at someone’s expense.",
                            ],
                            [
                              "Social Bullying",
                              "Leaving someone out on purpose, spreading rumors, or embarrassing them in front of others.",
                            ],
                            [
                              "Cyberbullying",
                              "Sending hurtful messages, posting embarrassing photos, or leaving mean comments online and in group chats, often lingering long after the screen turns off.",
                            ],
                          ].map(([title, desc]) => (
                            <div key={title} className="neu-inset p-4">
                              <div className="font-bold text-[var(--accent)] text-sm">{title}</div>
                              <div className="text-xs text-[var(--text-secondary)] mt-1">{desc}</div>
                            </div>
                          ))}
                        </div>
                        <p className="text-xs sm:text-sm font-medium text-[var(--text-secondary)] pt-1">
                          Take a moment to explore how these affect real people because understanding is the
                          first step toward caring.
                        </p>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-3 pt-2">
                      <button
                        onClick={() => setKnowsBullying(null)}
                        className="neu-btn px-4 py-3 text-xs font-bold cursor-pointer"
                      >
                        ← Back
                      </button>
                      <button
                        onClick={() => setStep("persona")}
                        className="flex-1 py-3.5 px-6 neu-btn font-bold text-[var(--accent)] cursor-pointer"
                      >
                        Continue →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* WHO ARE YOU? */}
            {step === "persona" && (
              <div className="space-y-6 animate-fadeIn">
                <button
                  onClick={() => setStep("gate")}
                  className="neu-btn px-4 py-2 inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>

                <div className="neu-card p-6 sm:p-8">
                  <h2 className="text-2xl sm:text-3xl font-extrabold">Who are you?</h2>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">
                    Choose the path that speaks to your truth.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <button
                    onClick={() => handleSelectPersona("survivor")}
                    className="neu-card p-6 sm:p-7 text-left flex flex-col justify-between gap-4 hover:scale-[1.01] transition cursor-pointer"
                  >
                    <HeartHandshake className="w-8 h-8 text-emerald-500" />
                    <div>
                      <div className="font-extrabold text-xl">I’ve been bullied</div>
                      <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
                        Walk through ways to protect your peace, heal at your own pace, and find people who are in your corner.
                      </p>
                    </div>
                  </button>

                  <button
                    onClick={() => handleSelectPersona("changer")}
                    className="neu-card p-6 sm:p-7 text-left flex flex-col justify-between gap-4 hover:scale-[1.01] transition cursor-pointer"
                  >
                    <RefreshCw className="w-8 h-8 text-amber-500" />
                    <div>
                      <div className="font-extrabold text-xl">I am a bully</div>
                      <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
                        A space without shame—to understand why it happens, learn how to make things right, and choose a better way forward.
                      </p>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* WHAT SHOULD I DO? + FREEDOM WALL */}
            {step === "action" && activeConfig && (
              <div className="space-y-7 animate-fadeIn">
                <button
                  onClick={() => setStep("persona")}
                  className="neu-btn px-4 py-2 inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>

                <div className="neu-card p-6 sm:p-8 space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                    {activeConfig.label}
                  </span>
                  <h2 className="text-2xl font-extrabold leading-snug">{activeConfig.headline}</h2>
                  <p className="text-[var(--text-secondary)] leading-relaxed text-sm sm:text-base">
                    {activeConfig.intro}
                  </p>
                </div>

                {/* WHAT SHOULD I DO? */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--accent)] px-1">
                    WHAT SHOULD I DO?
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
                          <div className="px-6 pb-5 text-sm text-[var(--text-secondary)] pt-1 leading-relaxed">
                            {item.desc}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* FREEDOM WALL INPUT */}
                <form onSubmit={handleSubmitReflection} className="neu-card p-6 sm:p-8 space-y-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                    Freedom Wall
                  </div>
                  <label className="block text-base font-bold leading-snug">
                    {activeConfig.promptLabel}
                  </label>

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
                      <span>Posting to Freedom Wall...</span>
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

            {/* LAST PAGE */}
            {step === "final" && aiResult && (
              <div className="space-y-8 animate-fadeIn">
                <div className="neu-card p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-2 text-[var(--accent)] font-bold">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>A Note For You</span>
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed">{aiResult.empathy_response}</p>
                </div>

                <div className="neu-card p-7 sm:p-9 text-center space-y-4">
                  <h3 className="text-2xl font-extrabold">
                    Thank you for trusting us with who you really are.
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
                    Opening up about your thoughts and experiences takes courage, and we’re grateful you’re
                    here. Everything you’ve shared is safe with us.
                  </p>

                  <div className="pt-3 flex justify-center">
                    <button
                      onClick={() => setActiveTab("wall")}
                      className="neu-btn px-6 py-3 text-xs sm:text-sm font-bold text-[var(--accent)] inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Users className="w-4 h-4" />
                      <span>View Freedom Wall</span>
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