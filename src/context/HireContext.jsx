import { createContext, useCallback, useContext, useState } from 'react';
import HireModal from '../components/ui/HireModal';

// Permite abrir o formulário "Pedir orçamento" de qualquer parte do site,
// já com o serviço escolhido (ex.: botão "Pedir este serviço").
const HireContext = createContext({ openHire: () => {} });

export function HireProvider({ children }) {
  const [state, setState] = useState({ open: false, service: '' });
  const openHire = useCallback((service = '') => setState({ open: true, service }), []);
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);

  return (
    <HireContext.Provider value={{ openHire }}>
      {children}
      <HireModal isOpen={state.open} initialService={state.service} onClose={close} />
    </HireContext.Provider>
  );
}

export const useHire = () => useContext(HireContext);
