import { Code2, Database, Server, Wrench } from 'lucide-react';
import { STACK } from '../../data/portfolioData';
import { Reveal, SectionHeader } from '../ui/Reveal';

const ICONS = [Server, Code2, Database, Wrench];

export function StackSection() {
  return (
    <section id="stack" className="border-t border-slate-200 bg-slate-50/70 py-24 dark:border-white/[0.06] dark:bg-ink-900/50 sm:py-32">
      <div className="container-x">
        <SectionHeader align="center" eyebrow="A minha stack" title="Tecnologias que" accent="uso todos os dias." text="Ferramentas maduras, muito usadas no mercado e fáceis de manter." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STACK.map((g, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Reveal key={g.group} delay={i * 0.06}>
                <div className="card h-full p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-900 text-white dark:bg-white dark:text-ink"><Icon className="h-4 w-4" /></span>
                    <h3 className="font-display text-lg font-medium">{g.group}</h3>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((t) => (
                      <li key={t} className="rounded-lg border border-slate-200 px-3 py-1.5 text-[13px] text-slate-700 transition hover:border-accent hover:text-slate-900 dark:border-white/10 dark:text-slate-300 dark:hover:text-white">{t}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
