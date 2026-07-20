import { Link } from '../lib/router';

export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="group flex items-center gap-2.5"
      data-cursor="hover"
    >
      <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-neon/30 bg-card/60 backdrop-blur-md">
        <svg viewBox="0 0 64 64" className="h-5 w-5" fill="none">
          <defs>
            <linearGradient id="logoG" x1="0" y1="0" x2="64" y2="64">
              <stop offset="0" stopColor="#FEF08A" />
              <stop offset="1" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <path
            d="M20 44 L20 20 L44 44 L44 20"
            stroke="url(#logoG)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="absolute inset-0 rounded-xl opacity-0 shadow-glow transition-opacity duration-500 group-hover:opacity-100" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-base font-semibold tracking-tight text-white">
          SNX<span className="text-sun"> Service</span>
        </span>
        <span className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-white/40">
          Custom Discord Bots
        </span>
      </span>
    </Link>
  );
}
