import React, { useState, useEffect } from "react";
import {
  Shield,
  ArrowRight,
  Ear,
  HeartHandshake,
  Sprout,
  UserCheck,
  Users,
  GraduationCap,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Send,
  AlertTriangle,
  ArrowLeft,
  Menu,
  X,
  PlayCircle,
} from "lucide-react";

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

const AUDIENCE_CARDS = [
  {
    title: "Students Experiencing Bullying",
    subtitle: "Survivors seeking support",
    icon: UserCheck,
    bg: "bg-[#dceceb]",
    color: "text-[#2c5e5d]",
  },
  {
    title: "Individuals Who Have Hurt Others",
    subtitle: "Accountability & growth",
    icon: HeartHandshake,
    bg: "bg-[#dceceb]",
    color: "text-[#2c5e5d]",
  },
  {
    title: "Bystanders & Peer Allies",
    subtitle: "Upstanders taking safe action",
    icon: Users,
    bg: "bg-[#dceceb]",
    color: "text-[#2c5e5d]",
  },
  {
    title: "Educators & Counselors",
    subtitle: "Trusted support network",
    icon: GraduationCap,
    bg: "bg-[#dceceb]",
    color: "text-[#2c5e5d]",
  },
];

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
    <div className="min-h-screen bg-gradient-to-b from-[#e4eff2] via-[#eef5f7] to-[#f7fafb] text-[#112432] font-sans">
      {/* Top Announcement Bar */}
      <div className="bg-[#0e273c] text-white/95 text-center text-xs sm:text-sm font-medium py-2.5 px-4 tracking-wide">
        A respectful space for awareness, support, and positive change
      </div>

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#e8f1f4]/90 backdrop-blur-md border-b border-[#0e273c]/5">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigateSection("home")}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-[#3d7372] text-white flex items-center justify-center shadow-sm">
              <Shield className="w-5 h-5" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-[#0e273c]">SafeSpace</span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#1e3545]">
            <button
              type="button"
              onClick={() => navigateSection("home")}
              className={`hover:text-[#3d7372] transition cursor-pointer ${
                view === "home" ? "text-[#3d7372] font-bold" : ""
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigateSection("video")}
              className={`inline-flex items-center gap-1.5 hover:text-[#3d7372] transition cursor-pointer ${
                view === "video" ? "text-[#3d7372] font-bold" : ""
              }`}
            >
              <PlayCircle className="w-4 h-4 text-[#3d7372]" />
              <span>Awareness Video</span>
            </button>
            <button
              type="button"
              onClick={() => navigateSection("home", "about-bullying")}
              className="hover:text-[#3d7372] transition cursor-pointer"
            >
              About Bullying
            </button>
            <button
              type="button"
              onClick={() => navigateSection("home", "our-audience")}
              className="hover:text-[#3d7372] transition cursor-pointer"
            >
              Our Audience
            </button>
            <button
              type="button"
              onClick={() => navigateSection("wall")}
              className="px-4 py-2 rounded-xl border border-[#0e273c]/20 bg-white/70 hover:bg-white text-[#0e273c] transition cursor-pointer"
            >
              Freedom Wall
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-[#0e273c]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-6 py-4 space-y-3 text-sm font-semibold text-[#0e273c]">
            <button
              type="button"
              onClick={() => navigateSection("home")}
              className="block w-full text-left py-1.5"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigateSection("video")}
              className="block w-full text-left py-1.5 text-[#3d7372] font-bold"
            >
              Awareness Video
            </button>
            <button
              type="button"
              onClick={() => navigateSection("home", "about-bullying")}
              className="block w-full text-left py-1.5"
            >
              About Bullying
            </button>
            <button
              type="button"
              onClick={() => navigateSection("home", "our-audience")}
              className="block w-full text-left py-1.5"
            >
              Our Audience
            </button>
            <button
              type="button"
              onClick={() => navigateSection("wall")}
              className="block w-full text-left py-1.5"
            >
              Freedom Wall
            </button>
          </div>
        )}
      </header>

      {/* FRONT PAGE */}
      {view === "home" && (
        <main className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-20">
          {/* Hero Grid */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#3d7372]">
                AWARENESS • SUPPORT • POSITIVE CHANGE
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-[#0e273c]">
                Stand Up. Speak Out.
                <br />
                Heal <span className="text-[#3d7372]">Together.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#3b5262] leading-relaxed max-w-lg">
                A safe, anonymous place to understand bullying, find support, and choose a kinder path forward.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={startJourney}
                  className="px-6 py-3.5 rounded-xl bg-[#3d7372] hover:bg-[#315f5e] text-white font-bold text-sm inline-flex items-center gap-2 shadow-sm transition cursor-pointer"
                >
                  <span>Explore SafeSpace</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => navigateSection("video")}
                  className="px-5 py-3.5 rounded-xl bg-white/90 hover:bg-white border border-[#0e273c]/25 text-[#0e273c] font-bold text-sm inline-flex items-center gap-2 transition cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4 text-[#3d7372]" />
                  <span>Watch Video</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#3b5262] pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3d7372]" />
                  100% Anonymous
                </span>
                <span>•</span>
                <span>AI-Moderated</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3d7372]" />
                  Free Support
                </span>
              </div>
            </div>

            {/* Right Column Card */}
            <div className="lg:col-span-6">
              <div className="bg-white/95 rounded-3xl p-7 sm:p-9 shadow-[0_18px_40px_rgba(14,39,60,0.08)] border border-white space-y-6">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-[#0e273c] leading-snug">
                  Everyone deserves to feel safe,
                  <br className="hidden sm:inline" /> respected, and heard.
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <button
                    type="button"
                    onClick={() => navigateSection("wall")}
                    className="text-left p-4 rounded-2xl bg-[#dceceb] border-2 border-[#3d7372] transition hover:brightness-[0.98] cursor-pointer space-y-2.5"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#b9d9d7] text-[#1e4b4a] flex items-center justify-center">
                      <Ear className="w-5 h-5" />
                    </div>
                    <div className="font-extrabold text-base text-[#0e273c]">Listen</div>
                    <p className="text-xs text-[#2f4858] leading-relaxed">
                      Hear stories, understand deeply
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={startJourney}
                    className="text-left p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-[#3d7372]/50 transition cursor-pointer space-y-2.5"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#dceceb] text-[#2c5e5d] flex items-center justify-center">
                      <HeartHandshake className="w-5 h-5" />
                    </div>
                    <div className="font-extrabold text-base text-[#0e273c]">Support</div>
                    <p className="text-xs text-[#4a6070] leading-relaxed">
                      Help, guide, and protect
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={startJourney}
                    className="text-left p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-[#3d7372]/50 transition cursor-pointer space-y-2.5"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#dceceb] text-[#2c5e5d] flex items-center justify-center">
                      <Sprout className="w-5 h-5" />
                    </div>
                    <div className="font-extrabold text-base text-[#0e273c]">Heal</div>
                    <p className="text-xs text-[#4a6070] leading-relaxed">
                      Growth, wellness, and peace
                    </p>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Our Audience Section */}
          <section id="our-audience" className="space-y-8 scroll-mt-24">
            <div className="text-center space-y-2 max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0e273c]">Our Audience</h2>
              <p className="text-sm sm:text-base text-[#3b5262]">
                A safe, supportive space for everyone affected by bullying, seeking to heal or choose a better path.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {AUDIENCE_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    onClick={startJourney}
                    className="bg-white rounded-2xl p-6 text-center shadow-[0_10px_28px_rgba(14,39,60,0.06)] border border-slate-100 hover:-translate-y-0.5 transition cursor-pointer flex flex-col items-center space-y-3.5"
                  >
                    <div className={`w-12 h-12 rounded-full ${card.bg} ${card.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-extrabold text-base text-[#0e273c] leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#4a6070]">{card.subtitle}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* About Bullying Section */}
          <section
            id="about-bullying"
            className="bg-white rounded-3xl p-7 sm:p-10 shadow-[0_14px_34px_rgba(14,39,60,0.06)] border border-slate-100 space-y-6 scroll-mt-24"
          >
            <div className="space-y-2 max-w-3xl">
              <div className="text-xs font-extrabold uppercase tracking-widest text-[#3d7372]">
                About Bullying
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0e273c]">
                Understanding How Bullying Hurts
              </h2>
              <p className="text-sm sm:text-base text-[#3b5262] leading-relaxed">
                Bullying leaves marks no one sees—scars that linger long after the noise fades. At its heart,
                it is any repeated behavior that makes another person feel unsafe, unwanted, or small.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
                  "Sending hurtful messages, posting embarrassing photos, or leaving mean comments online and in group chats.",
                ],
              ].map(([title, desc]) => (
                <div key={title} className="rounded-2xl bg-[#f3f8f9] p-5 border border-[#dceceb] space-y-1.5">
                  <div className="font-extrabold text-sm text-[#0e273c]">{title}</div>
                  <p className="text-xs text-[#4a6070] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {/* DEDICATED AWARENESS VIDEO PAGE */}
      {view === "video" && (
        <main className="max-w-4xl mx-auto px-5 sm:px-8 py-12 space-y-7">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigateSection("home")}
              className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#0e273c] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </button>

            <span className="text-xs font-extrabold uppercase tracking-widest text-[#3d7372]">
              Anti-Bullying Alliance • Awareness Film
            </span>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-9 shadow-[0_18px_40px_rgba(14,39,60,0.08)] border border-slate-100 space-y-6">
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0e273c]">
                Understanding Bullying as a Group Behaviour
              </h1>
              <p className="text-sm sm:text-base text-[#3b5262] leading-relaxed">
                Bullying rarely involves just two people—discover the 6 roles involved (Target, Ringleader,
                Assistant, Reinforcer, Defender, and Bystander) and how we can all help stop it.
              </p>
            </div>

            {/* Autoplay YouTube Embed Frame */}
            <div className="relative rounded-2xl overflow-hidden bg-[#0e273c] aspect-video shadow-md">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/XcPzUW2GaiY?autoplay=1&mute=1&loop=1&playlist=XcPzUW2GaiY&rel=0"
                title="Understanding bullying as a group behaviour - Subtitled"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100">
              <p className="text-xs sm:text-sm text-[#4a6070]">
                Click the speaker icon inside the video player to unmute audio.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={startJourney}
                  className="px-5 py-3 rounded-xl bg-[#3d7372] hover:bg-[#315f5e] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Start Guided Journey</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateSection("wall")}
                  className="px-5 py-3 rounded-xl border border-[#0e273c]/20 text-[#0e273c] text-xs sm:text-sm font-bold cursor-pointer"
                >
                  Visit Freedom Wall
                </button>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* FREEDOM WALL */}
      {view === "wall" && (
        <main className="max-w-5xl mx-auto px-5 sm:px-8 py-12 space-y-8">
          <div className="bg-white rounded-3xl p-7 sm:p-9 shadow-[0_14px_34px_rgba(14,39,60,0.06)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-widest text-[#3d7372]">
                100% Anonymous • AI-Moderated
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0e273c] mt-1">Freedom Wall</h1>
              <p className="text-sm text-[#3b5262] mt-1">
                Share your unfiltered truth, read the real experiences of others, and break the silence.
              </p>
            </div>
            <button
              type="button"
              onClick={startJourney}
              className="px-5 py-3 rounded-xl bg-[#3d7372] hover:bg-[#315f5e] text-white text-sm font-bold shrink-0 cursor-pointer"
            >
              + Share Your Truth
            </button>
          </div>

          {wallPosts.length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-5">
              {wallPosts.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-6 shadow-[0_10px_28px_rgba(14,39,60,0.05)] border border-slate-100 flex flex-col justify-between space-y-4"
                >
                  <p className="text-sm sm:text-base italic text-[#1e3545] leading-relaxed">
                    "{item.message}"
                  </p>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#3d7372]">
                    • {item.persona === "changer" ? "Choosing to Be Better" : "Survivor"}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 text-center text-sm text-[#4a6070]">
              No reflections posted yet. Start your journey to share the first message!
            </div>
          )}
        </main>
      )}

      {/* GUIDED JOURNEY */}
      {view === "journey" && (
        <main className="max-w-3xl mx-auto px-5 sm:px-8 py-12">
          {/* PAGE 1: DO YOU KNOW ABOUT BULLYING? */}
          {step === "gate" && (
            <div className="space-y-6">
              <button
                type="button"
                onClick={() => navigateSection("home")}
                className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#0e273c] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Home
              </button>

              <div className="bg-white rounded-3xl p-7 sm:p-9 shadow-[0_14px_34px_rgba(14,39,60,0.06)] space-y-3">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#3d7372]">
                  SafeSpace • Page 1
                </span>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0e273c]">
                  Do you know about bullying?
                </h1>
                <p className="text-sm sm:text-base text-[#3b5262] leading-relaxed">
                  An interactive website designed to support people who have experienced bullying and help those
                  who bully change their behavior.
                </p>
              </div>

              {knowsBullying === null ? (
                <div className="grid sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setKnowsBullying(true)}
                    className="bg-white rounded-2xl p-6 text-left shadow-sm border border-slate-200/80 hover:border-[#3d7372] transition cursor-pointer"
                  >
                    <div className="text-xl font-extrabold text-[#3d7372] mb-1">Yes</div>
                    <p className="text-sm text-[#4a6070]">I know how deeply bullying can hurt.</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setKnowsBullying(false)}
                    className="bg-white rounded-2xl p-6 text-left shadow-sm border border-slate-200/80 hover:border-[#3d7372] transition cursor-pointer"
                  >
                    <div className="text-xl font-extrabold text-[#3d7372] mb-1">No</div>
                    <p className="text-sm text-[#4a6070]">
                      Tell me more about bullying and how it affects people.
                    </p>
                  </button>
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-7 sm:p-9 shadow-[0_14px_34px_rgba(14,39,60,0.06)] space-y-6">
                  {knowsBullying ? (
                    <div className="space-y-4 text-sm sm:text-base text-[#1e3545] leading-relaxed">
                      <p className="font-bold text-[#3d7372]">
                        Then you know how deeply it can hurt—and how lonely it can make someone feel.
                      </p>
                      <p>
                        Maybe you’ve carried the weight of someone else’s cruelty, or maybe you’re carrying the
                        guilt of hurting someone yourself. Whatever brought you here,{" "}
                        <strong className="text-[#0e273c]">your feelings are valid</strong>, and you don't have
                        to carry them alone. Let’s take the next step toward healing, understanding, and
                        making sure no one has to go through this by themselves.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4 text-sm sm:text-base text-[#1e3545] leading-relaxed">
                      <p className="font-bold text-[#3d7372]">
                        That’s completely okay—none of us are born knowing everything.
                      </p>
                      <p>
                        Bullying is a widespread, serious issue affecting roughly{" "}
                        <strong className="text-[#0e273c]">1 in 3 students globally</strong> (about 32% of
                        youth aged 13–15 experience bullying at school in a given month, according to UNESCO).
                        In the Philippines, international assessments (PISA) consistently show some of the
                        highest reported school bullying rates in the world, with roughly 1 in 3 Filipino
                        students reporting being bullied at school.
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
                          <div key={title} className="rounded-2xl bg-[#f3f8f9] p-4 border border-[#dceceb]">
                            <div className="font-bold text-[#0e273c] text-sm">{title}</div>
                            <div className="text-xs text-[#4a6070] mt-1">{desc}</div>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs sm:text-sm text-[#4a6070] pt-1">
                        Take a moment to explore how these affect real people because understanding is the
                        first step toward caring.
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setKnowsBullying(null)}
                      className="px-4 py-3 rounded-xl border border-slate-200 text-xs font-bold text-[#0e273c] cursor-pointer"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep("persona")}
                      className="flex-1 py-3.5 px-6 rounded-xl bg-[#3d7372] hover:bg-[#315f5e] text-white font-bold text-sm cursor-pointer"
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
            <div className="space-y-6">
              <button
                type="button"
                onClick={() => setStep("gate")}
                className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#0e273c] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>

              <div className="bg-white rounded-3xl p-7 sm:p-8 shadow-sm">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0e273c]">Who are you?</h2>
                <p className="text-sm text-[#4a6070] mt-1">Choose the path that speaks to your truth.</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <button
                  type="button"
                  onClick={() => handleSelectPersona("survivor")}
                  className="bg-white rounded-3xl p-7 text-left shadow-sm border border-slate-200/80 hover:border-[#3d7372] transition cursor-pointer space-y-3"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#dceceb] text-[#2c5e5d] flex items-center justify-center">
                    <UserCheck className="w-6 h-6" />
                  </div>
                  <div className="font-extrabold text-xl text-[#0e273c]">I’ve been bullied</div>
                  <p className="text-sm text-[#4a6070] leading-relaxed">
                    Walk through ways to protect your peace, heal at your own pace, and find people who are in
                    your corner.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectPersona("changer")}
                  className="bg-white rounded-3xl p-7 text-left shadow-sm border border-slate-200/80 hover:border-[#3d7372] transition cursor-pointer space-y-3"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#dceceb] text-[#2c5e5d] flex items-center justify-center">
                    <HeartHandshake className="w-6 h-6" />
                  </div>
                  <div className="font-extrabold text-xl text-[#0e273c]">I am a bully</div>
                  <p className="text-sm text-[#4a6070] leading-relaxed">
                    A space without shame—to understand why it happens, learn how to make things right, and
                    choose a better way forward.
                  </p>
                </button>
              </div>
            </div>
          )}

          {/* WHAT SHOULD I DO? + FREEDOM WALL INPUT */}
          {step === "action" && activeConfig && (
            <div className="space-y-6">
              <button
                type="button"
                onClick={() => setStep("persona")}
                className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#0e273c] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>

              <div className="bg-white rounded-3xl p-7 sm:p-8 shadow-sm space-y-3">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#3d7372]">
                  {activeConfig.label}
                </span>
                <h2 className="text-2xl font-extrabold text-[#0e273c] leading-snug">
                  {activeConfig.headline}
                </h2>
                <p className="text-sm sm:text-base text-[#3b5262] leading-relaxed">{activeConfig.intro}</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#3d7372] px-1">
                  WHAT SHOULD I DO?
                </h3>
                {activeConfig.steps.map((item, idx) => {
                  const isOpen = openAccordion === idx;
                  return (
                    <div key={item.title} className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenAccordion(isOpen ? -1 : idx)}
                        className="w-full px-6 py-4 flex items-center justify-between text-left font-bold text-sm sm:text-base text-[#0e273c] cursor-pointer"
                      >
                        <span>
                          {idx + 1}. {item.title}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#3d7372]" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-sm text-[#4a6070] leading-relaxed">{item.desc}</div>
                      )}
                    </div>
                  );
                })}
              </div>

              <form
                onSubmit={handleSubmitReflection}
                className="bg-white rounded-3xl p-7 sm:p-8 shadow-sm space-y-5"
              >
                <div className="text-xs font-extrabold uppercase tracking-widest text-[#3d7372]">
                  Freedom Wall
                </div>
                <label className="block text-base font-bold text-[#0e273c] leading-snug">
                  {activeConfig.promptLabel}
                </label>

                <textarea
                  rows={4}
                  required
                  value={reflection}
                  onChange={(e) => setReflection(e.target.value)}
                  placeholder={activeConfig.placeholder}
                  className="w-full rounded-2xl bg-[#f3f8f9] border border-[#dceceb] p-4 text-sm text-[#0e273c] focus:outline-none focus:border-[#3d7372] resize-none"
                />

                {errorMsg && (
                  <div className="flex items-start gap-2 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loadingAI || reflection.trim().length < 3}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#3d7372] hover:bg-[#315f5e] text-white font-bold text-sm disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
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
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-7 sm:p-8 shadow-sm space-y-3">
                <div className="flex items-center gap-2 text-[#3d7372] font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>A Note For You</span>
                </div>
                <p className="text-base sm:text-lg text-[#1e3545] leading-relaxed">
                  {aiResult.empathy_response}
                </p>
              </div>

              <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm text-center space-y-4">
                <h3 className="text-2xl font-extrabold text-[#0e273c]">
                  Thank you for trusting us with who you really are.
                </h3>
                <p className="text-sm sm:text-base text-[#3b5262] max-w-xl mx-auto leading-relaxed">
                  Opening up about your thoughts and experiences takes courage, and we’re grateful you’re here.
                  Everything you’ve shared is safe with us.
                </p>

                <div className="pt-3 flex justify-center">
                  <button
                    type="button"
                    onClick={() => navigateSection("wall")}
                    className="px-6 py-3 rounded-xl bg-[#3d7372] hover:bg-[#315f5e] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Users className="w-4 h-4" />
                    <span>View Freedom Wall</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      )}
    </div>
  );
}