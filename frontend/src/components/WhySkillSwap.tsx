import { Compass, Users, Repeat, Star, type LucideIcon } from 'lucide-react';
import { features } from '@/data/content';

const iconMap: Record<string, LucideIcon> = {
  Compass, Users, Repeat, Star,
};

export default function WhySkillSwap() {
  return (
    <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-primary-50/40 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="reveal text-sm font-600 uppercase tracking-widest text-primary-600 mb-3">Why SkillSwap?</p>
          <h2 className="reveal reveal-delay-1 font-display font-800 text-3xl sm:text-4xl lg:text-5xl text-ink-900 leading-tight tracking-tight text-balance">
            Why SkillSwap?
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {features.map((feature, idx) => {
            const Icon = iconMap[feature.icon];
            return (
              <div
                key={feature.id}
                className={`reveal reveal-delay-${idx + 1} group relative bg-ink-50/50 rounded-2xl border border-ink-100 p-7 hover:bg-white hover:shadow-2xl hover:shadow-ink-300/15 hover:-translate-y-1.5 transition-all duration-500`}
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-ink-100 shadow-sm flex items-center justify-center mb-5 group-hover:bg-gradient-to-br group-hover:from-primary-500 group-hover:to-primary-700 group-hover:border-transparent transition-all duration-300">
                  <Icon className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors duration-300" strokeWidth={1.8} />
                </div>
                <h3 className="font-display font-700 text-sm uppercase tracking-wider text-ink-900 mb-2.5">{feature.title}</h3>
                <p className="text-sm text-ink-500 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
