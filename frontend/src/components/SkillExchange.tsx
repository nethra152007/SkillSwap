export default function SkillExchange() {
  return (
    <section className="relative py-24 lg:py-32 bg-ink-900 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid opacity-[0.07]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary-600/20 rounded-full blur-3xl" />
      <div className="absolute top-1/4 left-1/4 w-3 h-3 rounded-full bg-primary-400 animate-pulse-soft" />
      <div className="absolute bottom-1/4 right-1/4 w-3 h-3 rounded-full bg-accent-400 animate-pulse-soft" style={{ animationDelay: '1s' }} />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="reveal text-sm font-600 uppercase tracking-widest text-primary-400 mb-3">Skill Exchange</p>
          <h2 className="reveal reveal-delay-1 font-display font-800 text-3xl sm:text-4xl lg:text-5xl text-white leading-tight tracking-tight text-balance">
            Everyone has something to teach.
            <br />
            <span className="gradient-text">Everyone has something to learn.</span>
          </h2>
        </div>

        <div className="flex flex-col items-center gap-0 lg:flex-row lg:items-stretch lg:justify-center lg:gap-0">
          {/* Student A */}
          <div className="reveal reveal-delay-2 relative w-full max-w-sm bg-ink-800/80 backdrop-blur-xl rounded-2xl border border-ink-700/50 shadow-2xl p-6 lg:mx-0">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-700">
                A
              </div>
              <div>
                <p className="font-600 text-white">Student A</p>
                <p className="text-xs text-ink-400">Computer Science • Year 2</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-600 uppercase tracking-wider text-primary-400 mb-2">Teaches</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 rounded-lg bg-primary-500/15 text-primary-300 text-sm font-500 border border-primary-500/20">Java</span>
                  <span className="px-3 py-1.5 rounded-lg bg-primary-500/15 text-primary-300 text-sm font-500 border border-primary-500/20">Python</span>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-600 uppercase tracking-wider text-accent-400 mb-2">Wants to learn</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 rounded-lg bg-accent-500/15 text-accent-300 text-sm font-500 border border-accent-500/20">UI/UX</span>
                </div>
              </div>
            </div>
          </div>

          {/* Swap connector */}
          <div className="reveal reveal-delay-3 flex items-center justify-center py-6 lg:py-0 lg:px-8">
            <div className="flex lg:flex-col items-center gap-3">
              {/* Vertical line top */}
              <div className="hidden lg:block w-0.5 h-12 bg-gradient-to-b from-transparent via-primary-500/50 to-primary-500" />
              {/* Swap badge */}
              <div className="relative flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-primary-500 to-primary-700 shadow-2xl shadow-primary-500/30">
                <div className="absolute inset-0 rounded-full bg-primary-500/30 blur-xl animate-pulse-soft" />
                <svg className="w-5 h-5 text-white animate-swap-arrow relative" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12l7-7 7 7" />
                </svg>
                <span className="text-white text-sm font-700 tracking-wider relative">SKILL SWAP</span>
                <svg className="w-5 h-5 text-white animate-swap-arrow relative" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ animationDirection: 'reverse' }}>
                  <path d="M12 5v14M5 12l7-7 7 7" />
                </svg>
              </div>
              {/* Vertical line bottom */}
              <div className="hidden lg:block w-0.5 h-12 bg-gradient-to-t from-transparent via-primary-500/50 to-primary-500" />
            </div>
          </div>

          {/* Student B */}
          <div className="reveal reveal-delay-4 relative w-full max-w-sm bg-ink-800/80 backdrop-blur-xl rounded-2xl border border-ink-700/50 shadow-2xl p-6 lg:mx-0">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-700">
                B
              </div>
              <div>
                <p className="font-600 text-white">Student B</p>
                <p className="text-xs text-ink-400">Design • Year 3</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-600 uppercase tracking-wider text-primary-400 mb-2">Teaches</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 rounded-lg bg-primary-500/15 text-primary-300 text-sm font-500 border border-primary-500/20">UI/UX</span>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-600 uppercase tracking-wider text-accent-400 mb-2">Wants to learn</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 rounded-lg bg-accent-500/15 text-accent-300 text-sm font-500 border border-accent-500/20">Python</span>
                  <span className="px-3 py-1.5 rounded-lg bg-accent-500/15 text-accent-300 text-sm font-500 border border-accent-500/20">Java</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
