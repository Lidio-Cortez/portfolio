import { PROCESS } from '../../data/portfolioData';
import { Reveal, SectionHeader } from '../ui/Reveal';

export function ProcessSection() {
  return (
    <section id="processo" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader eyebrow="Como trabalho" title="Do primeiro contacto" accent="à entrega." text="Um processo simples e transparente: sabe sempre em que fase está o seu projecto." />
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={i * 0.08} as="li" className="relative">
                <div className="card h-full p-6">
                  <div className="mb-8 flex items-start justify-between">
                    <span className="font-display text-5xl font-medium text-slate-200 dark:text-white/10">{String(i + 1).padStart(2, '0')}</span>
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-accent/15 text-accent-deep dark:text-accent"><Icon className="h-4 w-4" /></span>
                  </div>
                  <h3 className="mb-2 font-display text-lg font-medium">{p.title}</h3>
                  <p className="muted text-sm leading-relaxed">{p.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
