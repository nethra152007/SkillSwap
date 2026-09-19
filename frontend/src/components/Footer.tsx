import { Github, Linkedin } from 'lucide-react';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Explore Skills', href: '#explore' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative bg-ink-950 text-white overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-[0.05]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-gradient-to-b from-primary-600/10 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 8h10M7 8l2.5-2.5M7 8l2.5 2.5M17 16H7M17 16l-2.5-2.5M17 16l-2.5 2.5" />
                </svg>
              </div>
              <span className="font-display font-700 text-lg">SkillSwap</span>
            </a>
            <p className="text-sm font-500 text-primary-400 tracking-wide mb-4">Learn • Share • Connect</p>
            <p className="text-sm text-ink-400 leading-relaxed max-w-xs">
              A peer-to-peer student platform for exchanging skills and knowledge.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs font-600 uppercase tracking-wider text-ink-400 mb-4">Navigation</p>
            <div className="flex flex-col gap-2.5">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-ink-300 hover:text-primary-400 transition-colors duration-300 w-fit"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs font-600 uppercase tracking-wider text-ink-400 mb-4">Connect</p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="GitHub"
                className="w-10 h-10 rounded-xl bg-ink-800 border border-ink-700 flex items-center justify-center text-ink-300 hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-all duration-300"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-xl bg-ink-800 border border-ink-700 flex items-center justify-center text-ink-300 hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-ink-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-ink-400">© 2026 SkillSwap. All rights reserved.</p>
          <p className="text-sm text-ink-500">Built for students, by students.</p>
        </div>
      </div>
    </footer>
  );
}
