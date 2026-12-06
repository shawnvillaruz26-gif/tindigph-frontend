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
  Languages,
  ExternalLink,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
const CURRENT_YEAR = new Date().getFullYear();
const QUICK_EXIT_URL = "https://www.google.com/search?q=weather+today";
const LANG_STORAGE_KEY = "safespace_lang";

/* ------------------------------------------------------------------ */
/* Design tokens                                                       */
/* ------------------------------------------------------------------ */
const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7372] focus-visible:ring-offset-2 focus-visible:ring-offset-[#eef5f7]";
const BTN_BASE = `ss-press inline-flex items-center justify-center gap-2 rounded-xl font-bold text-sm min-h-11 transition duration-150 ease-out cursor-pointer active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100 ${FOCUS}`;
const BTN_PRIMARY = `${BTN_BASE} px-6 py-3 bg-[#3d7372] text-white shadow-[0_10px_24px_-10px_rgba(61,115,114,0.8)] hover:bg-[#315f5e] active:bg-[#2a5251]`;
const BTN_SECONDARY = `${BTN_BASE} px-6 py-3 bg-white text-[#0e273c] border border-[#0e273c]/15 hover:border-[#3d7372]/50 hover:text-[#3d7372]`;
const CARD = "bg-white rounded-3xl border border-[#0e273c]/[0.09] shadow-[0_18px_40px_-18px_rgba(14,39,60,0.18)]";
const TILE = "grid place-items-center rounded-xl bg-[#dceceb] text-[#2c5e5d] shrink-0";
const TEXT_MUTED = "text-[#4a6070]";

const BULLYING_TYPE_THEMES = {
  physical: {
    tile: "bg-[#dceceb] text-[#2c5e5d] group-hover:bg-[#3d7372] group-hover:text-white",
    cardHover:
      "hover:-translate-y-1 hover:border-[#3d7372]/45 hover:bg-gradient-to-b hover:from-white hover:to-[#f1f8f8] hover:shadow-[0_24px_46px_-18px_rgba(44,94,93,0.28)]",
    action: "text-[#2c5e5d] group-hover:text-[#1f4746]",
    pill: "bg-[#eef6f6] text-[#2c5e5d] group-hover:bg-[#dceceb]",
  },
  verbal: {
    tile: "bg-teal-100 text-teal-800 group-hover:bg-teal-700 group-hover:text-white",
    cardHover:
      "hover:-translate-y-1 hover:border-teal-500/45 hover:bg-gradient-to-b hover:from-white hover:to-teal-50/45 hover:shadow-[0_24px_46px_-18px_rgba(15,118,110,0.25)]",
    action: "text-teal-700 group-hover:text-teal-900",
    pill: "bg-teal-50 text-teal-800 group-hover:bg-teal-100",
  },
  social: {
    tile: "bg-sky-100 text-sky-800 group-hover:bg-sky-700 group-hover:text-white",
    cardHover:
      "hover:-translate-y-1 hover:border-sky-400/50 hover:bg-gradient-to-b hover:from-white hover:to-sky-50/45 hover:shadow-[0_24px_46px_-18px_rgba(3,105,161,0.24)]",
    action: "text-sky-700 group-hover:text-sky-900",
    pill: "bg-sky-50 text-sky-800 group-hover:bg-sky-100",
  },
  cyber: {
    tile: "bg-amber-100 text-amber-800 group-hover:bg-amber-600 group-hover:text-white",
    cardHover:
      "hover:-translate-y-1 hover:border-amber-400/55 hover:bg-gradient-to-b hover:from-white hover:to-amber-50/45 hover:shadow-[0_24px_46px_-18px_rgba(180,83,9,0.24)]",
    action: "text-amber-700 group-hover:text-amber-900",
    pill: "bg-amber-50 text-amber-800 group-hover:bg-amber-100",
  },
};

const PERSONA_THEME = {
  survivor: {
    tile: "bg-[#dceceb] text-[#2c5e5d] group-hover:bg-[#3d7372] group-hover:text-white",
    cardHover: "hover:border-[#3d7372]/45 hover:-translate-y-0.5 hover:shadow-[0_22px_42px_-18px_rgba(44,94,93,0.26)]",
    accentText: "text-[#2c5e5d]",
  },
  bystander: {
    tile: "bg-sky-100 text-sky-700 group-hover:bg-sky-600 group-hover:text-white",
    cardHover: "hover:border-sky-400/50 hover:-translate-y-0.5 hover:shadow-[0_22px_42px_-18px_rgba(3,105,161,0.24)]",
    accentText: "text-sky-700",
  },
  changer: {
    tile: "bg-amber-100 text-amber-700 group-hover:bg-amber-600 group-hover:text-white",
    cardHover: "hover:border-amber-400/50 hover:-translate-y-0.5 hover:shadow-[0_22px_42px_-18px_rgba(180,83,9,0.24)]",
    accentText: "text-amber-700",
  },
};

const MOTION_CSS = `
@keyframes ss-fade-up { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
.ss-enter { animation: ss-fade-up 320ms cubic-bezier(0.2, 0.7, 0.2, 1) both; }
@media (prefers-reduced-motion: reduce) {
  .ss-enter { animation: none; }
  .ss-press, .ss-press * { transition: none !important; transform: none !important; }
}`;

/* ------------------------------------------------------------------ */
/* Bilingual Content (English & Tagalog)                               */
/* ------------------------------------------------------------------ */
const I18N = {
  en: {
    safetyBarPrefix: "In immediate danger? Go somewhere safe and call",
    safetyBarSuffix: "or tell a trusted adult.",
    nav: {
      home: "Home",
      video: "Awareness Video",
      audience: "Our Audience",
      about: "About Bullying",
      wall: "Freedom Wall",
      quickExit: "Quick Exit",
      quickExitTitle: "Leave this site immediately",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      langLabel: "Switch language",
    },
    hero: {
      badge: "Awareness · Support · Positive Change",
      titleLine1: "Stand Up. Speak Out.",
      titleLine2Prefix: "Heal",
      titleLine2Highlight: "Together.",
      subtitle: "A safe, anonymous place to understand bullying, find support, and choose a kinder path forward.",
      primaryCta: "Start Your Journey",
      secondaryCta: "Watch Awareness Video",
      trust: ["100% Anonymous", "AI-Moderated", "Free Support"],
      cardEyebrow: "Start where you are",
      cardTitle: "Everyone deserves to feel safe, respected, and heard.",
      cardPaths: [
        { title: "Listen", desc: "Read stories on the Freedom Wall", icon: Ear, action: "wall" },
        { title: "Support", desc: "Guided, judgment-free next steps", icon: HeartHandshake, action: "journey" },
        { title: "Heal", desc: "Reflect and share at your pace", icon: Sprout, action: "journey" },
      ],
      cardFooter: "No sign-up. Posts are anonymous and checked by AI before they appear.",
    },
    how: {
      eyebrow: "How SafeSpace works",
      title: "Three gentle steps, at your own pace",
      note: "No account, no names. You can stop or come back anytime.",
      steps: [
        { icon: BookOpen, title: "Understand", desc: "Learn what bullying looks like and how it quietly affects people." },
        { icon: Compass, title: "Get guidance", desc: "Choose your path and get practical, judgment-free next steps." },
        { icon: MessageSquareHeart, title: "Share anonymously", desc: "Post a reflection to the Freedom Wall. AI checks it for safety first." },
      ],
      cta: "Begin step 1",
      timeNote: "Takes about 5 minutes.",
    },
    audience: {
      eyebrow: "Who we're here for",
      title: "Our Audience",
      subtitle: "A safe, supportive space for everyone affected by bullying, seeking to heal or choose a better path.",
      cta: "Get started",
      cards: [
        { title: "Students Experiencing Bullying", subtitle: "Survivors seeking support", icon: UserCheck },
        { title: "Individuals Who Have Hurt Others", subtitle: "Accountability & growth", icon: HeartHandshake },
        { title: "Bystanders & Peer Allies", subtitle: "Upstanders taking safe action", icon: Users },
        { title: "Educators & Counselors", subtitle: "Trusted support network", icon: GraduationCap },
      ],
    },
    about: {
      eyebrow: "About Bullying",
      title: "Understanding How Bullying Hurts",
      subtitle:
        "Bullying leaves marks no one sees—scars that linger long after the noise fades. At its heart, it is any repeated behavior that makes another person feel unsafe, unwanted, or small.",
      watchVideo: "Watch video",
      modalNote: "If the embedded player is blocked on YouTube, open the video directly in a new tab.",
      openOnYoutube: "Watch on YouTube",
      closeModal: "Close video",
      types: [
        {
          key: "physical",
          title: "Physical Bullying",
          icon: Hand,
          desc: "Hitting, pushing, tripping, or damaging someone’s personal belongings.",
          videoId: "kwa-lgeMxFk",
          watchUrl: "https://www.youtube.com/watch?v=kwa-lgeMxFk",
        },
        {
          key: "verbal",
          title: "Verbal Bullying",
          icon: MessageCircle,
          desc: "Name-calling, insults, teasing, or making cruel jokes at someone’s expense.",
          videoId: "f-g-GuP748k",
          watchUrl: "https://www.youtube.com/watch?v=f-g-GuP748k",
        },
        {
          key: "social",
          title: "Social Bullying",
          icon: UserMinus,
          desc: "Leaving someone out on purpose, spreading rumors, or embarrassing them in front of others.",
          videoId: "9U8EIqOq_y4",
          watchUrl: "https://www.youtube.com/watch?v=9U8EIqOq_y4",
        },
        {
          key: "cyber",
          title: "Cyberbullying",
          icon: Smartphone,
          desc: "Sending hurtful messages, posting embarrassing photos, or leaving mean comments online and in group chats.",
          videoId: "vtfMzmkYp9E",
          watchUrl: "https://www.youtube.com/watch?v=vtfMzmkYp9E",
        },
      ],
    },
    closing: {
      title: "Your story matters. You don’t have to carry it alone.",
      subtitle: "Take a few quiet minutes with the guided journey—no account needed.",
      cta: "Start Your Journey",
    },
    videoPage: {
      back: "Back to Home",
      eyebrow: "Anti-Bullying Alliance • Awareness Video",
      title: "Understanding Bullying as a Group Behaviour",
      subtitle:
        "Bullying rarely involves just two people—discover the group roles involved and how positive choices can help stop it.",
      note: "Video starts muted for browser autoplay—click the speaker icon inside the player to turn on sound.",
      primaryCta: "Start Your Journey",
      secondaryCta: "Freedom Wall",
    },
    wallPage: {
      eyebrow: "100% Anonymous • AI-Moderated",
      title: "Freedom Wall",
      subtitle: "Share your unfiltered truth, read the real experiences of others, and break the silence.",
      cta: "Share Your Truth",
      errorTitle: "We couldn’t load the wall right now",
      errorDesc: "Check your connection and try again in a moment.",
      retry: "Try again",
      emptyCategory: "No stories in this category yet.",
      emptyTitle: "No reflections posted yet",
      emptyDesc: "Start your journey to share the first message.",
      filters: [
        { key: "all", label: "All stories" },
        { key: "survivor", label: "Survivors" },
        { key: "bystander", label: "Upstanders" },
        { key: "changer", label: "Choosing to Be Better" },
      ],
      badges: {
        survivor: "Survivor",
        bystander: "Upstander Ally",
        changer: "Choosing to Be Better",
      },
    },
    journey: {
      progress: [
        { key: "gate", label: "Understand" },
        { key: "persona", label: "Your path" },
        { key: "action", label: "Take action" },
      ],
      backHome: "Home",
      back: "Back",
      continue: "Continue",
      step1: {
        eyebrow: "Step 1 of 3",
        title: "Do you know about bullying?",
        subtitle:
          "An interactive website designed to support people who have experienced bullying and help those who bully change their behavior.",
        yesTitle: "Yes",
        yesDesc: "I know how deeply bullying can hurt.",
        noTitle: "No",
        noDesc: "Tell me more about bullying and how it affects people.",
        yesLead: "Then you know how deeply it can hurt—and how lonely it can make someone feel.",
        yesBody1:
          "Maybe you’ve carried the weight of someone else’s cruelty, or maybe you’re carrying the guilt of hurting someone yourself. Whatever brought you here,",
        yesBodyStrong: "your feelings are valid",
        yesBody2:
          ", and you don't have to carry them alone. Let’s take the next step toward healing, understanding, and making sure no one has to go through this by themselves.",
        noLead: "That’s completely okay—none of us are born knowing everything.",
        noBody1Prefix: "Bullying is a widespread, serious issue affecting roughly",
        noBody1Strong: "1 in 3 students globally",
        noBody1Suffix:
          "(about 32% of youth aged 13–15 experience bullying at school in a given month, according to UNESCO). In the Philippines, international assessments (PISA) consistently show some of the highest reported school bullying rates in the world, with roughly 1 in 3 Filipino students reporting being bullied at school.",
        noBody2:
          "Bullying isn't always loud or easy to spot. At its heart, it’s any repeated behavior that makes another person feel unsafe, unwanted, or small and it can happen in a few different ways:",
        noFooter:
          "Take a moment to explore how these affect real people because understanding is the first step toward caring.",
      },
      step2: {
        eyebrow: "Step 2 of 3",
        title: "Who are you?",
        subtitle: "Choose the path that speaks to your truth.",
        chooseCta: "Choose this path",
        cards: [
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
        ],
      },
      step3: {
        eyebrowPrefix: "Step 3 of 3 ·",
        whatToDo: "What should I do?",
        wallEyebrow: "Freedom Wall",
        needStart: "Need a start?",
        privacyHint: "Anonymous. Please don’t include real names, handles, or school details.",
        submitting: "Posting to Freedom Wall...",
        submit: "Post to Freedom Wall",
        guardrailPrefix: "SafeSpace Guardrail:",
        guardrailDefault: "Message flagged by safety check.",
        guardrailSuffix: "Please rephrase without real names, usernames, or harmful language.",
        connectError: "Failed to connect to SafeSpace.",
      },
      paths: {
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
          promptLabel: "What did you witness, and how do you want to show up as a safe ally next time?",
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
      },
      final: {
        noteTitle: "A Note For You",
        principleLabel: "Reflection principle:",
        hotlineTitle: "Need to talk to someone right now?",
        hotlinePart1: "Call the NCMH Crisis Hotline at",
        hotlinePart2: "(toll-free) or",
        hotlinePart3: "for emergencies. Your school guidance counselor is also there for you.",
        thanksTitle: "Thank you for trusting us with who you really are.",
        thanksBody:
          "Opening up about your thoughts and experiences takes courage, and we’re grateful you’re here. Everything you’ve shared is safe with us.",
        viewWall: "View Freedom Wall",
        backHome: "Back to Home",
      },
    },
    footer: {
      tagline: "· Stand Up. Speak Out. Heal Together.",
      disclaimer: "An educational support space—not a counseling or emergency service. In danger? Call 911.",
      rights: "All rights reserved.",
      madeWith: "Made with care for every student who needs to be heard.",
    },
  },
  tl: {
    safetyBarPrefix: "Nasa agarang panganib ka ba? Pumunta sa ligtas na lugar at tumawag sa",
    safetyBarSuffix: "o magsabi sa pinagkakatiwalaang nakatatanda.",
    nav: {
      home: "Tahanan",
      video: "Awareness Video",
      audience: "Para Kanino Ito",
      about: "Tungkol sa Bullying",
      wall: "Freedom Wall",
      quickExit: "Quick Exit",
      quickExitTitle: "Umalis agad sa site na ito",
      openMenu: "Buksan ang menu",
      closeMenu: "Isara ang menu",
      langLabel: "Palitan ang wika",
    },
    hero: {
      badge: "Kamalayan · Suporta · Positibong Pagbabago",
      titleLine1: "Tumindig. Magsalita.",
      titleLine2Prefix: "Maghilom",
      titleLine2Highlight: "Nang Sama-Sama.",
      subtitle:
        "Isang ligtas at anonymous na espasyo upang maunawaan ang bullying, makahanap ng suporta, at pumili ng mas mabuting daan.",
      primaryCta: "Simulan ang Iyong Journey",
      secondaryCta: "Panoorin ang Awareness Video",
      trust: ["100% Anonymous", "May AI Safety Check", "Libreng Suporta"],
      cardEyebrow: "Magsimula kung nasaan ka ngayon",
      cardTitle: "Karapat-dapat ang bawat isa na maging ligtas, igalang, at pakinggan.",
      cardPaths: [
        { title: "Makinig", desc: "Basahin ang mga kwento sa Freedom Wall", icon: Ear, action: "wall" },
        { title: "Suporta", desc: "Gabay na walang panghuhusga", icon: HeartHandshake, action: "journey" },
        { title: "Maghilom", desc: "Magnilay at magbahagi sa sarili mong bilis", icon: Sprout, action: "journey" },
      ],
      cardFooter: "Walang sign-up. Anonymous ang lahat ng post at sinusuri muna ng AI bago lumabas.",
    },
    how: {
      eyebrow: "Paano gumagana ang SafeSpace",
      title: "Tatlong magagaan na hakbang, sa sarili mong bilis",
      note: "Walang account, walang pangalan. Pwede kang huminto o bumalik anumang oras.",
      steps: [
        { icon: BookOpen, title: "Unawain", desc: "Alamin ang iba’t ibang anyo ng bullying at ang tahimik nitong epekto." },
        { icon: Compass, title: "Kumuha ng gabay", desc: "Piliin ang iyong landas at sundan ang praktikal na mga hakbang." },
        { icon: MessageSquareHeart, title: "Magbahagi nang anonymous", desc: "Mag-post sa Freedom Wall. Sinusuri muna ito ng AI para sa kaligtasan." },
      ],
      cta: "Simulan ang hakbang 1",
      timeNote: "Aabutin lang ng mga 5 minuto.",
    },
    audience: {
      eyebrow: "Para kanino kami narito",
      title: "Para Kanino Ito",
      subtitle:
        "Isang ligtas at mapagkalingang espasyo para sa lahat ng naapektuhan ng bullying na nais maghilom o magbago.",
      cta: "Magsimula",
      cards: [
        { title: "Mga Estudyanteng Nakaranas ng Bullying", subtitle: "Mga survivor na naghahanap ng suporta", icon: UserCheck },
        { title: "Mga Nakasakit sa Kapwa", subtitle: "Pananagutan at pagbabago", icon: HeartHandshake },
        { title: "Mga Nakasaksi at Kaibigang Kakampi", subtitle: "Mga upstander na ligtas na kumikilos", icon: Users },
        { title: "Mga Guro at Guidance Counselor", subtitle: "Pinagkakatiwalaang support network", icon: GraduationCap },
      ],
    },
    about: {
      eyebrow: "Tungkol sa Bullying",
      title: "Pag-unawa Kung Paano Nakakasakit ang Bullying",
      subtitle:
        "Nag-iiwan ang bullying ng mga sugat na hindi nakikita—mga peklat na nananatili kahit tapos na ang ingay. Sa kaibuturan nito, ito ay anumang paulit-ulit na gawain na nagpaparamdam sa iba na sila ay hindi ligtas, hindi tanggap, o maliit.",
      watchVideo: "Manood ng video",
      modalNote: "Kung naka-block ang embed player sa YouTube, buksan ang video sa bagong tab.",
      openOnYoutube: "Buksan sa YouTube",
      closeModal: "Isara ang video",
      types: [
        {
          key: "physical",
          title: "Pisikal na Bullying",
          icon: Hand,
          desc: "Pananakit, pagtulak, pagpatid, o pagsira sa personal na gamit ng iba.",
          videoId: "kwa-lgeMxFk",
          watchUrl: "https://www.youtube.com/watch?v=kwa-lgeMxFk",
        },
        {
          key: "verbal",
          title: "Berbal na Bullying",
          icon: MessageCircle,
          desc: "Pang-aasar, panlalait, pagbabansag, o masasakit na biro laban sa isang tao.",
          videoId: "f-g-GuP748k",
          watchUrl: "https://www.youtube.com/watch?v=f-g-GuP748k",
        },
        {
          key: "social",
          title: "Sosyal na Bullying",
          icon: UserMinus,
          desc: "Sadyang pag-iwan o pagbubukod, pagkakalat ng tsismis, o pamamahiya sa harap ng iba.",
          videoId: "9U8EIqOq_y4",
          watchUrl: "https://www.youtube.com/watch?v=9U8EIqOq_y4",
        },
        {
          key: "cyber",
          title: "Cyberbullying",
          icon: Smartphone,
          desc: "Pagpapadala ng masasakit na mensahe, pag-post ng nakakahiyang larawan, o masasakit na komento online at sa group chat.",
          videoId: "vtfMzmkYp9E",
          watchUrl: "https://www.youtube.com/watch?v=vtfMzmkYp9E",
        },
      ],
    },
    closing: {
      title: "Mahalaga ang kwento mo. Hindi mo ito kailangang pasanin mag-isa.",
      subtitle: "Maglaan ng ilang tahimik na minuto sa guided journey—hindi kailangan ng account.",
      cta: "Simulan ang Iyong Journey",
    },
    videoPage: {
      back: "Bumalik sa Tahanan",
      eyebrow: "Anti-Bullying Alliance • Awareness Video",
      title: "Pag-unawa sa Bullying Bilang Gawi ng Grupo",
      subtitle:
        "Bihirang dalawang tao lang ang sangkot sa bullying—alamin ang papel ng grupo at kung paano makakatulong ang tamang pagpili para matigil ito.",
      note: "Naka-mute sa simula ang video para sa browser autoplay—i-click ang speaker icon sa loob ng player para buksan ang tunog.",
      primaryCta: "Simulan ang Iyong Journey",
      secondaryCta: "Freedom Wall",
    },
    wallPage: {
      eyebrow: "100% Anonymous • May AI Safety Check",
      title: "Freedom Wall",
      subtitle: "Ibahagi ang iyong tapat na saloobin, basahin ang tunay na karanasan ng iba, at basagin ang katahimikan.",
      cta: "Ibahagi ang Iyong Kwento",
      errorTitle: "Hindi ma-load ang Freedom Wall ngayon",
      errorDesc: "I-check ang iyong internet connection at subukan muli.",
      retry: "Subukan muli",
      emptyCategory: "Wala pang kwento sa kategoryang ito.",
      emptyTitle: "Wala pang naka-post na reflection",
      emptyDesc: "Simulan ang iyong journey upang ibahagi ang unang mensahe.",
      filters: [
        { key: "all", label: "Lahat ng kwento" },
        { key: "survivor", label: "Survivors" },
        { key: "bystander", label: "Upstanders" },
        { key: "changer", label: "Piniling Magbago" },
      ],
      badges: {
        survivor: "Survivor",
        bystander: "Upstander Ally",
        changer: "Piniling Magbago",
      },
    },
    journey: {
      progress: [
        { key: "gate", label: "Unawain" },
        { key: "persona", label: "Iyong landas" },
        { key: "action", label: "Kumilos" },
      ],
      backHome: "Tahanan",
      back: "Bumalik",
      continue: "Magpatuloy",
      step1: {
        eyebrow: "Hakbang 1 ng 3",
        title: "May alam ka ba tungkol sa bullying?",
        subtitle:
          "Isang interactive na website na ginawa upang suportahan ang mga nakaranas ng bullying at tulungan ang mga nananakit na baguhin ang kanilang pag-uugali.",
        yesTitle: "Oo",
        yesDesc: "Alam ko kung gaano kasakit at kabigat ang epekto ng bullying.",
        noTitle: "Hindi",
        noDesc: "Ipaliwanag pa sa akin ang tungkol sa bullying at paano ito nakakaapekto.",
        yesLead: "Kung ganoon, alam mo kung gaano ito kasakit—at kung gaano nito pinaparamdam na nag-iisa ang isang tao.",
        yesBody1:
          "Maaaring pinapasan mo ang bigat ng pananakit ng iba, o maaaring dinadala mo ang konsensya ng nakasakit ka. Anuman ang nagdala sa iyo rito,",
        yesBodyStrong: "mahalaga at totoo ang nararamdaman mo",
        yesBody2:
          ", at hindi mo ito kailangang dalhin nang mag-isa. Gawin natin ang susunod na hakbang tungo sa paghilom, pag-unawa, at pagtiyak na walang maiiwang mag-isa.",
        noLead: "Ayos lang iyan—wala sa atin ang ipinanganak na alam na ang lahat.",
        noBody1Prefix: "Ang bullying ay isang seryoso at laganap na isyu na nakakaapekto sa humigit-kumulang",
        noBody1Strong: "1 sa bawat 3 estudyante sa buong mundo",
        noBody1Suffix:
          "(nasa 32% ng kabataang edad 13–15 ang nakakaranas ng bullying sa paaralan bawat buwan, ayon sa UNESCO). Sa Pilipinas, ipinapakita rin ng mga pag-aaral (PISA) na nasa 1 sa bawat 3 estudyanteng Pilipino ang nakakaranas ng bullying sa paaralan.",
        noBody2:
          "Hindi laging maingay o madaling makita ang bullying. Sa kaibuturan nito, ito ay anumang paulit-ulit na gawain na nagpaparamdam sa iba na hindi sila ligtas, hindi tanggap, o maliit, at nangyayari ito sa iba’t ibang paraan:",
        noFooter:
          "Maglaan ng sandali upang makita kung paano ito nakakaapekto sa totoong tao dahil ang pag-unawa ang unang hakbang tungo sa pagmamalasakit.",
      },
      step2: {
        eyebrow: "Hakbang 2 ng 3",
        title: "Sino ka sa sitwasyong ito?",
        subtitle: "Piliin ang landas na pinakamalapit sa iyong pinagdadaanan.",
        chooseCta: "Piliin ang landas na ito",
        cards: [
          {
            key: "survivor",
            icon: UserCheck,
            title: "Na-bully ako",
            desc: "Protektahan ang iyong kapayapaan, maghilom sa sarili mong bilis, at makahanap ng kakampi.",
          },
          {
            key: "bystander",
            icon: Users,
            title: "Nakasaksi ako ng bullying",
            desc: "Matuto ng ligtas na paraan para damayan ang isang tao nang hindi nalalagay sa panganib.",
          },
          {
            key: "changer",
            icon: Sprout,
            title: "Nang-bully ako",
            desc: "Espasyong walang panghuhusga—unawain kung bakit ito nangyari, itama ang mali, at magbago.",
          },
        ],
      },
      step3: {
        eyebrowPrefix: "Hakbang 3 ng 3 ·",
        whatToDo: "Ano ang dapat kong gawin?",
        wallEyebrow: "Freedom Wall",
        needStart: "Kailangan ng panimula?",
        privacyHint: "Anonymous ito. Huwag maglagay ng totoong pangalan, username, o detalye ng paaralan.",
        submitting: "Ipinapadala sa Freedom Wall...",
        submit: "I-post sa Freedom Wall",
        guardrailPrefix: "SafeSpace Guardrail:",
        guardrailDefault: "Na-flag ang mensahe sa safety check.",
        guardrailSuffix: "Pakisulat muli nang walang totoong pangalan, username, o mapanakit na salita.",
        connectError: "Hindi makakonekta sa SafeSpace.",
      },
      paths: {
        survivor: {
          label: "Na-bully ako",
          headline: "Una, salamat sa pagpunta mo rito—at tandaan mo ito: hindi mo ito kasalanan kailanman.",
          intro:
            "Ang pagpasan sa bigat ng pananakit ng iba ay nakakapagod at nakakapagparamdam na kailangan mong paliitin ang sarili mo para lang makaraos sa araw. Hindi mo na ito kailangang dalhin mag-isa. Karapat-dapat kang maging ligtas, igalang, at pakinggan. Tingnan natin ang mga paraan upang maprotektahan ang iyong sarili at makahanap ng suporta.",
          steps: [
            {
              title: "Ipaalala sa sarili ang katotohanan",
              desc: "Ang bullying ay repleksyon ng kakulangan o kagustuhan ng ibang tao na mangontrol—hindi ng halaga mo bilang tao.",
            },
            {
              title: "Mag-save ng ebidensya bago mag-block o mag-mute",
              desc: "Kung nangyayari ito online o sa chat, kumuha ng malinaw na screenshots kasama ang petsa, username, o link bago mag-block o mag-mute. Makakatulong ito kung magdesisyon kang mag-report.",
            },
            {
              title: "Magtiwala sa kahit isang tao",
              desc: "Hindi mo kailangang sabihin sa lahat. Magsimula sa isang kaibigan, kapatid, guro, guidance counselor, o kapamilya at sabihing, \"May mabigat akong pinagdadaanan ngayon at kailangan ko lang ng makikinig.\"",
            },
            {
              title: "Protektahan ang iyong digital at pisikal na espasyo",
              desc: "I-off ang comments, i-mute ang nakaka-stress na group chats, magpahinga sa social media, at manatili malapit sa ligtas na lugar o mga kakilala sa break time at uwian.",
            },
          ],
          promptLabel:
            "Ngayong mas nauunawaan na natin ang pinapasan mo, kumusta ang kalooban mo ngayon?",
          placeholder: "Ibahagi ang tapat mong saloobin sa Freedom Wall...",
          prompts: ["Ngayong araw naramdaman ko na…", "Sana may nakakaalam na…", "Ang nakatulong sa akin ay…"],
        },
        bystander: {
          label: "Nakasaksi ako ng bullying",
          headline: "Ang pagpansin sa nangyari—at pagnanais na tumulong—ay malaking hakbang na.",
          intro:
            "Kapag nakasaksi ka ng bullying, normal na matigilan, hindi alam ang sasabihin, o matakot na ikaw ang isunod. Hindi mo kailangang ilagay sa panganib ang sarili para makatulong. Ang maliliit at ligtas na hakbang ay nagpapaalala sa biktima na hindi siya nag-iisa.",
          steps: [
            {
              title: "Gumamit ng ligtas na distraction",
              desc: "Hindi kailangang makipag-away. Lapitan ang binu-bully at ibahin ang sitwasyon—magtanong tungkol sa klase, manghiram ng ballpen, o yayain siyang lumakad kasama mo.",
            },
            {
              title: "Huwag maging tagapanood o taga-palakpak",
              desc: "Lumalakas ang bullying kapag may nanonood. Huwag tumawa, mag-video, mag-forward ng screenshots, o makisali—ang pag-alis o pag-iba ng usapan ay nakakabawas sa lakas ng nang-aapi.",
            },
            {
              title: "Kumustahin siya nang pribado pagkatapos",
              desc: "Kahit natigilan ka noong nangyari iyon, malaking bagay ang mag-message pagkatapos tulad ng, \"Nakita ko yung nangyari kanina. Hindi tama iyon, at nandito ako kung kailangan mo ng kasama.\"",
            },
            {
              title: "I-report sa pinagkakatiwalaang nakatatanda",
              desc: "Ipaalam sa guidance counselor, guro, o moderator ang nakita mo—lalo na kung may pagbabanta o paulit-ulit na pananakit.",
            },
          ],
          promptLabel: "Ano ang nasaksihan mo, at paano mo gustong maging ligtas na kakampi sa susunod?",
          placeholder: "Ibahagi ang iyong pagninilay sa Freedom Wall...",
          prompts: ["Nang makita ko iyon, naramdaman ko na…", "Isang ligtas na paraan para makatulong ay…", "Gusto kong malaman ng iba na…"],
        },
        changer: {
          label: "Nang-bully ako",
          headline: "Ang pag-amin niyan ay tanda ng katapatan—at handa ka nang magbago.",
          intro:
            "Minsan ang pananakit sa iba ay nagmumula sa sarili nating galit, sakit, pressure na makisama sa barkada, o hindi pag-alam kung gaano kalalim ang sugat ng mga salita. Hindi kailangang itakda ng nakaraan kung sino ka bukas. Espasyo ito para unawain kung bakit ito nangyari, itama ang mali, at pumili ng mas mabuting daan.",
          steps: [
            {
              title: "Itigil agad ang pananakit",
              desc: "Huwag nang ulitin ang mga salita, biro, o gawaing nakakasakit—kahit tumawa o manulsol ang iba. Ang paghinto ang pinakamalinaw na tanda ng pagbabago.",
            },
            {
              title: "Alamin ang iyong triggers at isipin ang epekto",
              desc: "Pansinin kung ano ang nagpapasimula nito—galit, stress, pagpapasikat, o peer pressure—at isipin kung ano ang naramdaman ng nasaktan. Mas mahalaga ang naging epekto kaysa sa biro o intensyon.",
            },
            {
              title: "Humingi ng tawad nang walang palusot",
              desc: "Aminin ang nagawa nang tapat nang hindi sinasabing \"nagbibiro lang naman ako\" o sinisisi ang biktima. Ang paghingi ng tawad ay pananagutan, hindi pagpilit na mapatawad agad.",
            },
            {
              title: "Huminto muna bago mag-react",
              desc: "Kapag mainit ang ulo o may nanunulsol sa group chat, huminga muna, umatras, at huwag makisali sa pangungutya.",
            },
            {
              title: "Humingi ng gabay at igalang ang boundaries",
              desc: "Makipag-usap sa guidance counselor o pinagkakatiwalaang nakatatanda tungkol sa pinagdadaanan mo, at bigyan ng espasyo ang nasaktan kung kailangan niya ng oras.",
            },
          ],
          promptLabel:
            "Ngayong nauunawaan mo na kung gaano kasakit ang bullying, anong mga hakbang ang gagawin mo para tratuhin nang may respeto ang iba at ang sarili mo?",
          placeholder: "Ibahagi ang tapat mong pagninilay sa Freedom Wall...",
          prompts: ["Napagtanto ko na…", "Kapag na-trigger ako, gagawin ko ay…", "Gusto kong itama ito sa pamamagitan ng…"],
        },
      },
      final: {
        noteTitle: "Isang Mensahe Para sa Iyo",
        principleLabel: "Prinsipyo ng pagninilay:",
        hotlineTitle: "Kailangan mo ba ng makakausap ngayon?",
        hotlinePart1: "Tumawag sa NCMH Crisis Hotline at",
        hotlinePart2: "(toll-free) o",
        hotlinePart3: "para sa emergency. Nandiyan din ang iyong school guidance counselor para sa iyo.",
        thanksTitle: "Salamat sa pagtitiwala at pagiging tapat sa sarili mo.",
        thanksBody:
          "Nangangailangan ng tapang ang pagbabahagi ng iyong saloobin at karanasan, at nagpapasalamat kaming narito ka. Ligtas sa amin ang lahat ng ibinahagi mo.",
        viewWall: "Tingnan ang Freedom Wall",
        backHome: "Bumalik sa Tahanan",
      },
    },
    footer: {
      tagline: "· Tumindig. Magsalita. Maghilom Nang Sama-Sama.",
      disclaimer:
        "Isang pang-edukasyong espasyo ng suporta—hindi kapalit ng counseling o emergency service. Nasa panganib? Tumawag sa 911.",
      rights: "Nakalaan ang lahat ng karapatan.",
      madeWith: "Ginawa nang may malasakit para sa bawat estudyanteng kailangang pakinggan.",
    },
  },
};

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

function LanguageToggle({ lang, onChange, ariaLabel }) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex items-center rounded-xl bg-white/90 border border-[#0e273c]/12 p-0.5 text-xs font-extrabold shadow-xs"
    >
      <Languages className="w-3.5 h-3.5 text-[#3d7372] ml-2 mr-1 shrink-0" />
      {[
        { code: "en", label: "EN" },
        { code: "tl", label: "TL" },
      ].map(({ code, label }) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(code)}
            className={`px-2.5 py-1.5 rounded-lg transition cursor-pointer ${FOCUS} ${
              active ? "bg-[#3d7372] text-white" : "text-[#3b5262] hover:text-[#0e273c]"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* App                                                                 */
/* ------------------------------------------------------------------ */
export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === "tl" ? "tl" : "en";
    } catch {
      return "en";
    }
  });

  const t = I18N[lang] || I18N.en;

  const changeLanguage = (nextLang) => {
    setLang(nextLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage restrictions
    }
  };

  const [view, setView] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);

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
    if (!mobileOpen && !activeVideo) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setActiveVideo(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen, activeVideo]);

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
        body: JSON.stringify({
          persona,
          message: reflection,
          publish_to_wall: true,
          language: lang,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || t.journey.step3.connectError);
      }
      const data = await res.json();

      if (!data.is_safe) {
        setErrorMsg(
          `${t.journey.step3.guardrailPrefix} ${data.safety_reason || t.journey.step3.guardrailDefault} ${t.journey.step3.guardrailSuffix}`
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

  const activeConfig = persona ? t.journey.paths[persona] : null;
  const journeyIndex = t.journey.progress.findIndex((s) => s.key === step);

  const wallCounts = {
    all: wallPosts.length,
    survivor: wallPosts.filter((p) => p.persona === "survivor").length,
    bystander: wallPosts.filter((p) => p.persona === "bystander").length,
    changer: wallPosts.filter((p) => p.persona === "changer").length,
  };
  const visiblePosts =
    wallFilter === "all" ? wallPosts : wallPosts.filter((p) => p.persona === wallFilter);

  const NAV_ITEMS = [
    { label: t.nav.home, onClick: () => navigateSection("home"), active: view === "home" && activeSection === "top" },
    { label: t.nav.video, onClick: () => navigateSection("video"), active: view === "video" },
    {
      label: t.nav.audience,
      onClick: () => navigateSection("home", "our-audience"),
      active: view === "home" && activeSection === "our-audience",
    },
    {
      label: t.nav.about,
      onClick: () => navigateSection("home", "about-bullying"),
      active: view === "home" && activeSection === "about-bullying",
    },
  ];

  const TRUST_ICONS = [Lock, ShieldCheck, CheckCircle2];

  return (
    <div className="min-h-screen flex flex-col bg-[#eef5f7] text-[#112432] font-sans antialiased">
      <style>{MOTION_CSS}</style>

      {/* Safety bar */}
      <div className="bg-[#0e273c] text-white/90 text-xs sm:text-sm py-2.5 px-4">
        <p className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-center">
          <Phone className="w-3.5 h-3.5 shrink-0 text-amber-300" />
          <span>
            {t.safetyBarPrefix} <strong className="text-white">911</strong> {t.safetyBarSuffix}
          </span>
        </p>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#eef5f7]/85 backdrop-blur-md border-b border-[#0e273c]/[0.08]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => navigateSection("home")}
            className={`flex items-center gap-2.5 rounded-xl cursor-pointer shrink-0 ${FOCUS}`}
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
                className={`${BTN_BASE} ml-2 px-4 py-2 min-h-10 bg-[#0e273c] text-white hover:bg-[#1a3a55]`}
              >
                {t.nav.wall}
              </button>
            </nav>

            <LanguageToggle lang={lang} onChange={changeLanguage} ariaLabel={t.nav.langLabel} />

            <button
              type="button"
              onClick={quickExit}
              title={t.nav.quickExitTitle}
              className={`${BTN_BASE} min-h-10 px-3 bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 hover:border-rose-300`}
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">{t.nav.quickExit}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className={`lg:hidden grid place-items-center w-11 h-11 rounded-xl text-[#0e273c] hover:bg-white/70 ${FOCUS}`}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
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
              {t.nav.wall}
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
            <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-7">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/80 border border-[#3d7372]/15 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#3d7372]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3d7372]" />
                  {t.hero.badge}
                </span>

                <h1 className="isolate text-[2.5rem] sm:text-6xl font-extrabold tracking-[-0.035em] leading-[1.06] text-[#0e273c]">
                  {t.hero.titleLine1}
                  <br />
                  {t.hero.titleLine2Prefix}{" "}
                  <span className="relative whitespace-nowrap text-[#3d7372]">
                    {t.hero.titleLine2Highlight}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-2 -bottom-1 h-2 rounded-full bg-amber-300/60 -z-10"
                    />
                  </span>
                </h1>

                <p className="text-lg sm:text-xl text-[#3b5262] leading-relaxed max-w-xl">{t.hero.subtitle}</p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button type="button" onClick={startJourney} className={`${BTN_PRIMARY} group`}>
                    <span>{t.hero.primaryCta}</span>
                    <ArrowRight className="w-4 h-4 transition group-hover:translate-x-0.5" />
                  </button>
                  <button type="button" onClick={() => navigateSection("video")} className={`${BTN_SECONDARY} group`}>
                    <PlayCircle className="w-4 h-4 text-[#3d7372] transition-transform duration-200 group-hover:scale-110" />
                    <span>{t.hero.secondaryCta}</span>
                  </button>
                </div>

                <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#3b5262]">
                  {t.hero.trust.map((label, idx) => {
                    const Icon = TRUST_ICONS[idx] || CheckCircle2;
                    return (
                      <li key={label} className="inline-flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[#3d7372]" />
                        {label}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <aside aria-labelledby="hero-card-title" className="lg:col-span-5 min-w-0">
                <div className={`${CARD} p-6 sm:p-7`}>
                  <Eyebrow className="text-[#7a8d9a]">{t.hero.cardEyebrow}</Eyebrow>
                  <h2
                    id="hero-card-title"
                    className="mt-2 text-2xl font-extrabold tracking-tight leading-snug text-[#0e273c] text-balance"
                  >
                    {t.hero.cardTitle}
                  </h2>

                  <div className="mt-5 space-y-2">
                    {t.hero.cardPaths.map(({ title, desc, icon: Icon, action }) => (
                      <button
                        key={title}
                        type="button"
                        onClick={action === "wall" ? () => navigateSection("wall") : startJourney}
                        className={`group w-full flex items-center gap-4 rounded-2xl border border-[#0e273c]/[0.05] bg-[#f3f8f9] px-4 py-3 text-left transition ss-press duration-200 ease-out hover:bg-white hover:border-[#3d7372]/35 hover:shadow-md hover:translate-x-0.5 active:scale-[0.98] cursor-pointer ${FOCUS}`}
                      >
                        <span
                          className={`${TILE} w-11 h-11 transition duration-200 group-hover:bg-[#3d7372] group-hover:text-white group-hover:scale-105`}
                        >
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block font-extrabold text-[#0e273c] group-hover:text-[#2c5e5d] transition-colors">
                            {title}
                          </span>
                          <span className={`block text-sm ${TEXT_MUTED}`}>{desc}</span>
                        </span>
                        <ChevronRight className="w-5 h-5 text-[#9aabb6] transition duration-200 group-hover:translate-x-1 group-hover:text-[#3d7372]" />
                      </button>
                    ))}
                  </div>

                  <p className={`mt-5 pt-4 border-t border-[#0e273c]/[0.08] flex items-start gap-2 text-xs ${TEXT_MUTED}`}>
                    <Lock className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#3d7372]" />
                    <span>{t.hero.cardFooter}</span>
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
                  <Eyebrow>{t.how.eyebrow}</Eyebrow>
                  <h2 id="how-title" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0e273c]">
                    {t.how.title}
                  </h2>
                </div>
                <p className={`text-sm max-w-sm ${TEXT_MUTED}`}>{t.how.note}</p>
              </div>

              <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
                {t.how.steps.map(({ icon: Icon, title, desc }, i) => (
                  <li key={title} className="group relative flex gap-4 md:flex-col rounded-2xl p-2 -m-2 transition">
                    {i < t.how.steps.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden md:block absolute top-8 left-18 right-0 h-px bg-gradient-to-r from-[#3d7372]/30 to-transparent"
                      />
                    )}
                    <span
                      className={`${TILE} relative w-12 h-12 rounded-2xl transition duration-200 group-hover:bg-[#3d7372] group-hover:text-white group-hover:scale-105`}
                    >
                      <Icon className="w-6 h-6" />
                      <span className="absolute -top-1.5 -right-1.5 grid place-items-center w-5 h-5 rounded-full bg-[#0e273c] text-white text-[10px] font-extrabold">
                        {i + 1}
                      </span>
                    </span>
                    <div>
                      <h3 className="font-extrabold text-[#0e273c] group-hover:text-[#2c5e5d] transition-colors">
                        {title}
                      </h3>
                      <p className={`mt-1 text-sm leading-relaxed ${TEXT_MUTED}`}>{desc}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8 pt-6 border-t border-[#0e273c]/[0.08] flex flex-col sm:flex-row sm:items-center gap-3">
                <button type="button" onClick={startJourney} className={`${BTN_PRIMARY} group`}>
                  {t.how.cta} <ArrowRight className="w-4 h-4 transition group-hover:translate-x-0.5" />
                </button>
                <span className={`text-xs ${TEXT_MUTED}`}>{t.how.timeNote}</span>
              </div>
            </div>
          </section>

          {/* Our Audience */}
          <section id="our-audience" className="bg-white border-y border-[#0e273c]/[0.08] scroll-mt-20">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 space-y-10">
              <SectionHeading eyebrow={t.audience.eyebrow} title={t.audience.title} center>
                {t.audience.subtitle}
              </SectionHeading>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {t.audience.cards.map(({ title, subtitle, icon: Icon }) => (
                  <button
                    key={title}
                    type="button"
                    onClick={startJourney}
                    className={`group flex flex-col items-start rounded-2xl border border-[#0e273c]/[0.09] bg-[#f7fafb] p-6 text-left transition hover:bg-white ss-press hover:-translate-y-1 active:translate-y-0 active:scale-[0.98] duration-200 ease-out hover:shadow-[0_22px_44px_-18px_rgba(14,39,60,0.25)] hover:border-[#3d7372]/40 cursor-pointer ${FOCUS}`}
                  >
                    <span
                      className={`${TILE} w-12 h-12 transition duration-200 group-hover:bg-[#3d7372] group-hover:text-white group-hover:scale-105`}
                    >
                      <Icon className="w-6 h-6" />
                    </span>
                    <h3 className="mt-5 font-extrabold text-base leading-snug text-[#0e273c] group-hover:text-[#2c5e5d] transition-colors lg:min-h-[2.75rem]">
                      {title}
                    </h3>
                    <p className={`mt-1 text-sm ${TEXT_MUTED}`}>{subtitle}</p>
                    <span className="mt-auto pt-4 inline-flex items-center gap-1 text-sm font-bold text-[#3d7372]">
                      {t.audience.cta} <ArrowRight className="w-3.5 h-3.5 transition duration-200 group-hover:translate-x-1" />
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
                <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} compact>
                  {t.about.subtitle}
                </SectionHeading>
              </div>
              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {t.about.types.map(({ key, title, desc, icon: Icon, videoId, watchUrl }) => {
                  const theme = BULLYING_TYPE_THEMES[key] || BULLYING_TYPE_THEMES.physical;
                  return (
                    <article
                      key={title}
                      className={`group ${CARD} rounded-2xl p-6 flex flex-col transition duration-200 ease-out ${theme.cardHover}`}
                    >
                      <span
                        className={`grid place-items-center w-10 h-10 rounded-xl shrink-0 transition duration-200 group-hover:scale-105 ${theme.tile}`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <h3 className="mt-4 font-extrabold text-[#0e273c] transition-colors">{title}</h3>
                      <p className={`mt-1.5 text-sm leading-relaxed ${TEXT_MUTED}`}>{desc}</p>

                      <div className="mt-auto pt-4">
                        <button
                          type="button"
                          onClick={() => setActiveVideo({ title, videoId, watchUrl })}
                          className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-extrabold transition duration-150 active:scale-95 cursor-pointer ${FOCUS} ${theme.pill} ${theme.action}`}
                        >
                          <PlayCircle className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                          <span>{t.about.watchVideo}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </article>
                  );
                })}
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
                  {t.closing.title}
                </h2>
                <p className="mt-2 text-white/70">{t.closing.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={startJourney}
                className={`${BTN_BASE} relative px-6 py-3 bg-white text-[#0e273c] hover:bg-[#dceceb] shrink-0 focus-visible:ring-offset-[#0e273c]`}
              >
                {t.closing.cta} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        </main>
      )}

      {/* AWARENESS VIDEO */}
      {view === "video" && (
        <main className="ss-enter flex-1 w-full max-w-4xl mx-auto px-5 sm:px-8 py-12 space-y-6">
          <BackButton onClick={() => navigateSection("home")}>{t.videoPage.back}</BackButton>

          <div className={`${CARD} p-7 sm:p-9 space-y-6`}>
            <div className="space-y-2">
              <Eyebrow>{t.videoPage.eyebrow}</Eyebrow>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0e273c] text-balance">
                {t.videoPage.title}
              </h1>
              <p className={`text-base leading-relaxed ${TEXT_MUTED}`}>{t.videoPage.subtitle}</p>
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

            <div className="pt-4 border-t border-[#0e273c]/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className={`text-sm ${TEXT_MUTED}`}>{t.videoPage.note}</p>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={startJourney} className={`${BTN_PRIMARY} group`}>
                  {t.videoPage.primaryCta} <ArrowRight className="w-4 h-4 transition group-hover:translate-x-0.5" />
                </button>
                <button type="button" onClick={() => navigateSection("wall")} className={BTN_SECONDARY}>
                  {t.videoPage.secondaryCta}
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
              <Eyebrow>{t.wallPage.eyebrow}</Eyebrow>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0e273c] mt-2 flex items-center gap-3">
                {t.wallPage.title}
                {!wallLoading && !wallError && wallPosts.length > 0 && (
                  <span className="rounded-full bg-[#dceceb] px-2.5 py-0.5 text-sm font-bold text-[#2c5e5d] tabular-nums">
                    {wallPosts.length}
                  </span>
                )}
              </h1>
              <p className={`mt-2 ${TEXT_MUTED}`}>{t.wallPage.subtitle}</p>
            </div>
            <button type="button" onClick={startJourney} className={`${BTN_PRIMARY} shrink-0`}>
              <Send className="w-4 h-4" /> {t.wallPage.cta}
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
              <p className="font-extrabold text-[#0e273c]">{t.wallPage.errorTitle}</p>
              <p className={`text-sm ${TEXT_MUTED}`}>{t.wallPage.errorDesc}</p>
              <button type="button" onClick={retryWall} className={`${BTN_SECONDARY} mt-2`}>
                <RefreshCw className="w-4 h-4" /> {t.wallPage.retry}
              </button>
            </div>
          ) : wallPosts.length > 0 ? (
            <div className="space-y-5">
              <div role="group" aria-label="Filter stories" className="flex flex-wrap gap-2">
                {t.wallPage.filters.map(({ key, label }) => {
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
                          : "bg-white text-[#3b5262] border border-[#0e273c]/12 hover:border-[#3d7372]/40 hover:text-[#0e273c]"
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
                <p className={`${CARD} rounded-2xl p-8 text-center text-sm ${TEXT_MUTED}`}>{t.wallPage.emptyCategory}</p>
              ) : (
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
                  {visiblePosts.map((item) => {
                    const isChanger = item.persona === "changer";
                    const isBystander = item.persona === "bystander";
                    return (
                      <figure
                        key={item.id}
                        className={`ss-enter ${CARD} rounded-2xl p-6 mb-5 break-inside-avoid flex flex-col gap-5 transition hover:-translate-y-0.5 hover:shadow-[0_22px_44px_-18px_rgba(14,39,60,0.28)]`}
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
                              ? t.wallPage.badges.changer
                              : isBystander
                              ? t.wallPage.badges.bystander
                              : t.wallPage.badges.survivor}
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
              <p className="font-extrabold text-[#0e273c]">{t.wallPage.emptyTitle}</p>
              <p className={`text-sm ${TEXT_MUTED}`}>{t.wallPage.emptyDesc}</p>
              <button type="button" onClick={startJourney} className={`${BTN_PRIMARY} mt-2`}>
                {t.hero.primaryCta}
              </button>
            </div>
          )}
        </main>
      )}

      {/* GUIDED JOURNEY */}
      {view === "journey" && (
        <main className="ss-enter flex-1 w-full max-w-3xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
          {step !== "final" && (
            <ol aria-label="Journey progress" className="mb-8 grid grid-cols-3 gap-2">
              {t.journey.progress.map(({ key, label }, i) => {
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

          {/* STEP 1 */}
          {step === "gate" && (
            <div className="ss-enter space-y-6">
              <BackButton onClick={() => navigateSection("home")}>{t.journey.backHome}</BackButton>

              <div className={`${CARD} p-7 sm:p-9 space-y-3`}>
                <Eyebrow>{t.journey.step1.eyebrow}</Eyebrow>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0e273c]">
                  {t.journey.step1.title}
                </h1>
                <p className={`text-base leading-relaxed ${TEXT_MUTED}`}>{t.journey.step1.subtitle}</p>
              </div>

              {knowsBullying === null ? (
                <div className="ss-enter grid sm:grid-cols-2 gap-4">
                  {[
                    { value: true, title: t.journey.step1.yesTitle, desc: t.journey.step1.yesDesc },
                    { value: false, title: t.journey.step1.noTitle, desc: t.journey.step1.noDesc },
                  ].map((opt) => (
                    <button
                      key={opt.title}
                      type="button"
                      onClick={() => setKnowsBullying(opt.value)}
                      className={`group flex flex-col ${CARD} rounded-2xl p-6 text-left transition hover:border-[#3d7372]/45 ss-press hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] duration-200 ease-out cursor-pointer ${FOCUS}`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="text-xl font-extrabold text-[#3d7372]">{opt.title}</span>
                        <ChevronRight className="w-5 h-5 text-[#9aabb6] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#3d7372]" />
                      </div>
                      <p className={`mt-1 text-sm ${TEXT_MUTED}`}>{opt.desc}</p>
                    </button>
                  ))}
                </div>
              ) : (
                <div className={`ss-enter ${CARD} p-7 sm:p-9 space-y-6`}>
                  {knowsBullying ? (
                    <div className="space-y-4 text-base text-[#1e3545] leading-relaxed">
                      <p className="font-bold text-[#3d7372]">{t.journey.step1.yesLead}</p>
                      <p>
                        {t.journey.step1.yesBody1}{" "}
                        <strong className="text-[#0e273c]">{t.journey.step1.yesBodyStrong}</strong>
                        {t.journey.step1.yesBody2}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4 text-base text-[#1e3545] leading-relaxed">
                      <p className="font-bold text-[#3d7372]">{t.journey.step1.noLead}</p>
                      <p>
                        {t.journey.step1.noBody1Prefix}{" "}
                        <strong className="text-[#0e273c]">{t.journey.step1.noBody1Strong}</strong>{" "}
                        {t.journey.step1.noBody1Suffix}
                      </p>
                      <p>{t.journey.step1.noBody2}</p>
                      <div className="grid sm:grid-cols-2 gap-3 pt-1">
                        {t.about.types.map(({ title, desc, icon: Icon }) => (
                          <div key={title} className="flex gap-3 rounded-2xl bg-[#f3f8f9] p-4 border border-[#dceceb]">
                            <Icon className="w-5 h-5 shrink-0 text-[#3d7372] mt-0.5" />
                            <div>
                              <div className="font-bold text-[#0e273c] text-sm">{title}</div>
                              <div className={`text-sm mt-0.5 ${TEXT_MUTED}`}>{desc}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <p className={`text-sm pt-1 ${TEXT_MUTED}`}>{t.journey.step1.noFooter}</p>
                    </div>
                  )}

                  <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                    <button type="button" onClick={() => setKnowsBullying(null)} className={BTN_SECONDARY}>
                      <ArrowLeft className="w-4 h-4" /> {t.journey.back}
                    </button>
                    <button type="button" onClick={() => goToStep("persona")} className={`${BTN_PRIMARY} sm:flex-1`}>
                      {t.journey.continue} <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 2 */}
          {step === "persona" && (
            <div className="ss-enter space-y-6">
              <BackButton onClick={() => goToStep("gate")}>{t.journey.back}</BackButton>

              <div className={`${CARD} p-7 sm:p-8`}>
                <Eyebrow>{t.journey.step2.eyebrow}</Eyebrow>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0e273c]">{t.journey.step2.title}</h2>
                <p className={`mt-1 ${TEXT_MUTED}`}>{t.journey.step2.subtitle}</p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                {t.journey.step2.cards.map(({ key, icon: Icon, title, desc }) => {
                  const theme = PERSONA_THEME[key] || PERSONA_THEME.survivor;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectPersona(key)}
                      className={`group flex flex-col items-start ${CARD} p-6 text-left transition ${theme.cardHover} ss-press active:translate-y-0 active:scale-[0.98] duration-200 ease-out cursor-pointer ${FOCUS}`}
                    >
                      <span
                        className={`grid place-items-center w-12 h-12 rounded-2xl shrink-0 transition duration-200 group-hover:scale-105 ${theme.tile}`}
                      >
                        <Icon className="w-6 h-6" />
                      </span>
                      <div className="mt-5 font-extrabold text-lg text-[#0e273c]">{title}</div>
                      <p className={`mt-2 text-sm leading-relaxed ${TEXT_MUTED}`}>{desc}</p>
                      <span className={`mt-auto pt-5 inline-flex items-center gap-1 text-sm font-bold ${theme.accentText}`}>
                        {t.journey.step2.chooseCta}{" "}
                        <ArrowRight className="w-3.5 h-3.5 transition duration-200 group-hover:translate-x-1" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === "action" && activeConfig && (
            <div className="ss-enter space-y-6">
              <BackButton onClick={() => goToStep("persona")}>{t.journey.back}</BackButton>

              <div className={`${CARD} p-7 sm:p-8 space-y-3`}>
                <Eyebrow>
                  {t.journey.step3.eyebrowPrefix} {activeConfig.label}
                </Eyebrow>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0e273c] leading-snug text-balance">
                  {activeConfig.headline}
                </h2>
                <p className={`text-base leading-relaxed ${TEXT_MUTED}`}>{activeConfig.intro}</p>
              </div>

              <section aria-labelledby="what-to-do" className="space-y-3">
                <h3 id="what-to-do" className="px-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#3d7372]">
                  {t.journey.step3.whatToDo}
                </h3>
                {activeConfig.steps.map((item, idx) => {
                  const isOpen = openAccordion === idx;
                  const panelId = `step-panel-${idx}`;
                  return (
                    <div
                      key={item.title}
                      className={`bg-white rounded-2xl border overflow-hidden transition-colors ${
                        isOpen ? "border-[#3d7372]/40 shadow-sm" : "border-[#0e273c]/[0.09]"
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
                <Eyebrow>{t.journey.step3.wallEyebrow}</Eyebrow>
                <label htmlFor="reflection" className="block text-lg font-bold text-[#0e273c] leading-snug">
                  {activeConfig.promptLabel}
                </label>

                <div className="flex flex-wrap items-center gap-2">
                  <span className={`inline-flex items-center gap-1 text-xs font-semibold ${TEXT_MUTED}`}>
                    <Sparkles className="w-3.5 h-3.5 text-[#3d7372]" /> {t.journey.step3.needStart}
                  </span>
                  {activeConfig.prompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => addPrompt(prompt)}
                      className={`ss-press rounded-full border border-[#3d7372]/25 bg-[#f3f8f9] px-3 py-1.5 text-xs font-semibold text-[#2c5e5d] transition duration-150 hover:bg-[#dceceb] hover:border-[#3d7372]/50 active:scale-95 cursor-pointer ${FOCUS}`}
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
                      <Lock className="w-3 h-3" /> {t.journey.step3.privacyHint}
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
                      <span>{t.journey.step3.submitting}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{t.journey.step3.submit}</span>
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
                  <span>{t.journey.final.noteTitle}</span>
                </div>
                <p className="text-lg text-[#1e3545] leading-relaxed">{aiResult.empathy_response}</p>
                {aiResult.ethical_principle && (
                  <p className={`pt-2 border-t border-[#0e273c]/[0.08] text-xs sm:text-sm ${TEXT_MUTED}`}>
                    <strong className="text-[#0e273c]">{t.journey.final.principleLabel}</strong>{" "}
                    {aiResult.ethical_principle}
                  </p>
                )}
              </div>

              <div className={`${CARD} p-6 sm:p-7 flex flex-col sm:flex-row gap-4 sm:items-center`}>
                <span className="grid place-items-center w-12 h-12 shrink-0 rounded-2xl bg-rose-50 text-rose-600">
                  <Phone className="w-6 h-6" />
                </span>
                <div className="flex-1">
                  <h3 className="font-extrabold text-[#0e273c]">{t.journey.final.hotlineTitle}</h3>
                  <p className={`mt-1 text-sm leading-relaxed ${TEXT_MUTED}`}>
                    {t.journey.final.hotlinePart1} <strong className="text-[#0e273c]">1553</strong>{" "}
                    {t.journey.final.hotlinePart2} <strong className="text-[#0e273c]">911</strong>{" "}
                    {t.journey.final.hotlinePart3}
                  </p>
                </div>
              </div>

              <div className={`${CARD} p-8 sm:p-10 text-center space-y-4`}>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0e273c] text-balance">
                  {t.journey.final.thanksTitle}
                </h3>
                <p className={`max-w-xl mx-auto leading-relaxed ${TEXT_MUTED}`}>{t.journey.final.thanksBody}</p>
                <div className="pt-3 flex flex-col sm:flex-row justify-center gap-3">
                  <button type="button" onClick={() => navigateSection("wall")} className={BTN_PRIMARY}>
                    <Users className="w-4 h-4" /> {t.journey.final.viewWall}
                  </button>
                  <button type="button" onClick={() => navigateSection("home")} className={BTN_SECONDARY}>
                    {t.journey.final.backHome}
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* Video modal for bullying types */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="bullying-video-modal-title"
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 bg-[#0e273c]/70 backdrop-blur-xs p-4 sm:p-6 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`ss-enter ${CARD} w-full max-w-2xl p-6 sm:p-7 space-y-5`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <Eyebrow>{t.about.eyebrow}</Eyebrow>
                <h3 id="bullying-video-modal-title" className="mt-1 text-xl sm:text-2xl font-extrabold text-[#0e273c]">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label={t.about.closeModal}
                className={`grid place-items-center w-10 h-10 rounded-xl text-[#0e273c] hover:bg-[#eef5f7] cursor-pointer ${FOCUS}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-[#0e273c] aspect-video shadow-md">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.videoId}?rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="pt-2 border-t border-[#0e273c]/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className={`text-xs ${TEXT_MUTED}`}>{t.about.modalNote}</p>
              <a
                href={activeVideo.watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BTN_SECONDARY} shrink-0 text-xs`}
              >
                <ExternalLink className="w-4 h-4 text-[#3d7372]" />
                <span>{t.about.openOnYoutube}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-auto bg-[#0e273c] text-white/70">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm">
          <div className="flex items-center gap-2.5 text-white">
            <Shield className="w-5 h-5 text-[#8cc5c3]" />
            <span className="font-extrabold">SafeSpace</span>
            <span className="text-white/50">{t.footer.tagline}</span>
          </div>
          <p className="text-xs text-white/50 max-w-sm">{t.footer.disclaimer}</p>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-white/45">
            <p>
              © {CURRENT_YEAR} <span className="font-semibold text-white/70">SafeSpace</span>. {t.footer.rights}
            </p>
            <p>{t.footer.madeWith}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}