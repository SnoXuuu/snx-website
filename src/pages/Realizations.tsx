import { motion } from 'framer-motion';
import {
  Coins,
  ShieldCheck,
  Ticket,
  CreditCard,
  Webhook,
  Bot,
  Terminal,
  Hash,
  ArrowUpRight,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import TiltCard from '../components/TiltCard';
import { Link } from '../lib/router';

const items = [
  {
    name: 'CYN EMA',
        icon: ShieldCheck,
    accent: 'from-sun/30 to-rose-glow/20',
        desc: 'Zaawansowana ekonomia ze sklepem, system ticketów z interakcjami, giveawaye, auto-moderacja, levelling oraz rozbudowany system partnerstw. Pełna personalizacja z poziomu komend.',
    tags: ['#Economy', '#PostgreSQL', '#Starboard', '#Reaction Roles', '#Tickets', '#Giveaways', '#Levelling', '#Auto-mod', '#Partnership system', '#4Fun', '#Logs'],
    commands: [
      { cmd: 'balance @user', desc: 'Sprawdź saldo i historię transakcji' },
      { cmd: 'rr add', desc: 'Twórz panele reakcji ról' },
      { cmd: 'giveaway', desc: 'Własny system konkursów i losowań' },
      { cmd: 'partnership-stats', desc: 'Nadzoruj pracę swoich realizatorów partnerstw' },
    ],
    metric: '1.2k+ użytkowników',
  },
  {
    name: 'NoyaBot',
      icon: Coins,
    accent: 'from-neon/30 to-rose-glow/20',
      desc: 'System ticketów z funkcją claimowania i historią zgłoszeń, dedykowane kategorie wsparcia, moduły 4Fun oraz zaawansowany kreator wiadomości Embed. Całość oparta o bazę PostgreSQL.',
    tags: ['#Tickets', '#Configuration', '#4Fun', '#Embed creator'],
    commands: [
      { cmd: 'admin-role', desc: 'Ustaw rolę dostępu do komend i modułów' },
      { cmd: 'channel set', desc: 'Ustaw kanał dla danego modułu' },
      { cmd: 'embedcreate', desc: 'Twórz szybkie i proste wiadomości embed' },
      { cmd: 'ticket list', desc: 'Listuj zgłoszenia po jego tagu (open/close)' },
    ],
      metric: 'PostgreSQL DB',
  }, /*
  {
    name: 'TicketFlow',
    icon: Ticket,
    accent: 'from-rose-glow/30 to-neon/20',
    desc: 'System ticketów z panelami, kategoriami, SLA i logami — integruje się z CRM.',
    tags: ['#Tickets', '#Support', '#CRM'],
    commands: [
      { cmd: '/ticket open', desc: 'Otwórz nowy ticket z opisem' },
      { cmd: '/ticket close', desc: 'Zamknij z powodem i ratingiem' },
      { cmd: '/ticket assign', desc: 'Przypisz do członka supportu' },
      { cmd: '/ticket stats', desc: 'Statystyki SLA i czasu odpowiedzi' },
    ],
    metric: '12h średni SLA',
  },
  {
    name: 'PayGate Bot',
    icon: CreditCard,
    accent: 'from-sun/30 to-neon/20',
    desc: 'Bramka płatności Stripe + krypto, automatyczne nadawanie ról po subskrypcji.',
    tags: ['#Stripe', '#Crypto', '#Subscriptions'],
    commands: [
      { cmd: '/subscribe', desc: 'Wybierz plan i rozpocznij subskrypcję' },
      { cmd: '/manage', desc: 'Zarządzaj aktywną subskrypcją' },
      { cmd: '/invoice', desc: 'Pobierz fakturę PDF' },
      { cmd: '/cancel', desc: 'Anuluj z zachowaniem dostępu do końca okresu' },
    ],
    metric: '99.4% konwersji',
  },
  {
    name: 'StreamHook',
    icon: Webhook,
    accent: 'from-neon/30 to-sun/20',
    desc: 'Integracje Twitch, YouTube i GitHub — powiadomienia, role, i webhooki w czasie rzeczywistym.',
    tags: ['#Twitch', '#YouTube', '#GitHub'],
    commands: [
      { cmd: '/twitch add', desc: 'Dodaj kanał do powiadomień live' },
      { cmd: '/youtube track', desc: 'Obserwuj nowe filmy' },
      { cmd: '/github webhook', desc: 'Podłącz repo i zdarzenia' },
      { cmd: '/notify list', desc: 'Lista aktywnych integracji' },
    ],
    metric: '200+ kanałów',
  },
  {
    name: 'Custom Slash Kit',
    icon: Bot,
    accent: 'from-rose-glow/30 to-sun/20',
    desc: 'Zestaw autorskich slash commands z autocomplete, modalami i komponentami.',
    tags: ['#Slash', '#Components', '#Modals'],
    commands: [
      { cmd: '/setup wizard', desc: 'Interaktywny kreator konfiguracji' },
      { cmd: '/forms create', desc: 'Modal z walidacją pól' },
      { cmd: '/poll', desc: 'Ankieta z komponentami i timerem' },
      { cmd: '/embed builder', desc: 'Wizualny kreator embedów' },
    ],
    metric: '50+ komend',
  }, */
];

export default function Realizations() {
  return (
    <div className="pt-32 sm:pt-40">
      <section className="relative py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Realizacje"
            title={
              <>
                Galeria <span className="text-gradient-sun">wdrożonych botów</span>
              </>
            }
            description="Przykłady komend, metryki i stack technologiczny wybranych realizacji. Każdy bot to autorski kod."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {items.map((it, i) => (
              <motion.div
                key={it.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
              >
                <TiltCard className="h-full" intensity={5}>
                  <div className="glass glass-hover group relative h-full overflow-hidden rounded-3xl p-6">
                    <div
                      className={`absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${it.accent} opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-70`}
                    />
                    <div className="relative flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-neon/25 bg-card/60 text-neon-soft">
                          <it.icon className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="font-display text-lg font-semibold text-white">
                            {it.name}
                          </h3>
                          <span className="text-xs text-sun-soft">{it.metric}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap justify-end gap-1.5">
                        {it.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-md bg-neon/10 px-2 py-0.5 text-xs text-neon-soft"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="relative mt-4 text-sm leading-relaxed text-white/60">
                      {it.desc}
                    </p>

                    {/* Mock Discord command panel */}
                    <div className="relative mt-5 overflow-hidden rounded-2xl border border-white/5 bg-[#0a0813]/80">
                      <div className="flex items-center gap-2 border-b border-white/5 px-4 py-2.5">
                        <Terminal className="h-3.5 w-3.5 text-white/40" />
                        <span className="font-mono text-xs text-white/40">
                          discord · commands
                        </span>
                        <span className="ml-auto flex gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-rose-glow/60" />
                          <span className="h-2 w-2 rounded-full bg-sun/60" />
                          <span className="h-2 w-2 rounded-full bg-emerald-400/60" />
                        </span>
                      </div>
                      <div className="space-y-1.5 p-3">
                        {it.commands.map((c) => (
                          <div
                            key={c.cmd}
                            className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-white/[0.04]"
                          >
                            <Hash className="h-3 w-3 text-neon-soft" />
                            <span className="font-mono text-xs text-sun-soft">{c.cmd}</span>
                            <span className="ml-auto text-xs text-white/45">{c.desc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/kontakt"
              className="inline-flex items-center gap-2 rounded-xl bg-sun px-6 py-3.5 text-sm font-semibold text-space shadow-glow transition-all hover:bg-sun-soft"
            >
              Chcę podobnego bota
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
