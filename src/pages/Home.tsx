import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  ShieldCheck,
  Zap,
  Coins,
  Ticket,
  CreditCard,
  Webhook,
  Server,
  Code2,
  Sparkles,
  Check,
  ChevronDown,
  MessageSquare,
  Cpu,
  Lock,
} from 'lucide-react';
import { Link } from '../lib/router';
import ParticleCanvas from '../components/ParticleCanvas';
import SectionHeading from '../components/SectionHeading';
import TiltCard from '../components/TiltCard';
import StatusPill from '../components/StatusPill';

function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center gap-3"
          >
            <StatusPill label="Bot Status: 99.9% Uptime" />
            <span className="inline-flex items-center gap-2 rounded-full border border-sun/30 bg-sun/5 px-3 py-1 text-xs font-medium text-sun-soft">
              <Sparkles className="h-3 w-3" /> Autorskie boty na zamówienie
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Dedykowane Boty Discord,
            <br />
            które wzniosą Twoją
            <span className="text-gradient-sun"> społeczność </span>
            na wyższy poziom.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/65"
          >
            SNX Service projektuje zaawansowane boty Discord — od autorskiej
            moderacji, przez systemy ticketów i ekonomii, po integracje API, Pełna automatyzacja Twojego serwera, 24/7.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              to="/kontakt"
              className="group inline-flex items-center gap-2 rounded-xl bg-sun px-6 py-3.5 text-sm font-semibold text-space shadow-glow transition-all hover:bg-sun-soft hover:shadow-[0_0_60px_-5px_rgba(250,204,21,0.7)]"
            >
              Stwórz Bota
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/realizacje"
              className="inline-flex items-center gap-2 rounded-xl border border-neon/30 bg-card/40 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-neon/60 hover:bg-card/70"
            >
              Zobacz realizacje
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-white/40"
          >
            <span className="inline-flex items-center gap-1.5">
              <Code2 className="h-3.5 w-3.5 text-sun" /> Dsharpplus / C#
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Server className="h-3.5 w-3.5 text-neon-soft" /> Własna baza danych
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-rose-glow" /> Ochrona danych
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <ParticleCanvas />
        </motion.div>
      </div>
    </section>
  );
}

