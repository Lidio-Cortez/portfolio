import { useState } from 'react';
import { Check, CheckCircle2, Loader2, Mail } from 'lucide-react';
import { BUDGETS, DEADLINES, PERSONAL_INFO, SERVICES } from '../../data/portfolioData';
import { WhatsappIcon } from './BrandIcons';

const EMPTY = { service: '', name: '', email: '', phone: '', budget: BUDGETS[0], deadline: DEADLINES[0], details: '', company: '' };

// Formulário de pedido de orçamento.
// O visitante escolhe o tipo de serviço e envia por WhatsApp ou por e-mail.
export function ContactForm({ initialService = '', compact = false, onSent }) {
  const [data, setData] = useState({ ...EMPTY, service: initialService });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const set = (field) => (e) => {
    setData((d) => ({ ...d, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const serviceTitle = SERVICES.find((s) => s.id === data.service)?.title ?? 'Outro';

  const validate = (needEmail) => {
    const er = {};
    if (!data.service) er.service = 'Escolha o tipo de serviço.';
    if (data.name.trim().length < 2) er.name = 'Escreva o seu nome.';
    if (needEmail && !/^\S+@\S+\.\S+$/.test(data.email)) er.email = 'Escreva um e-mail válido.';
    if (!needEmail && data.email && !/^\S+@\S+\.\S+$/.test(data.email)) er.email = 'E-mail inválido.';
    if (data.details.trim().length < 10) er.details = 'Descreva o projecto em pelo menos uma frase.';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const message = () =>
    [
      `Olá Lídio! O meu nome é ${data.name.trim()}.`,
      '',
      `Serviço: ${serviceTitle}`,
      `Orçamento: ${data.budget}`,
      `Prazo: ${data.deadline}`,
      data.email ? `E-mail: ${data.email}` : null,
      data.phone ? `Telefone: ${data.phone}` : null,
      '',
      'Sobre o projecto:',
      data.details.trim(),
    ].filter((l) => l !== null).join('\n');

  const sendWhatsApp = () => {
    if (data.company || !validate(false)) return;
    window.open(`https://wa.me/${PERSONAL_INFO.whatsapp}?text=${encodeURIComponent(message())}`, '_blank', 'noopener');
    setStatus('sent');
    onSent?.();
  };

  const sendEmail = async () => {
    if (data.company || !validate(true)) return;
    const subject = `Pedido de orçamento: ${serviceTitle}`;

    if (!PERSONAL_INFO.formspreeEndpoint) {
      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message())}`;
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(PERSONAL_INFO.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: subject, servico: serviceTitle, nome: data.name, email: data.email, telefone: data.phone, orcamento: data.budget, prazo: data.deadline, mensagem: data.details }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('sent');
      setData({ ...EMPTY });
      onSent?.();
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="font-display text-2xl font-medium">Pedido preparado!</h3>
        <p className="muted max-w-sm text-sm">
          Se a janela do WhatsApp ou do e-mail abriu, basta carregar em enviar. Respondo normalmente em menos de 24 horas.
        </p>
        <button type="button" className="btn-ghost mt-2" onClick={() => setStatus('idle')}>Fazer outro pedido</button>
      </div>
    );
  }

  const err = (f) => errors[f] && <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors[f]}</p>;

  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); sendWhatsApp(); }} className="space-y-6">
      {/* 1. Tipo de serviço */}
      <fieldset>
        <legend className="label">1. Que tipo de serviço procura? <span className="text-accent-deep dark:text-accent">*</span></legend>
        <div className={`mt-2 grid gap-2 ${compact ? 'grid-cols-2' : 'grid-cols-2 lg:grid-cols-3'}`}>
          {[...SERVICES, { id: 'outro', title: 'Outro / não sei', icon: null }].map((s) => {
            const Icon = s.icon;
            const active = data.service === s.id;
            return (
              <button
                type="button"
                key={s.id}
                onClick={() => set('service')({ target: { value: s.id } })}
                aria-pressed={active}
                className={`group relative flex items-center gap-2.5 rounded-xl border px-3 py-3 text-left text-[13px] leading-tight transition ${
                  active
                    ? 'border-accent bg-accent/10 text-slate-900 dark:text-white'
                    : 'border-slate-200 text-slate-700 hover:border-slate-400 dark:border-white/10 dark:text-slate-300 dark:hover:border-white/30'
                }`}
              >
                {Icon && <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-accent-deep dark:text-accent' : 'text-slate-400'}`} />}
                <span className="font-medium">{s.title}</span>
                {active && <Check className="absolute right-2 top-2 h-3.5 w-3.5 text-accent-deep dark:text-accent" />}
              </button>
            );
          })}
        </div>
        {err('service')}
      </fieldset>

      {/* 2. Dados */}
      <div>
        <p className="label">2. Os seus dados</p>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="cf-name" className="sr-only">Nome</label>
            <input id="cf-name" className="input" placeholder="Nome *" value={data.name} onChange={set('name')} autoComplete="name" />
            {err('name')}
          </div>
          <div>
            <label htmlFor="cf-email" className="sr-only">E-mail</label>
            <input id="cf-email" type="email" className="input" placeholder="E-mail" value={data.email} onChange={set('email')} autoComplete="email" />
            {err('email')}
          </div>
          <div>
            <label htmlFor="cf-phone" className="sr-only">Telefone</label>
            <input id="cf-phone" type="tel" className="input" placeholder="Telefone / WhatsApp" value={data.phone} onChange={set('phone')} autoComplete="tel" />
          </div>
          {/* Campo escondido contra robôs de spam */}
          <input type="text" name="company" value={data.company} onChange={set('company')} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        </div>
      </div>

      {/* 3. Projecto */}
      <div>
        <p className="label">3. Sobre o projecto</p>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="cf-budget" className="mb-1 block text-[11px] text-slate-500">Orçamento aproximado</label>
            <select id="cf-budget" className="input" value={data.budget} onChange={set('budget')}>
              {BUDGETS.map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="cf-deadline" className="mb-1 block text-[11px] text-slate-500">Prazo</label>
            <select id="cf-deadline" className="input" value={data.deadline} onChange={set('deadline')}>
              {DEADLINES.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cf-details" className="sr-only">Detalhes</label>
            <textarea id="cf-details" rows={compact ? 3 : 4} className="input resize-y" placeholder="Descreva o que precisa: o problema, quem vai usar, funcionalidades importantes… *" value={data.details} onChange={set('details')} />
            {err('details')}
          </div>
        </div>
      </div>

      {status === 'error' && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300">
          Não foi possível enviar o e-mail. Tente pelo WhatsApp ou escreva para {PERSONAL_INFO.email}.
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="btn flex-1 bg-[#25D366] text-white hover:bg-[#1ebe5b]">
          <WhatsappIcon className="h-4 w-4" /> Enviar pelo WhatsApp
        </button>
        <button type="button" onClick={sendEmail} disabled={status === 'sending'} className="btn-primary flex-1">
          {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
          {status === 'sending' ? 'A enviar…' : 'Enviar por e-mail'}
        </button>
      </div>
      <p className="text-center text-[11px] text-slate-500">Resposta em menos de 24 horas · Sem compromisso</p>
    </form>
  );
}
