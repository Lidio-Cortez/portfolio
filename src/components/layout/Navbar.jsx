import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../../data/portfolioData';
import { useHire } from '../../context/HireContext';
import { ThemeToggle } from '../ui/ThemeToggle';

export function Navbar() {
  const { openHire } = useHire();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      if (window.scrollY < 300) setActive('');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Destaca no menu a secção que está no ecrã
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? 'border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-white/[0.06] dark:bg-ink/75' : 'border-b border-transparent'}`}>
      <div className="container-x flex h-16 items-center justify-between sm:h-[72px]">
        <a href="#inicio" className="group flex items-center gap-2.5" aria-label="Início">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-900 font-display text-sm font-bold text-white transition group-hover:bg-accent group-hover:text-ink dark:bg-white dark:text-ink">LC</span>
          <span className="hidden font-display text-[15px] font-semibold tracking-tight sm:block">
            {PERSONAL_INFO.name}<span className="text-accent-deep dark:text-accent">.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-slate-200 bg-white/60 p-1 dark:border-white/[0.08] dark:bg-white/[0.03] md:flex" aria-label="Principal">
          {NAV_LINKS.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <a key={l.href} href={l.href} className={`relative rounded-full px-4 py-1.5 text-[13px] transition-colors ${isActive ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'}`}>
                {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-slate-100 dark:bg-white/10" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span className="relative">{l.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button type="button" onClick={() => openHire()} className="btn-primary hidden py-2.5 text-[13px] sm:inline-flex">
            Pedir orçamento <ArrowUpRight className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 dark:border-white/10 md:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Menu do telemóvel */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 64px)' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden md:hidden"
            aria-label="Menu"
          >
            <div className="container-x flex h-full flex-col gap-1 pb-8 pt-4">
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="flex items-center justify-between border-b border-slate-200 py-4 font-display text-3xl font-medium dark:border-white/[0.07]"
                >
                  {l.label} <ArrowUpRight className="h-5 w-5 text-slate-400" />
                </motion.a>
              ))}
              <button type="button" onClick={() => { setOpen(false); openHire(); }} className="btn-accent mt-auto py-4 text-base">
                Pedir orçamento <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