function Bento() {
  const stats = [
    { value: '1200+', label: 'Obsłużonych użytkowników' },
    { value: '99.9%', label: 'Uptime botów' },
    { value: '35+', label: 'Wykonanych systemów' },
    { value: '<50ms', label: 'Średni czas odpowiedzi' },
  ];

  const modules = [
    { icon: ShieldCheck, name: 'Prosta konfiguracja', desc: 'Wygodnie, wszystko z poziomu komend' },
    { icon: Ticket, name: 'Systemy Ticketów', desc: 'claimowanie, kategorie, logi' },
    { icon: Coins, name: 'Ekonomia serwera', desc: 'Waluta, sklepy, daily' },
    { icon: CreditCard, name: 'System LVL', desc: 'rank, leaderboard, zarządzanie' },
    { icon: Webhook, name: 'Integracje API', desc: 'Twitch, YouTube, GitHub' },
    { icon: Bot, name: 'Custom slash commands', desc: 'komponenty, modale' },
  ];

  return (
    <section id="funkcje" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="O SNX Service"
          title={
            <>
              Studio, które łączy <span className="text-gradient-neon">technologię</span> z
              designem społeczności.
            </>
          }
          description="Budujemy boty jak oprogramowanie premium — modularnie, bezpiecznie i z myślą o skalowaniu na tysiące użytkowników."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-6 lg:grid-rows-[auto_auto]">
          {/* Stats tile */}
          <TiltCard className="lg:col-span-3">
            <div className="glass glass-hover relative h-full overflow-hidden rounded-3xl p-7">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.18em] text-white/40">
                  Statystyki
                </span>
                <Zap className="h-5 w-5 text-sun" />
              </div>
              <div className="grid grid-cols-2 gap-6">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div className="font-display text-3xl font-semibold text-white sm:text-4xl">
                      {s.value}
                    </div>
                    <div className="mt-1 text-sm text-white/55">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-neon/40 to-transparent" />
              <p className="mt-4 text-sm text-white/45">
                Realne liczby z hostowanych instancji — nie marketing, tylko telemetria.
              </p>
            </div>
          </TiltCard>

          {/* Modules tile */}
          <TiltCard className="lg:col-span-3 lg:row-span-2">
            <div className="glass glass-hover relative h-full overflow-hidden rounded-3xl p-7">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.18em] text-white/40">
                  Moduły i możliwości
                </span>
                <Bot className="h-5 w-5 text-neon-soft" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {modules.map((m) => (
                  <div
                    key={m.name}
                    className="group rounded-2xl border border-white/5 bg-white/[0.02] p-4 transition-all hover:border-neon/30 hover:bg-white/[0.04]"
                  >
                    <div className="flex items-start gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-neon/20 bg-neon/10 text-neon-soft transition-colors group-hover:border-sun/40 group-hover:text-sun">
                        <m.icon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-white">{m.name}</div>
                        <div className="mt-0.5 text-xs text-white/50">{m.desc}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl border border-sun/20 bg-sun/[0.04] p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-sun-soft">
                  <Sparkles className="h-3.5 w-3.5" /> Wszystkie moduły dostępne w pakiecie
                  Custom Ecosystem
                </div>
              </div>
            </div>
          </TiltCard>

          {/* Speed tile */}
          <TiltCard className="lg:col-span-2">
            <div className="glass glass-hover relative h-full overflow-hidden rounded-3xl p-7">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.18em] text-white/40">
                  Szybkość
                </span>
                <Cpu className="h-5 w-5 text-rose-glow" />
              </div>
              <div className="font-display text-4xl font-semibold text-white">
                &lt;50<span className="text-lg text-white/50">ms</span>
              </div>
              <p className="mt-2 text-sm text-white/55">
                Średnia latencja komend dzięki doskonałej optymalizacji.
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Real-time p95: 38ms
              </div>
            </div>
          </TiltCard>

          {/* Security tile */}
          <TiltCard className="lg:col-span-1">
            <div className="glass glass-hover relative h-full overflow-hidden rounded-3xl p-7">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.18em] text-white/40">
                  Bezpieczeństwo
                </span>
                <Lock className="h-5 w-5 text-sun" />
              </div>
              <div className="font-display text-2xl font-semibold leading-tight text-white">
                Zero
                <br />
                incydentów
              </div>
              <p className="mt-3 text-xs text-white/55">
                Ukryte tokeny, dobra optymalizacja kodu i bazy, rate-limiting, pooling.
              </p>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

const portfolio = [
  {
    name: 'CYN EMA',
    tag: '#Wielofunkcyjny',
    desc: 'Zaawansowany system ekonomii z sklepem, Rozbudowane Tickety z interakcjami, Giveawaye, Reaction Roles, Levelling, Auto-Mod, System partnerstw, Counting, Wszystko za pomoca konfiguracji komendami.',
    tags: ['#Economy', '#PostgreSQL', '#Webhooks'],
    accent: 'from-sun/30 to-rose-glow/20',
    icon: ShieldCheck, /* Coins*/
  },
  {
    name: 'NoyaBot',
    tag: '#Moderation',
    desc: 'Obsługa bazy danych PostgreSQL, Rozbudowane Tickety z claimowaniem i historią, Kategorie pomocy Ticketów, 4Fun, Konfiguracja "admin-role", Kreator embed.',
    tags: ['#Moderation', '#AI', '#AutoMod'],
    accent: 'from-neon/30 to-rose-glow/20',
    icon: ShieldCheck,
  },
 /* {
    name: 'TicketFlow',
    tag: '#Support',
    desc: 'System ticketów z panelami, kategoriami, SLA i logami — integruje się z CRM i Discordem.',
    tags: ['#Tickets', '#Support', '#CRM'],
    accent: 'from-rose-glow/30 to-neon/20',
    icon: Ticket,
  },
  {
    name: 'PayGate Bot',
    tag: '#Payments',
    desc: 'Bramka płatności Stripe + krypto, automatyczne nadawanie ról po subskrypcji.',
    tags: ['#Stripe', '#Crypto', '#Subscriptions'],
    accent: 'from-sun/30 to-neon/20',
    icon: CreditCard,
  },*/
];

function Portfolio() {
  return (
    <section id="portfolio" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Portfolio / Dedykowane Boty"
          title={
            <>
              Boty, które <span className="text-gradient-sun">działają</span> — nie tylko
              wyglądają.
            </>
          }
                  description="Realizacje dla społeczności, marek i twórców. Każdy bot to autorski kod, dedykowana architektura i pełny support."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {portfolio.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <TiltCard className="h-full" intensity={6}>
                <div className="glass glass-hover group relative h-full overflow-hidden rounded-3xl p-6">
                  <div
                    className={`absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br ${p.accent} opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-70`}
                  />
                  <div className="relative flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-neon/25 bg-card/60 text-neon-soft">
                      <p.icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70">
                      {p.tag}
                    </span>
                  </div>
                  <h3 className="relative mt-5 font-display text-xl font-semibold text-white">
                    {p.name}
                  </h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-white/60">
                    {p.desc}
                  </p>
                  <div className="relative mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-neon/10 px-2 py-1 text-xs text-neon-soft"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/realizacje"
            className="inline-flex items-center gap-2 rounded-xl border border-neon/30 bg-card/40 px-5 py-3 text-sm font-semibold text-white transition-all hover:border-neon/60 hover:bg-card/70"
          >
            Zobacz wszystkie realizacje
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const plans = [
  {
    name: 'Starter',
    price: '49 zł',
    period: '/ jednorazowo',
    desc: 'Idealny dla małych serwerów, które potrzebują solidnej podstawy.',
        features: [
      'Solidna baza pod przyszłe rozbudowy',
      '2 moduły o podstawowej funkcjonalności (np. moderacja / ekonomia / lvl / reaction roles)',
      'Darmowe drobne korekty (24h)',
    ],
     cta: 'Wybierz Starter',
    highlight: false,
    },
    {
        name: 'Standard',
        price: '149 zł',
        period: '/ jednorazowo',
        desc: 'Optymalny wybór dla rozwijających się społeczności szukających konkretnych funkcji.',
        features: [
            '3 moduły o podstawowej funkcjonalności (np. moderacja / ekonomia / lvl / reaction roles)',
            '1 moduł autorski',
            'Darmowa baza PostgreSQL',
            'Konfiguracja i wdrożenie na Twoim serwerze',
            'Podstawowy system logów',
            'Darmowe drobne korekty (48h)',
        ],
        cta: 'Wybierz Standard',
        highlight: false,
    },
    {
        name: 'Advanced',
        price: '249 zł',
        period: '/ jednorazowo',
        desc: 'Zaawansowany pakiet dla serwerów stawiających na unikalne moduły i priorytetową pomoc',
        features: [
            '4 moduły o podstawowej funkcjonalności (np. moderacja / ekonomia / lvl / reaction roles)',
            '2 moduły autorskie',
            'Darmowa baza PostgreSQL',
            'Konfiguracja i wdrożenie na Twoim serwerze',
            'Rozbudowany system logów',
            'Darmowe drobne korekty (4 dni)',
            'Priorytetowe wsparcie',
        ],
        cta: 'Wybierz Advanced',
        highlight: false,
    },
  {
    name: 'Pro',
    price: '349 zł',
    period: '/ projekt',
      desc: 'Kompleksowe rozwiązanie dla wymagających projektów szukających profesjonalnych integracji i automatyzacji.',
      features: [
      'Do 3 modułów autorskich + 5 podstawowych',
      'Baza danych PostgreSQL',
      'Konfiguracja slash commands, interakcji',
      'Integracje API',
      'Konfiguracja i wdrożenie na Twoim serwerze',
      'Darmowe drobne korekty (7 dni)',
      'Priorytetowe wsparcie',
    ],
    cta: 'Wybierz Pro',
    highlight: true,
    },
  {
    name: 'Enterprise',
    price: 'Wycena',
    period: '/indywidualna',
    desc: 'Pełny ekosystem: wiele funkcji, mikroserwisy, rozbudowana baza danych i zaawansowana konfiguracja.',
    features: [
        'Nielimitowane moduły i zaawansowane funkcje',
        'Zaawansowana architektura i mikroserwisy',
        'Priority support (14 dni kalendarzowych)',
        'Nielimitowane zmiany i korekty (do 14 dni)',
    ],
    cta: 'Porozmawiajmy',
    highlight: false,
    },
    {
        name: 'Elastyczny budżet',
        price: 'Wycena',
        period: '/ wycena indywidualna',
        desc: 'Twoje wymagania nie mieszczą się w pakietach? Potrzebujesz nietypowej funkcji? Napisz do mnie – chętnie przeanalizuję Twój pomysł i przygotuję indywidualną wycenę.',
        features: [
            'Indywidualna analiza architektury', 
            'Wycena dopasowana do budżetu',
            'Dedykowana konsultacja projektu',
        ],
        cta: 'Porozmawiajmy',
        highlight: false,
    },
];

function Pricing() {
  return (
    <section id="cennik" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Cennik / Pakiety"
          title={
            <>
              Przejrzyste pakiety, <span className="text-gradient-neon">bez gwiazdek</span>.
            </>
          }
          description="Wybierz punkt startowy — każdy pakiet można rozbudować o dodatkowe moduły i integracje."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative rounded-3xl p-6 ${
                p.highlight
                  ? 'glass border-sun/40 shadow-glow'
                  : 'glass glass-hover'
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-6 rounded-full bg-sun px-3 py-1 text-xs font-semibold text-space">
                  Najpopularniejszy
                </span>
              )}
              <h3 className="font-display text-xl font-semibold text-white">{p.name}</h3>
              <p className="mt-1 text-sm text-white/55">{p.desc}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="font-display text-4xl font-semibold text-white">
                  {p.price}
                </span>
                <span className="text-sm text-white/45">{p.period}</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-white/70">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-sun" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/kontakt"
                className={`mt-7 block rounded-xl px-5 py-3 text-center text-sm font-semibold transition-all ${
                  p.highlight
                    ? 'bg-sun text-space hover:bg-sun-soft'
                    : 'border border-neon/30 bg-card/40 text-white hover:border-neon/60 hover:bg-card/70'
                }`}
              >
                {p.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-white/40">
          Ceny pakietów ostateczne. W razie rozbudowy, cena za moduł/funkcję do ustalenia.
        </p>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: 'Ile trwa stworzenie bota od zera?',
    a: 'Basic Bot: ok. 5–7 dni. Advanced Bot: 2–3 tygodnie. Custom Ecosystem: od 4 tygodni w zależności od zakresu i integracji.',
  },
];

function FAQ() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="FAQ"
          title="Pytania, które dostajemy najczęściej."
        />
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <details
              key={i}
              className="group rounded-2xl glass glass-hover p-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-white">
                {f.q}
                <ChevronDown className="h-4 w-4 shrink-0 text-neon-soft transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="glass relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-sun/20 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-neon/20 blur-3xl" />
          <div className="relative flex flex-col items-center gap-6 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-sun/30 bg-sun/5 px-3 py-1 text-xs font-medium text-sun-soft">
              <MessageSquare className="h-3.5 w-3.5" /> Zacznijmy projekt
            </span>
            <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
              Masz pomysł na bota? <br />
              <span className="text-gradient-sun">Zróbmy z niego produkt.</span>
            </h2>
            <p className="max-w-xl text-white/60">
              Opisz projekt w 2 minuty — wrócimy z propozycją architektury, harmonogramem i
              wyceną w 24h.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/kontakt"
                className="group inline-flex items-center gap-2 rounded-xl bg-sun px-6 py-3.5 text-sm font-semibold text-space shadow-glow transition-all hover:bg-sun-soft hover:shadow-[0_0_60px_-5px_rgba(250,204,21,0.7)]"
              >
                 Doprecyzuj swoje potrzeby
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="https://discord.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-neon/30 bg-card/40 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-neon/60 hover:bg-card/70"
              >
                Dołącz na Discordzie
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Bento />
      <Portfolio />
      <Pricing />
      <FAQ />
      <CTASection />
    </>
  );
}
