import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROJECT_FILTERS, PROJECTS } from '../../data/portfolioData';
import { ProjectCard } from '../ui/ProjectCard';
import { SectionHeader } from '../ui/Reveal';
import { VideoModal } from '../ui/VideoModal';

export function ProjectsSection() {
  const [filter, setFilter] = useState('all');
  const [playing, setPlaying] = useState(null);

  // Só mostra os filtros que têm projectos
  const filters = PROJECT_FILTERS.filter((f) => f.id === 'all' || PROJECTS.some((p) => p.type === f.id));
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  return (
    <section id="projectos" className="border-t border-slate-200 bg-slate-50/70 py-24 dark:border-white/[0.06] dark:bg-ink-900/50 sm:py-32">
      <div className="container-x">
        <SectionHeader eyebrow="Portfólio" title="Projectos" accent="recentes.">
          <div className="flex flex-wrap gap-1 rounded-full border border-slate-200 bg-white p-1 dark:border-white/10 dark:bg-white/[0.03]" role="tablist" aria-label="Filtrar projectos">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`relative rounded-full px-4 py-2 text-[13px] transition-colors ${filter === f.id ? 'text-white dark:text-ink' : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'}`}
              >
                {filter === f.id && <motion.span layoutId="proj-filter" className="absolute inset-0 rounded-full bg-slate-900 dark:bg-white" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span className="relative">{f.label}</span>
              </button>
            ))}
          </div>
        </SectionHeader>

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <ProjectCard key={p.id} project={filter === 'all' ? p : { ...p, featured: false }} index={i} onPlay={setPlaying} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <VideoModal project={playing} onClose={() => setPlaying(null)} />
    </section>
  );
}
