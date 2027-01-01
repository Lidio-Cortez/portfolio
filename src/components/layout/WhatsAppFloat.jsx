import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { WhatsappIcon } from '../ui/BrandIcons';

// Botão flutuante do WhatsApp (aparece depois de descer um pouco)
export function WhatsAppFloat() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const text = encodeURIComponent('Olá Lídio! Vi o seu portfólio e gostaria de falar sobre um projecto.');
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={`https://wa.me/${PERSONAL_INFO.whatsapp}?text=${text}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar pelo WhatsApp"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-5px_rgba(37,211,102,0.6)] transition hover:scale-105"
        >
          <WhatsappIcon className="h-7 w-7" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
