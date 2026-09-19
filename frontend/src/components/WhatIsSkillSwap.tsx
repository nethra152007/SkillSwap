import { BookOpen, Share2, Users } from 'lucide-react';

const cards = [
  {
    icon: BookOpen,
    title: 'Learn from Peers',
    description: 'Find students who can teach the skills you want to learn.',
    color: 'from-primary-500 to-primary-700',
    bg: 'bg-primary-50',
  },
  {
    icon: Share2,
    title: 'Share Your Expertise',
    description: 'Share the skills you already know with other students.',
    color: 'from-accent-400 to-accent-600',
    bg: 'bg-accent-50',
  },
  {
    icon: Users,
    title: 'Build Connections',
    description: 'Meet students with similar interests and grow together.',
    color: 'from-secondary-500 to-secondary-700',
    bg: 'bg-secondary-50',
  },
];

export default function WhatIsSkillSwap() {
  return (
    <section id="about" className="relative py-24 lg:py-32 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-primary-50/50 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="reveal text-sm font-600 uppercase tracking-widest text-primary-600 mb-3">What is SkillSwap?</p>
          <h2 className="reveal reveal-delay-1 font-display font-800 text-3xl sm:text-4xl lg:text-5xl text-ink-900 leading-tight tracking-tight mb-5 text-balance">
            Learning is better together.
          </h2>
          <p className="reveal reveal-delay-2 text-lg text-ink-500 leading-relaxed">
            Every student has something they know and something they want to learn. SkillSwap makes it easy to exchange knowledge with peers and learn together.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className={`reveal reveal-delay-${idx + 1} group relative bg-white rounded-2xl border border-ink-100 p-8 hover:shadow-2xl hover:shadow-ink-300/15 hover:-translate-y-1.5 transition-all duration-500`}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7 text-white" strokeWidth={2} />
                </div>
                <h3 className="font-display font-700 text-xl text-ink-900 mb-2.5">{card.title}</h3>
                <p className="text-ink-500 leading-relaxed text-[15px]">{card.description}</p>
                <div className={`absolute inset-x-0 bottom-0 h-1 rounded-b-2xl bg-gradient-to-r ${card.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
