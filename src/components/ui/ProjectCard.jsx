import { motion } from 'framer-motion';
import { ArrowUpRight, Lock, Play } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

// Capa automática para projectos sem imagem
function GeneratedCover({ title }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-ink-800 to-slate-800">
      <div className="grid-bg absolute inset-0 opacity-60" />
      <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-accent/25 blur-3xl" />
      <span className="relative font-display text-5xl font-semibold tracking-tight text-white/90">{title}</span>
    </div>
  );
}

export function ProjectCard({ project, index, onPlay }) {
  const { title, category, description, stack, img, live, video, repo, year, highlights = [], featured } = project;
  const primaryHref = live || null;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={`card group flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)] dark:hover:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] ${
        featured ? 'lg:col-span-2 lg:flex-row' : ''
      }`}
    >
      {/* Imagem */}
      <div className={`relative overflow-hidden border-b border-slate-200 dark:border-white/[0.07] ${featured ? 'aspect-[16/10] lg:aspect-auto lg:w-[58%] lg:border-b-0 lg:border-r' : 'aspect-[16/10]'}`}>
        {img ? (
          <img src={img} alt={`Captura de ecrã do projecto ${title}`} loading="lazy" className="h-full w-full object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.04]" />
        ) : (
          <GeneratedCover title={title} />
        )}
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-800 backdrop-blur dark:bg-ink/80 dark:text-slate-200">{category}</span>
        </div>
        {video && (
          <button
            type="button"
            onClick={() => onPlay(project)}
            aria-label={`Ver demonstração de ${title}`}
            className="absolute inset-0 grid place-items-center bg-ink/0 opacity-0 transition duration-300 group-hover:bg-ink/40 group-hover:opacity-100 focus-visible:opacity-100"
          >
            <span className="grid h-16 w-16 place-items-center rounded-full bg-accent text-ink shadow-xl"><Play className="h-6 w-6 translate-x-0.5 fill-current" /></span>
          </button>
        )}
      </div>

      {/* Texto */}
      <div className={`flex flex-1 flex-col gap-4 p-6 ${featured ? 'lg:p-8' : ''}`}>
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
          <span>{String(index + 1).padStart(2, '0')}</span>
          <span>{year}</span>
        </div>
        <h3 className={`font-display font-medium tracking-tight ${featured ? 'text-3xl' : 'text-2xl'}`}>{title}</h3>
        <p className="muted text-sm leading-relaxed">{description}</p>

        {featured && highlights.length > 0 && (
          <ul className="grid gap-2 text-sm sm:grid-cols-2">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {h}
              </li>
            ))}
          </ul>
        )}

        <ul className="flex flex-wrap gap-1.5" aria-label="Tecnologias">
          {stack.map((t) => (
            <li key={t} className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-[10px] text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400">{t}</li>
          ))}
        </ul>

        {/* Botões */}
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {primaryHref && (
            <a href={primaryHref} target="_blank" rel="noopener noreferrer" className="btn-accent px-4 py-2.5 text-xs">
              Ver site <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {video && (
            <button type="button" onClick={() => onPlay(project)} className={`${primaryHref ? 'btn-ghost' : 'btn-accent'} px-4 py-2.5 text-xs`}>
              <Play className="h-3.5 w-3.5 fill-current" /> Ver demo
            </button>
          )}
          {!primaryHref && !video && (
            <span className="btn border border-dashed border-slate-300 px-4 py-2.5 text-xs text-slate-500 dark:border-white/15">Demo em breve</span>
          )}
          {repo ? (
            <a href={repo} target="_blank" rel="noopener noreferrer" className="btn-ghost px-4 py-2.5 text-xs">
              <GithubIcon className="h-3.5 w-3.5" /> Código
            </a>
          ) : (
            <span title="O código deste projecto é privado (projecto de cliente)" className="btn cursor-default px-4 py-2.5 text-xs text-slate-500">
              <Lock className="h-3.5 w-3.5" /> Código privado
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
