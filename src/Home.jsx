import React from "react";
import { ArrowRight, MessageSquareHeart } from "lucide-react";

export default function Home({ onNavigate }) {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="neu-card p-7 sm:p-10 space-y-6">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
          SafeSpace
        </span>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
          Stand Up. Speak Out. <span className="text-[var(--accent)]">Heal Together.</span>
        </h1>

        <div className="space-y-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
          <p>
            Bullying leaves marks no one sees—scars that linger long after the noise fades. Whether you’re
            carrying the heavy weight of being bullied or ready to leave a past of hurting others behind, this
            is your safe space.
          </p>
          <p>
            Share your unfiltered truth on our Freedom Wall, read the real experiences of others, and break
            the silence that keeps the cycle alive.
          </p>
          <p className="font-semibold text-[var(--text-primary)]">
            Join our movement and take a bold stand for real change—because healing starts the moment we
            choose to speak, and choose to be better.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => onNavigate("journey")}
            className="neu-btn px-6 py-4 font-extrabold text-sm sm:text-base text-[var(--accent)] inline-flex items-center gap-2.5 cursor-pointer"
          >
            <span>Enter SafeSpace</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate("wall")}
            className="neu-btn px-6 py-4 font-bold text-sm sm:text-base inline-flex items-center gap-2.5 cursor-pointer"
          >
            <MessageSquareHeart className="w-4 h-4 text-rose-500" />
            <span>Freedom Wall</span>
          </button>
        </div>
      </div>
    </div>
  );
}