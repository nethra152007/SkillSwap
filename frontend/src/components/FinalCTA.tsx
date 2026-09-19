import { ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  const handleGetStarted = () => {
    window.dispatchEvent(new Event('skillswap-open-signup'));
  };

  return (
    <section id="get-started" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-700 via-primary-800 to-ink-900" />
      <div className="absolute inset-0 bg-grid opacity-[0.08]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-primary-400/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[300px] bg-gradient-to-t from-accent-500/10 to-transparent rounded-full blur-3xl" />

      {/* Floating skill tags */}
      {['Java', 'Python', 'UI/UX', 'React', 'Music', 'SQL'].map((tag, idx) => (
        <div
          key={tag}
          className="hidden md:flex absolute items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/80 text-sm font-500 animate-float-slow"
          style={{
            top: `${15 + idx * 12}%`,
            left: idx % 2 === 0 ? '8%' : 'auto',
            right: idx % 2 === 1 ? '8%' : 'auto',
            animationDelay: `${idx * 0.5}s`,
            animationDuration: `${5 + idx * 0.5}s`,
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent-400" />
          {tag}
        </div>
      ))}

      <div className="relative max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <div className="reveal inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6">
          <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse-soft" />
          <span className="text-sm font-500 text-white/80">Join the SkillSwap community</span>
        </div>

        <h2 className="reveal reveal-delay-1 font-display font-800 text-3xl sm:text-4xl lg:text-5xl text-white leading-tight tracking-tight mb-5 text-balance">
          Ready to exchange your skills?
        </h2>

        <p className="reveal reveal-delay-2 text-lg text-white/70 leading-relaxed mb-10 max-w-xl mx-auto">
          Join SkillSwap and start learning from the people around you.
        </p>

        <div className="reveal reveal-delay-3 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <button
            type="button"
            onClick={handleGetStarted}
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-ink-900 font-700 text-base shadow-2xl hover:shadow-white/20 hover:-translate-y-0.5 transition-all duration-300"
          >
            Get Started
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>

          <a
            href="#explore"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-600 text-base hover:bg-white/15 transition-all duration-300"
          >
            Explore Skills
          </a>
        </div>
      </div>
    </section>
  );
}