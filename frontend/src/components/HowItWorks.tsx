import { UserPlus, Search, Send, GraduationCap, type LucideIcon } from 'lucide-react';
import { steps } from '@/data/content';

const iconMap: Record<string, LucideIcon> = {
  UserPlus,
  Search,
  Send,
  GraduationCap,
};

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 lg:py-32 bg-ink-50/50 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="reveal text-sm font-600 uppercase tracking-widest text-primary-600 mb-3">How It Works</p>
          <h2 className="reveal reveal-delay-1 font-display font-800 text-3xl sm:text-4xl lg:text-5xl text-ink-900 leading-tight tracking-tight text-balance">
            How SkillSwap Works
          </h2>
        </div>

        <div className="relative grid md:grid-cols-4 gap-6 lg:gap-4">
          {/* Connecting line - desktop */}
          <div className="hidden md:block absolute top-[60px] left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-primary-200 via-primary-400 to-primary-200" />

          {steps.map((step, idx) => {
            const Icon = iconMap[step.icon];
            return (
              <div key={step.id} className={`reveal reveal-delay-${idx + 1} relative`}>
                {/* Step number circle */}
                <div className="flex flex-col items-center text-center">
                  <div className="relative w-20 h-20 rounded-2xl bg-white border border-ink-200 shadow-lg flex items-center justify-center mb-5 group hover:shadow-xl hover:border-primary-300 transition-all duration-300">
                    <Icon className="w-8 h-8 text-primary-600" strokeWidth={1.8} />
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 text-white text-xs font-700 flex items-center justify-center shadow-md">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="font-display font-700 text-lg text-ink-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-ink-500 leading-relaxed max-w-[220px]">{step.description}</p>
                </div>

                {/* Mobile connecting arrow */}
                {idx < steps.length - 1 && (
                  <div className="md:hidden flex justify-center py-3">
                    <svg className="w-5 h-5 text-primary-400 animate-bounce-soft" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 5v14M19 12l-7 7-7-7" />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
