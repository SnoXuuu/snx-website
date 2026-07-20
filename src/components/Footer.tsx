import { Link } from '../lib/router';
import Logo from './Logo';

const cols = [
  {
    title: 'Studio',
    links: [
      { to: '/o-nas', label: 'O nas' },
      { to: '/realizacje', label: 'Realizacje' },
      { to: '/#cennik', label: 'Cennik' },
    ],
  },
  {
    title: 'Moduły',
    links: [
      { to: '/#portfolio', label: 'Moderacja' },
      { to: '/#portfolio', label: 'Ekonomia' },
      { to: '/#portfolio', label: 'Tickety' },
    ],
  },
  {
    title: 'Kontakt',
    links: [
      { to: '/kontakt', label: 'Zamów bota' },
      { to: '/kontakt', label: 'Discord' },
      { to: '/kontakt', label: 'E-mail' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/5 bg-space-950/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              SNX Service — Tworzę autorskie boty Discord i automatyzacje dla
              społeczności premium.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1 text-xs text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              Wszystkie systemy operacyjne
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
                {c.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l, i) => (
                  <li key={`${l.label}-${i}`}>
                    <Link
                      to={l.to}
                      className="text-sm text-white/60 transition-colors hover:text-sun-soft"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-white/40 sm:flex-row">
          <span>© {new Date().getFullYear()} SNX Service. Custom Discord Bots & Automation.</span>
          <span className="font-mono">Zbudowano z React + Tailwind + Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
