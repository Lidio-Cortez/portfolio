import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../../data/portfolioData';
import { useHire } from '../../context/HireContext';
import { Reveal, SectionHeader } from '../ui/Reveal';

export function ServicesSection() {
  const { openHire } = useHire();
  return (
    <section id="servicos" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="O que faço"
          title="Serviços para o"
          accent="seu negócio."
          text="Escolha o serviço que procura e peça um orçamento. Cada projecto é pensado para a realidade de quem o vai usar."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.id} delay={i * 0.06} className="h-full">
                <div className="card group relative flex h-full flex-col overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:border-slate-300 dark:hover:border-white/15">
                  <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/0 blur-2xl transition duration-500 group-hover:bg-accent/20" aria-hidden="true" />
                  <div className="mb-6 flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-800 transition duration-300 group-hover:bg-accent group-hover:text-ink dark:bg-white/[0.06] dark:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-slate-400">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mb-2 font-display text-xl font-medium tracking-tight">{s.title}</h3>
                  <p className="muted mb-6 text-sm leading-relaxed">{s.description}</p>
                  <div className="mt-auto space-y-5">
                    <ul className="flex flex-wrap gap-1.5">
                      {s.tags.map((t) => <li key={t} className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-[10px] text-slate-600 dark:bg-white/[0.05] dark:text-slate-400">{t}</li>)}
                    </ul>
                    <button type="button" onClick={() => openHire(s.id)} className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-900 underline-offset-4 hover:underline dark:text-white">
                      Pedir este serviço <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
