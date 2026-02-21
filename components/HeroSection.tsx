"use client";

interface HeroSectionProps {
  onCTAClick: () => void;
}

export default function HeroSection({ onCTAClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center text-center px-4 pt-20 pb-16">
      {/* Decorative ring */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="w-[700px] h-[700px] rounded-full border border-brand-red/5 animate-spin-slow" />
        <div className="absolute w-[500px] h-[500px] rounded-full border border-brand-orange/5" style={{ animationDuration: "12s" }} />
      </div>

      {/* Badge */}
      <div className="relative mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-700 border border-brand-red/20 text-xs font-semibold text-brand-red uppercase tracking-widest">
        <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
        AI-Powered · Free Forever
      </div>

      {/* Main headline */}
      <h1 className="relative font-display text-[clamp(56px,12vw,120px)] leading-none tracking-tight mb-6">
        <span className="block text-white">GET MORE</span>
        <span className="block shimmer-text">MATCHES.</span>
        <span className="block text-white/90" style={{ fontSize: "0.6em" }}>INSTANTLY.</span>
      </h1>

      {/* Subtext */}
      <p className="relative max-w-lg text-gray-400 text-lg font-light leading-relaxed mb-10">
        AI-optimized dating bios, prompts, and openers in seconds.{" "}
        <span className="text-gray-300">Stop swiping in the dark.</span>
      </p>

      {/* Stats row */}
      <div className="relative flex items-center gap-8 mb-12 text-center">
        {[
          { num: "3", label: "Bio Versions" },
          { num: "5", label: "Openers" },
          { num: "3", label: "Hinge Prompts" },
        ].map((stat) => (
          <div key={stat.label} className="flex flex-col items-center">
            <span className="font-display text-4xl text-white">{stat.num}</span>
            <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider mt-1">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <button onClick={onCTAClick} className="btn-primary text-base px-10 py-5 text-lg">
        <span>Rewrite My Profile</span>
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <p className="mt-4 text-xs text-gray-600">No signup required · Instant results</p>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs text-gray-600 uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gray-600 to-transparent" />
      </div>
    </section>
  );
}
