import { motion } from 'framer-motion';
import {
  Lightbulb,
  PencilRuler,
  Code2,
  Rocket,
  Server,
  ShieldCheck,
  HeartPulse,
  Users,
  Target,
  Compass,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import TiltCard from '../components/TiltCard';
import { Link } from '../lib/router';

const philosophy = [
  {
    icon: Target,
    title: 'Cel przed kodem',
    desc: 'Zaczynamy od pytania „co ma zmienić ten bot w Twojej społeczności?”. Dopiero potem piszemy pierwszą linijkę.',
  },
  {
    icon: Compass,
    title: 'Modularność',
    desc: 'Każdy bot to kompozycja niezależnych modułów — możesz wymienić ekonomię, nie ruszając moderacji.',
  },
  {
    icon: ShieldCheck,
    title: 'Bezpieczeństwo',
    desc: 'Ukryte tokeny, dobra optymalizacja kodu i bazy, rate-limiting, pooling. Bezpieczeństwo to nie dodatek, to fundament.',
  },
  {
    icon: HeartPulse,
    title: 'Support jak SaaS',
    desc: 'Po wdrożeniu nie znikamy. Monitorujemy uptime, reagujemy na incydenty, rozwijamy moduły.',
  },
];

const process = [
  {
    icon: Lightbulb,
    step: '01',
    title: 'Koncepcja & Analiza',
    desc: 'Rozmowa o celach, społeczności, integracjach i budżecie. Wynik: specyfikacja projektu + mapa funkcji.',
  },
  {
    icon: PencilRuler,
    step: '02',
    title: 'Architektura & UX',
    desc: 'Projektujemy architekturę, schemat komend i przepływ danych. Akceptujesz prototyp.',
  },
  {
    icon: Code2,
    step: '03',
    title: 'Development',
    desc: 'Piszemy kod kawałek po kawałku. Bierzesz udział w testach od A do Z.',
  },
  {
    icon: Rocket,
    step: '04',
    title: 'Wdrożenie',
    desc: 'Deploy na produkcję, migracja danych, konfiguracja serwera Discord i dostarczenie dokumentacji.',
    },
  /*
  {
    icon: Server,
    step: '05',
    title: 'Hosting 24/7',
    desc: 'Monitorowany hosting z SLA 99.9%, backupami i alertami. Ty skupiasz się na społeczności.',
  }, */
];

const team = [
    { name: 'Backend botów', value: 'C# / .NET (DSharpPlus)' },
  { name: 'Baza danych', value: 'PostgreSQL' },
];

export default function About() {
  return (
    <div className="pt-32 sm:pt-40">
      <section className="relative py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="O nas"
            title={
              <>
                Filozofia <span className="text-gradient-neon">SNX Service</span>
              </>
            }
            description="Jesteśmy studiem, które traktuje boty Discord jak produkty SaaS — z architekturą, designem i supportem, na które zasługują społeczności premium."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {philosophy.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <TiltCard className="h-full" intensity={6}>
                  <div className="glass glass-hover h-full rounded-3xl p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl border border-neon/25 bg-neon/10 text-neon-soft">
                      <p.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold text-white">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{p.desc}</p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Proces"
            title={
              <>
                Od pomysłu do wdrożenia — <span className="text-gradient-sun">krok po kroku</span>.
              </>
            }
            description="Przejrzysty proces, w którym zawsze wiesz, na jakim etapie jest projekt i co dalej."
          />

          <div className="relative mt-16">
            <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-neon/40 to-transparent lg:block" />
            <div className="space-y-6 lg:space-y-0">
              {process.map((p, i) => (
                <motion.div
                  key={p.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className={`lg:grid lg:grid-cols-2 lg:gap-12 ${
                    i % 2 === 0 ? '' : 'lg:[&>*:first-child]:order-2'
                  }`}
                >
                  <div
                    className={`relative ${
                      i % 2 === 0 ? 'lg:text-right' : 'lg:text-left'
                    }`}
                  >
                    <div className="glass glass-hover relative rounded-3xl p-7">
                      <div
                        className={`flex items-center gap-3 ${
                          i % 2 === 0 ? 'lg:justify-end' : ''
                        }`}
                      >
                        <span className="grid h-11 w-11 place-items-center rounded-2xl border border-sun/30 bg-sun/10 text-sun">
                          <p.icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs text-white/40">{p.step}</span>
                      </div>
                      <h3 className="mt-5 font-display text-xl font-semibold text-white">
                        {p.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/60">{p.desc}</p>
                    </div>
                  </div>
                  <div className="hidden lg:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="glass relative overflow-hidden rounded-3xl p-8 sm:p-10">
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-neon/20 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-neon/25 bg-neon/10 text-neon-soft">
                  <Users className="h-5 w-5" />
                </span>
                <h3 className="font-display text-2xl font-semibold text-white">
                  Stack technologiczny
                </h3>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {team.map((t) => (
                  <div
                    key={t.name}
                    className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.02] p-4"
                  >
                    <span className="text-sm text-white/60">{t.name}</span>
                    <span className="font-mono text-sm font-medium text-sun-soft">
                      {t.value}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  to="/kontakt"
                  className="inline-flex items-center gap-2 rounded-xl bg-sun px-5 py-3 text-sm font-semibold text-space shadow-glow transition-all hover:bg-sun-soft"
                >
                  Porozmawiajmy o Twoim projekcie
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
