const students = [
  { initials: 'AR', name: 'Aanya', teaches: 'Java', learns: 'UI/UX', color: 'from-blue-400 to-blue-600', pos: 'top-0 left-1/2 -translate-x-1/2' },
  { initials: 'MK', name: 'Marcus', teaches: 'React', learns: 'Python', color: 'from-amber-400 to-amber-600', pos: 'top-1/4 left-0' },
  { initials: 'SL', name: 'Sofia', teaches: 'UI/UX', learns: 'SQL', color: 'from-rose-400 to-rose-600', pos: 'top-1/4 right-0' },
  { initials: 'JL', name: 'James', teaches: 'Python', learns: 'Music', color: 'from-emerald-400 to-emerald-600', pos: 'bottom-1/4 left-0' },
  { initials: 'PC', name: 'Priya', teaches: 'Music', learns: 'React', color: 'from-violet-400 to-violet-600', pos: 'bottom-1/4 right-0' },
  { initials: 'DH', name: 'David', teaches: 'SQL', learns: 'Java', color: 'from-cyan-400 to-cyan-600', pos: 'bottom-0 left-1/2 -translate-x-1/2' },
];

export default function Community() {
  return (
    <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-to-b from-primary-50/40 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <p className="reveal text-sm font-600 uppercase tracking-widest text-primary-600 mb-3">Community</p>
        <h2 className="reveal reveal-delay-1 font-display font-800 text-3xl sm:text-4xl lg:text-5xl text-ink-900 leading-tight tracking-tight mb-5 text-balance max-w-3xl mx-auto">
          Your next skill could be taught by someone sitting just a few seats away.
        </h2>
        <p className="reveal reveal-delay-2 text-lg text-ink-500 leading-relaxed mb-16 max-w-2xl mx-auto">
          Turn the knowledge within your student community into opportunities to learn, teach and connect.
        </p>

        {/* Network visualization */}
        <div className="reveal reveal-delay-3 relative h-[340px] sm:h-[400px] max-w-2xl mx-auto">
          {/* Connecting lines */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="none">
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#14b8a6" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            {/* Center to each node */}
            <line x1="200" y1="200" x2="200" y2="40" stroke="url(#lineGrad)" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="200" y1="200" x2="60" y2="120" stroke="url(#lineGrad)" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="200" y1="200" x2="340" y2="120" stroke="url(#lineGrad)" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="200" y1="200" x2="60" y2="280" stroke="url(#lineGrad)" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="200" y1="200" x2="340" y2="280" stroke="url(#lineGrad)" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="200" y1="200" x2="200" y2="360" stroke="url(#lineGrad)" strokeWidth="1.5" strokeDasharray="4 4" />
          </svg>

          {/* Center hub */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-2xl shadow-primary-500/30">
              <div className="absolute inset-0 rounded-full bg-primary-500/30 blur-xl animate-pulse-soft" />
              <span className="relative text-white font-700 text-sm">SKILL</span>
            </div>
          </div>

          {/* Student nodes */}
          {students.map((s, idx) => (
            <div
              key={s.initials}
              className={`absolute ${s.pos} animate-float-slow`}
              style={{ animationDelay: `${idx * 0.4}s`, animationDuration: `${5 + idx * 0.5}s` }}
            >
              <div className="flex flex-col items-center gap-1.5">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${s.color} flex items-center justify-center text-white font-600 text-sm shadow-lg`}>
                  {s.initials}
                </div>
                <div className="bg-white/90 backdrop-blur-md rounded-lg px-2 py-0.5 shadow-sm border border-ink-100">
                  <p className="text-[10px] font-600 text-ink-600">{s.teaches} → {s.learns}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
