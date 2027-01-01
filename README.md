# Portfólio · Lídio Cortez

Portfólio pessoal de **Lídio Cortez**, desenvolvedor web fullstack (Laravel, React, MySQL) em Luanda, Angola.

Feito com **React 19, Vite, Tailwind CSS 3, Framer Motion e lucide-react**. Publicado na **Vercel**.

---

## O que mudou nesta versão

- **Modo claro / escuro a funcionar:** botão sol/lua no menu.
  - Na primeira visita segue o sistema do visitante; depois grava a escolha.
  - Não há "flash" branco ao abrir em modo escuro.
  - Antes não funcionava porque faltava `darkMode: 'class'` no `tailwind.config.js`, e algumas secções tinham cores escuras fixas.
- **Projectos com botões:**
  - **Ver site:** abre o site publicado (ex.: Vercel) numa nova aba.
  - **Ver demo:** para sistemas com backend; abre o vídeo do sistema a funcionar (YouTube, Google Drive, Loom ou ficheiro `.mp4`), com a opção "Abrir numa nova aba".
  - **Código:** abre o repositório no GitHub numa nova aba. Sem link, aparece "Código privado".
  - Filtros Todos / Fullstack / Frontend e projecto em destaque.
- **Nova secção "Serviços":** 6 serviços, cada um com o botão "Pedir este serviço", que abre o formulário já com esse serviço escolhido.
- **Formulário de orçamento** (no fim da página e no botão "Pedir orçamento"):
  - O visitante escolhe o tipo de serviço e indica nome, e-mail, telefone, orçamento, prazo e detalhes.
  - Envia pelo **WhatsApp** (mensagem já escrita) ou por **e-mail**.
- **Novas secções:** "Sobre" com o percurso profissional (dados do CV), "Stack" por grupos e "Como trabalho" (4 passos).
- **Outras melhorias:**
  - menu para telemóvel;
  - botão flutuante do WhatsApp;
  - botão "Descarregar CV" a funcionar;
  - título, descrição e imagem de partilha para Google, WhatsApp e LinkedIn;
  - acessibilidade (teclado, contraste, Esc fecha as janelas).

---

## Como alterar o conteúdo

**Tudo está num só ficheiro: `src/data/portfolioData.js`.** Não é preciso mexer nos componentes.

### 1. Adicionar ou editar um projecto

```js
{
  id: 'palanca-school',            // único, sem espaços
  title: 'Palanca School',
  category: 'SaaS · Gestão escolar',
  type: 'fullstack',               // 'frontend' | 'fullstack' | 'desktop' (filtros)
  featured: true,                  // true = cartão grande em destaque (usar só num)
  year: '2026',
  description: '...',
  highlights: ['...', '...'],      // aparecem só no cartão em destaque
  stack: ['Laravel', 'MySQL'],
  img: '/palanca_school.png',      // imagem em public/ (ideal 1600×1000). Vazio = capa automática
  live: '',                        // link do site publicado  → botão "Ver site"
  video: '',                       // link do vídeo           → botão "Ver demo"
  repo: '',                        // link do GitHub          → botão "Código"
}
```

**Vídeos de sistemas com backend:** há três formas de pôr o vídeo.

| Onde está o vídeo | O que pôr em `video` |
| --- | --- |
| YouTube: carregue como **"Não listado"** (só quem tem o link vê) | `'https://www.youtube.com/watch?v=XXXXXXXXXXX'` ou `'https://youtu.be/XXXXXXXXXXX'` |
| Google Drive: partilhe com "Qualquer pessoa com o link" | `'https://drive.google.com/file/d/ID_DO_FICHEIRO/view'` |
| Ficheiro no próprio site (até ~20 MB; grave em `public/videos/`) | `'/videos/palanca.mp4'` |

> Dica: grave o ecrã com o **OBS Studio** ou com a Barra de Jogo do Windows (`Win + Alt + R`). Um vídeo de 1 a 2 minutos a mostrar o fluxo principal chega.

### 2. Contactos, CV e foto

Em `PERSONAL_INFO`: e-mail, telefone, WhatsApp, GitHub, LinkedIn, foto (`public/profile.png`) e CV (`public/Lidio_Cortez_CV.pdf`). Para trocar o CV, substitua o PDF mantendo o nome.

### 3. Receber os pedidos por e-mail sem abrir o programa de e-mail (opcional)

Por defeito, "Enviar por e-mail" abre o programa de e-mail do visitante com a mensagem já escrita. Para receber directamente na sua caixa de correio:

1. Crie uma conta gratuita em https://formspree.io.
2. Carregue em **New Form** e copie o endereço (ex.: `https://formspree.io/f/abcdwxyz`).
3. Cole-o em `PERSONAL_INFO.formspreeEndpoint`.

### 4. Serviços, orçamentos, percurso, stack

`SERVICES`, `BUDGETS`, `DEADLINES`, `TIMELINE`, `STACK` e `PROCESS`, no mesmo ficheiro.

### 5. Cor de destaque

No `tailwind.config.js`, em `colors.accent` (âmbar por defeito). Muda a cor do site inteiro.

---

## Executar no computador

```bash
npm install
npm run dev        # abre em http://localhost:5173
npm run build      # gera a pasta dist/ (o que a Vercel publica)
npm run preview    # testar a versão final
```

## Publicar na Vercel

Faça commit e push para o GitHub. A Vercel volta a publicar sozinha (Framework: **Vite**, comando `npm run build`, pasta `dist`).

---

## Estrutura

```
src/
  data/portfolioData.js      ← TODO o conteúdo
  context/ThemeContext.jsx   ← modo claro/escuro
  context/HireContext.jsx    ← abrir o formulário de qualquer sítio
  components/
    layout/    Navbar, Footer, WhatsAppFloat
    sections/  Hero, Services, Projects, About, Stack, Process, Contact
    ui/        ContactForm, HireModal, VideoModal, ProjectCard, Modal, ThemeToggle, Reveal, BrandIcons
public/
  profile.png, elimy_metal.png, palanca_school.png, Lidio_Cortez_CV.pdf, og-image.png, videos/
```

## Contacto

📧 lidio334cortez@gmail.com · 💼 [LinkedIn](https://www.linkedin.com/in/lidio-cortez) · 🐙 [GitHub](https://github.com/Lidio-Cortez)
