import { ArrowRight, Sparkles } from 'lucide-react';

import { heroFloatingSkills } from '@/data/content';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-12">
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/hero-background.mp4" type="video/mp4" />
      </video>

      {/* Translucent overlay keeps the existing text readable */}
      <div className="absolute inset-0 bg-white/80" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50/45 via-white/35 to-accent-50/40" />
      <div className="absolute inset-0 bg-dot opacity-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-primary-200/25 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-gradient-to-t from-accent-100/25 to-transparent rounded-full blur-3xl" />

      {/* Floating skill tags */}
      {heroFloatingSkills.map((skill) => (
        <div
          key={skill.name}
          className={`hidden md:flex absolute items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/80 backdrop-blur-md border border-ink-200/50 shadow-lg shadow-ink-200/20 animate-float-slow z-10`}
          style={{
            top: skill.top,
            left: skill.left,
            right: skill.right,
            bottom: skill.bottom,
            animationDelay: skill.delay,
            animationDuration: skill.duration,
          }}
        >
          <span className="w-2 h-2 rounded-full bg-gradient-to-br from-primary-400 to-primary-600" />
          <span className="text-sm font-600 text-ink-700">{skill.name}</span>
        </div>
      ))}

      <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Content */}
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-md border border-primary-200/60 shadow-sm mb-6">
              <Sparkles className="w-4 h-4 text-accent-500" />
              <span className="text-sm font-500 text-ink-600">Peer-to-peer student skill exchange</span>
            </div>
            <h1 className="font-display font-800 text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-ink-900 text-balance mb-6">
              Learn a Skill.
              <br />
              Share a Skill.
              <br />
              <span className="gradient-text">Grow Together.</span>
            </h1>
            <p className="text-lg text-ink-500 leading-relaxed max-w-md mb-8">
              SkillSwap connects students who want to learn with students who have skills to share.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
              <a
                href="#get-started"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-primary-500 to-primary-700 text-white font-600 text-base shadow-xl shadow-primary-500/25 hover:shadow-2xl hover:shadow-primary-500/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <a
                href="#explore"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-ink-700 font-600 text-base border border-ink-200 shadow-sm hover:border-primary-300 hover:text-primary-700 hover:shadow-md transition-all duration-300"
              >
                Explore Skills
              </a>
            </div>
          </div>

          {/* Right: Visual */}
          <div className="relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-lg">
              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-200/40 to-accent-200/30 rounded-[2.5rem] blur-2xl" />

              {/* Student A card */}
              <div className="relative bg-white/90 backdrop-blur-xl rounded-2xl border border-ink-200/50 shadow-2xl shadow-ink-300/20 p-5 mb-4 animate-float-medium">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-700 text-sm">
                    A
                  </div>
                  <div>
                    <p className="font-600 text-sm text-ink-800">Student A</p>
                    <p className="text-xs text-ink-400">Computer Science</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="text-[10px] font-600 uppercase tracking-wider text-primary-600 mb-1.5">Teaches</p>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-lg bg-primary-50 text-primary-700 text-xs font-500">Java</span>
                      <span className="px-2.5 py-1 rounded-lg bg-primary-50 text-primary-700 text-xs font-500">Python</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-600 uppercase tracking-wider text-accent-600 mb-1.5">Wants to learn</p>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-lg bg-accent-50 text-accent-700 text-xs font-500">UI/UX</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Swap connector */}
              <div className="flex flex-col items-center -my-2 relative z-10">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary-500 to-primary-700 shadow-lg shadow-primary-500/30">
                  <svg className="w-4 h-4 text-white animate-swap-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 5v14M5 12l7-7 7 7" />
                  </svg>
                  <span className="text-white text-xs font-700 tracking-wide">SWAP</span>
                  <svg className="w-4 h-4 text-white animate-swap-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ animationDirection: 'reverse' }}>
                    <path d="M12 5v14M5 12l7-7 7 7" />
                  </svg>
                </div>
              </div>

              {/* Student B card */}
              <div className="relative bg-white/90 backdrop-blur-xl rounded-2xl border border-ink-200/50 shadow-2xl shadow-ink-300/20 p-5 mt-4 animate-float-slow" style={{ animationDelay: '1.5s' }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-700 text-sm">
                    B
                  </div>
                  <div>
                    <p className="font-600 text-sm text-ink-800">Student B</p>
                    <p className="text-xs text-ink-400">Design</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="text-[10px] font-600 uppercase tracking-wider text-primary-600 mb-1.5">Teaches</p>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-lg bg-primary-50 text-primary-700 text-xs font-500">UI/UX</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-600 uppercase tracking-wider text-accent-600 mb-1.5">Wants to learn</p>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-lg bg-accent-50 text-accent-700 text-xs font-500">Python</span>
                      <span className="px-2.5 py-1 rounded-lg bg-accent-50 text-accent-700 text-xs font-500">Java</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
