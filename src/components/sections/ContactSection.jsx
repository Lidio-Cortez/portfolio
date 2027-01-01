import { useState } from 'react';
import { Check, Clock, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '../ui/BrandIcons';
import { ContactForm } from '../ui/ContactForm';
import { Reveal } from '../ui/Reveal';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { window.location.href = `mailto:${PERSONAL_INFO.email}`; }
  };

  const channels = [
    { icon: WhatsappIcon, label: 'WhatsApp', value: PERSONAL_INFO.phone, href: `https://wa.me/${PERSONAL_INFO.whatsapp}` },
    { icon: Phone, label: 'Telefone', value: PERSONAL_INFO.phone, href: `tel:+${PERSONAL_INFO.whatsapp}` },
    { icon: LinkedinIcon, label: 'LinkedIn', value: 'lidio-cortez', href: PERSONAL_INFO.linkedin },
    { icon: GithubIcon, label: 'GitHub', value: 'Lidio-Cortez', href: PERSONAL_INFO.github },
  ];

  return (
    <section id="contacto" className="relative overflow-hidden border-t border-slate-200 bg-slate-950 py-24 text-white dark:border-white/[0.06] sm:py-32">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-[480px] w-[480px] rounded-full bg-accent/15 blur-[120px]" aria-hidden="true" />

      <div className="container-x relative grid gap-12 lg:grid-cols-12">
        <Reveal className="space-y-8 lg:col-span-5">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 before:h-px before:w-6 before:bg-accent before:content-['']">Vamos trabalhar juntos</div>
          <h2 className="font-display text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl">
            Tem um projecto <span className="text-accent">em mente?</span>
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-slate-400">
            Escolha o serviço, descreva a sua ideia e envie pelo WhatsApp ou por e-mail. A primeira conversa não tem custos.
          </p>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="mb-2 flex items-center gap-2 text-xs text-slate-400"><Mail className="h-3.5 w-3.5" /> E-mail</p>
            <div className="flex items-center justify-between gap-3">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="truncate font-display text-lg font-medium hover:text-accent sm:text-xl">{PERSONAL_INFO.email}</a>
              <button type="button" onClick={copyEmail} aria-label="Copiar e-mail" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 transition hover:border-accent hover:text-accent">
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-3">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <li key={label}>
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="group flex h-full flex-col gap-1 rounded-2xl border border-white/10 p-4 transition hover:border-accent/60 hover:bg-white/[0.03]">
                  <span className="flex items-center gap-2 text-xs text-slate-400"><Icon className="h-3.5 w-3.5" /> {label}</span>
                  <span className="truncate text-sm font-medium group-hover:text-accent">{value}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-5 text-sm text-slate-400">
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {PERSONAL_INFO.location}</span>
            <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" /> Resposta em menos de 24 h</span>
          </div>
        </Reveal>

        {/* O formulário fica sempre claro/escuro conforme o tema, num cartão */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl dark:border-white/10 dark:bg-ink-900 dark:text-white sm:p-8">
            <h3 className="font-display text-2xl font-medium tracking-tight">Pedir orçamento</h3>
            <p className="muted mb-6 mt-1 text-sm">Leva menos de 2 minutos.</p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
