import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react';
import { HERO, MARQUEE, PERSONAL_INFO, STATS } from '../../data/portfolioData';
import { useHire } from '../../context/HireContext';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function HeroSection() {
  const { openHire } = useHire();
  const [l1, l2, l3] = HERO.headline;

  return (
    <section id="inicio" className="relative overflow-hidden pt-28 sm:pt-36">
      {/* Fundo */}
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-accent/20 blur-[120px] dark:bg-accent/10" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-14 pb-16 lg:grid-cols-12 lg:pb-24">
        <motion.div className="space-y-8 lg:col-span-7" variants={{ show: { transition: { staggerChildren: 0.1 } } }} initial="hidden" animate="show">
          {PERSONAL_INFO.available && (
            <motion.div variants={item} className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Disponível para novos projectos
            </motion.div>
          )}

          <motion.div variants={item} className="space-y-2">
            <p className="font-mono text-sm text-slate-500 dark:text-slate-400">Olá, eu sou o</p>
            <p className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              {PERSONAL_INFO.name} <span className="text-slate-400 dark:text-slate-500">· {PERSONAL_INFO.role}</span>
            </p>
          </motion.div>

          <motion.h1 variants={item} className="font-display text-[2.75rem] font-medium leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
            {l1}{' '}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10">{l2}</span>
              <svg className="absolute -bottom-1 left-0 z-0 h-4 w-full text-accent sm:-bottom-2 sm:h-5" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                <motion.path d="M2 14 C 80 4, 200 4, 298 12" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: 0.8, ease: 'easeInOut' }} />
              </svg>
            </span>{' '}
            <span className="text-slate-400 dark:text-slate-500">{l3}</span>
          </motion.h1>

          <motion.p variants={item} className="muted max-w-xl text-lg leading-relaxed">{HERO.subtitle}</motion.p>

          <motion.div variants={item} className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => openHire()} className="btn-accent px-6 py-3.5">
              Pedir orçamento <ArrowUpRight className="h-4 w-4" />
            </button>
            <a href="#projectos" className="btn-ghost px-6 py-3.5">Ver projectos <ArrowDown className="h-4 w-4" /></a>
            <a href={PERSONAL_INFO.cv} download className="btn px-4 py-3.5 text-slate-600 underline-offset-4 hover:underline dark:text-slate-300">
              <Download className="h-4 w-4" /> CV
            </a>
          </motion.div>

          <motion.div variants={item} className="flex flex-wrap items-center gap-5 pt-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {PERSONAL_INFO.location}</span>
            <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-slate-900 dark:hover:text-white"><GithubIcon /> GitHub</a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-slate-900 dark:hover:text-white"><LinkedinIcon /> LinkedIn</a>
          </motion.div>
        </motion.div>

        {/* Foto */}
        <motion.div
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative mx-auto aspect-square w-full max-w-[440px]">
            <div className="absolute inset-0 rotate-6 rounded-[2.5rem] border border-accent/40 bg-accent/10" aria-hidden="true" />
            <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] border border-slate-200 bg-slate-100 shadow-2xl dark:border-white/10 dark:bg-ink-800">
              <img src={PERSONAL_INFO.photo} alt={`Fotografia de ${PERSONAL_INFO.name}`} className="h-full w-full object-cover" />
            </div>

            <motion.div
              className="absolute -left-4 bottom-10 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-xl backdrop-blur dark:border-white/10 dark:bg-ink-900/95 sm:-left-10"
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 }}
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">Especialidade</p>
              <p className="font-display text-sm font-semibold">Laravel · React · MySQL</p>
            </motion.div>

            <motion.div
              className="absolute -right-3 top-8 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-xl backdrop-blur dark:border-white/10 dark:bg-ink-900/95 sm:-right-6"
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.15 }}
            >
              <p className="font-display text-2xl font-semibold">{STATS[1].value}</p>
              <p className="text-[11px] text-slate-500">{STATS[1].label.toLowerCase()}</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Faixa de tecnologias */}
      <div className="relative border-y border-slate-200 bg-slate-50/80 py-5 dark:border-white/[0.06] dark:bg-white/[0.02]" aria-label="Tecnologias">
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
          <div className="flex shrink-0 animate-marquee items-center gap-12 pr-12">
            {[...MARQUEE, ...MARQUEE].map((t, i) => (
              <span key={i} className="flex items-center gap-12 whitespace-nowrap font-display text-lg font-medium text-slate-400 dark:text-slate-500">
                {t} <span className="text-accent">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
