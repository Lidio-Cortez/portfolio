import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '../ui/BrandIcons';

export function Footer() {
  const socials = [
    { href: PERSONAL_INFO.github, label: 'GitHub', icon: GithubIcon },
    { href: PERSONAL_INFO.linkedin, label: 'LinkedIn', icon: LinkedinIcon },
    { href: `https://wa.me/${PERSONAL_INFO.whatsapp}`, label: 'WhatsApp', icon: WhatsappIcon },
  ];
  return (
    <footer className="border-t border-slate-200 dark:border-white/[0.06]">
      <div className="container-x flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <a href="#inicio" className="font-display text-lg font-semibold tracking-tight">
            {PERSONAL_INFO.name}<span className="text-accent-deep dark:text-accent">.</span>
          </a>
          <p className="text-xs text-slate-500">{PERSONAL_INFO.role} · {PERSONAL_INFO.location}</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500" aria-label="Rodapé">
          {NAV_LINKS.map((l) => <a key={l.href} href={l.href} className="transition hover:text-slate-900 dark:hover:text-white">{l.label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          {socials.map(({ href, label, icon: Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-slate-900 hover:text-slate-900 dark:border-white/10 dark:text-slate-400 dark:hover:border-white/40 dark:hover:text-white">
              <Icon className="h-4 w-4" />
            </a>
          ))}
          <a href="#inicio" aria-label="Voltar ao topo" className="ml-2 grid h-10 w-10 place-items-center rounded-full bg-slate-900 text-white transition hover:bg-accent hover:text-ink dark:bg-white dark:text-ink">
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
      <div className="container-x border-t border-slate-200 py-5 text-center font-mono text-[11px] text-slate-500 dark:border-white/[0.06]">
        © {new Date().getFullYear()} {PERSONAL_INFO.name}. Feito com React e Tailwind CSS.
      </div>
    </footer>
  );
}
