import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  CheckCircle2,
  Loader2,
  MessageSquare,
  Mail,
  Github,
  Twitter,
  AlertCircle,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { supabase } from '../lib/supabase';

const serverTypes = ['Społeczność', 'Marka / Firma', 'Twórca', 'Inne'];
const budgets = ['< Do 50zł', 'Do 90zł', '100 - 250zł', '250 - 500zł', '500 - 1000zł', 'Elastyczny budżet'];
const moduleOptions = [
  'Moderacja',
  'Tickety',
  'Ekonomia',
  'LVL System',
  'Giveaways',
  'Auto mod',
  'Partnerships',
  'Reaction role',
  'Integracje API',
  'Starboard',
  'Custom slash commands',
  'Custom funkcja',
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    discord_handle: '',
    server_type: serverTypes[0],
    budget: budgets[1],
    modules: [] as string[],
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const toggleModule = (m: string) => {
    setForm((f) => ({
      ...f,
      modules: f.modules.includes(m)
        ? f.modules.filter((x) => x !== m)
        : [...f.modules, m],
    }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      const { error } = await supabase.from('bot_inquiries').insert({
        name: form.name.trim(),
        email: form.email.trim(),
        discord_handle: form.discord_handle.trim() || null,
        server_type: form.server_type,
        budget: form.budget,
        modules: form.modules,
        message: form.message.trim(),
      });
      if (error) throw error;
      setStatus('success');
      setForm({
        name: '',
        email: '',
        discord_handle: '',
        server_type: serverTypes[0],
        budget: budgets[1],
        modules: [],
        message: '',
      });
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Wystąpił błąd. Spróbuj ponownie.');
    }
  };

  const inputCls =
    'w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-all focus:border-neon/50 focus:bg-white/[0.05] focus:ring-2 focus:ring-neon/20';

  return (
    <div className="pt-32 sm:pt-40">
      <section className="relative py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Kontakt / Zamówienie"
            title={
              <>
                Wycena bota w <span className="text-gradient-sun">2 minuty</span>
              </>
            }
            description="Wypełnij zgłoszenie, a wrócimy z propozycją architektury, harmonogramem i wyceną w 24h. Możesz też napisać bezpośrednio na Discordzie."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            {/* Form */}
            <motion.form
              onSubmit={submit}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass rounded-3xl p-6 sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/60">
                    Imię*
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Twoje imię i nazwisko"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/60">
                    E-mail *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="jan@example.com"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/60">
                    Discord (w celu kontaktu)*
                  </label>
                  <input
                    value={form.discord_handle}
                    onChange={(e) => setForm({ ...form, discord_handle: e.target.value })}
                    placeholder="username"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/60">
                    Typ serwera *
                  </label>
                  <select
                    value={form.server_type}
                    onChange={(e) => setForm({ ...form, server_type: e.target.value })}
                    className={inputCls}
                  >
                    {serverTypes.map((t) => (
                      <option key={t} value={t} className="bg-space">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-white/60">
                    Pakiet
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <button
                        type="button"
                        key={b}
                        onClick={() => setForm({ ...form, budget: b })}
                        className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-all ${
                          form.budget === b
                            ? 'border-sun/60 bg-sun/10 text-sun-soft'
                            : 'border-white/10 bg-white/[0.02] text-white/60 hover:border-neon/40'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-xs font-medium text-white/60">
                    Moduły, które Cię interesują
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {moduleOptions.map((m) => {
                      const active = form.modules.includes(m);
                      return (
                        <button
                          type="button"
                          key={m}
                          onClick={() => toggleModule(m)}
                          className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-all ${
                            active
                              ? 'border-neon/60 bg-neon/15 text-neon-soft'
                              : 'border-white/10 bg-white/[0.02] text-white/60 hover:border-neon/40'
                          }`}
                        >
                          {m}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-white/60">
                    Opis projektu *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Opisz społeczność, cele bota, integracje i terminy..."
                    className={`${inputCls} resize-none`}
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="group inline-flex items-center gap-2 rounded-xl bg-sun px-6 py-3.5 text-sm font-semibold text-space shadow-glow transition-all hover:bg-sun-soft disabled:opacity-60"
                >
                  {status === 'loading' ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  )}
                  Wyślij zgłoszenie
                </button>
                {status === 'success' && (
                  <span className="inline-flex items-center gap-2 text-sm text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" /> Wysłano! Odezwiemy się w 24h.
                  </span>
                )}
                {status === 'error' && (
                  <span className="inline-flex items-center gap-2 text-sm text-rose-300">
                    <AlertCircle className="h-4 w-4" /> {errorMsg}
                  </span>
                )}
              </div>
            </motion.form>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <div className="glass glass-hover rounded-3xl p-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-neon/25 bg-neon/10 text-neon-soft">
                  <MessageSquare className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  Discord SNX Service
                </h3>
                <p className="mt-2 text-sm text-white/60">
                  Najszybsza droga do nas. Dołącz do serwera supportu i napisz do nas
                  bezpośrednio.
                </p>
                <a
                href="https://discord.gg/CnS2nVrEJJ"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-xl border border-neon/30 bg-card/40 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:border-neon/60 hover:bg-card/70"
                >
                  Dołącz na Discordzie
                </a>
              </div>

              <div className="glass glass-hover rounded-3xl p-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-sun/30 bg-sun/10 text-sun">
                  <Mail className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  E-mail biznesowy
                </h3>
                <p className="mt-2 text-sm text-white/60">
                  Dla partnerstw i większych wdrożeń — pisz, odpowiadamy w 24h.
                </p>
                <a
                  href="mailto:kontakt.snxservice@gmail.com"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-sun-soft hover:underline"
                >
                 kontakt.snxservice@gmail.com
                </a>
              </div>

                          {/* <div className="glass glass-hover rounded-3xl p-6">
      <h3 className="font-display text-lg font-semibold text-white">
        Społeczności
      </h3>
      <div className="mt-4 flex gap-2">
        {[
          { icon: MessageSquare, label: 'Discord' },
        ].map((s) => (
          <a
            key={s.label}
                href="https://discord.gg/CnS2nVrEJJ"
            target="_blank"
            rel="noreferrer"
            aria-label={s.label}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.02] text-white/60 transition-all hover:border-neon/50 hover:text-neon-soft"
          >
            <s.icon className="h-4 w-4" />
          </a>
        ))}
      </div>
    </div> */}
                      </motion.div>
                  </div>

          <AnimatePresence>
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mx-auto mt-10 max-w-2xl rounded-3xl border border-emerald-400/30 bg-emerald-400/5 p-6 text-center"
              >
                <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-300" />
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  Brief wysłany!
                </h3>
                <p className="mt-2 text-sm text-white/60">
                  Dziękujemy za zaufanie. Wrócimy z propozycją w ciągu 24h na podany e-mail
                  lub Discord.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
