import { motion } from 'framer-motion';

// Faz o conteúdo aparecer suavemente quando entra no ecrã
export function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

export function SectionHeader({ eyebrow, title, accent, text, align = 'left', children }) {
  const center = align === 'center';
  return (
    <Reveal className={`mb-12 flex flex-col gap-6 sm:mb-16 ${center ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'}`}>
      <div className={`space-y-4 ${center ? 'max-w-2xl' : 'max-w-2xl'}`}>
        <div className="eyebrow">{eyebrow}</div>
        <h2 className="h-section">
          {title} {accent && <span className="text-slate-400 dark:text-slate-500">{accent}</span>}
        </h2>
        {text && center && <p className="muted mx-auto max-w-xl">{text}</p>}
      </div>
      {text && !center && <p className="muted max-w-sm text-sm leading-relaxed">{text}</p>}
      {children}
    </Reveal>
  );
}
