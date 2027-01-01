import { Modal } from './Modal';
import { ContactForm } from './ContactForm';

export default function HireModal({ isOpen, onClose, initialService }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} label="Pedir orçamento" className="max-w-xl">
      <div className="p-6 sm:p-8">
        <div className="eyebrow mb-3">Pedir orçamento</div>
        <h3 className="font-display text-2xl font-medium tracking-tight sm:text-3xl">Vamos trabalhar juntos?</h3>
        <p className="muted mb-6 mt-2 text-sm">Diga-me o que precisa. A resposta chega em menos de 24 horas.</p>
        <ContactForm compact initialService={initialService} />
      </div>
    </Modal>
  );
}
