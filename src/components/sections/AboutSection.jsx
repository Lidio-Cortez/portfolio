import { Briefcase, Download, GraduationCap } from 'lucide-react';
import { ABOUT, PERSONAL_INFO, STATS, TIMELINE } from '../../data/portfolioData';
import { Reveal, SectionHeader } from '../ui/Reveal';

export function AboutSection() {
  return (
    <section id="sobre" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader eyebrow="Sobre mim" title="Código limpo," accent="resultados reais." />

        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="space-y-8 lg:col-span-6">
            {ABOUT.paragraphs.map((p) => (
              <p key={p.slice(0, 20)} className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">{p}</p>
            ))}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {STATS.map((s) => (
                <div key={s.label} className="card p-5">
                  <div className="font-display text-4xl font-medium tracking-tight">{s.value}</div>
                  <div className="mt-1 text-xs text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
            <a href={PERSONAL_INFO.cv} download className="btn-ghost"><Download className="h-4 w-4" /> Descarregar CV completo</a>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">Percurso</p>
            <ol className="relative space-y-8 border-l border-slate-200 pl-8 dark:border-white/10">
              {TIMELINE.map((t, i) => {
                const Icon = /licenciatura|curso|formação/i.test(t.title) ? GraduationCap : Briefcase;
                return (
                  <li key={t.title} className="relative">
                    <span className={`absolute -left-[45px] grid h-7 w-7 place-items-center rounded-full border ${i === 0 ? 'border-accent bg-accent text-ink' : 'border-slate-200 bg-white text-slate-500 dark:border-white/15 dark:bg-ink'}`}>
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <p className="font-mono text-xs text-slate-500">{t.period}</p>
                    <h3 className="mt-1 font-display text-lg font-medium">{t.title}</h3>
                    <p className="text-sm font-medium text-accent-deep dark:text-accent">{t.place}</p>
                    <p className="muted mt-2 text-sm leading-relaxed">{t.text}</p>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
