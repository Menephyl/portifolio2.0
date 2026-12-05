-

# 📘 RELATÓRIO ESTRUTURAL & HANDOFF PARA IA — PORTFÓLIO YAN MENEPHYL 2.0

> **Finalidade deste Documento:** Servir como **mapa estrutural verificável (Ground Truth)** para que outra IA ou Engenheiro Sênior possa ler, auditar a correspondência exata entre arquitetura e arquivos reais no repositório, e dar continuidade ao desenvolvimento (incluindo o módulo original do **Livreto Interativo de Exercícios** em `/exercicios`).

---

## 1. VISÃO GERAL DA ARQUITETURA & STACK REAL

- **--Domínio / Produção:** `https://yandev-nine.vercel.app/`
- **Frontend:** React 19 + TypeScript + Vite + TailwindCSS v4 + Framer Motion + Wouter (`/` e `/exercicios`).
- **Backend:** Node.js + Express + tRPC (`server/routers.ts`) + Drizzle ORM + MySQL (`drizzle/schema.ts`) + Zod.
- **Mídia & 3D:** Three.js (`Immersive3DBackground.tsx`), Vídeo 60fps/keyint=1 (`hero-atom-optimized.mp4`), Pôster fallback (`hero-poster.jpg`), Embed full-bleed GIFER `https://gifer.com/embed/8FLR`.
- **Áudio Procedural:** Web Audio API nativa (`client/src/lib/soundEngine.ts` + `client/src/contexts/SoundContext.tsx`), sem dependência de arquivos `.mp3` externos.

---

## 2. MAPA DE CORRESPONDÊNCIA ESTRUTURAL (ARQUIVOS ↔ RESPONSABILIDADES)

Use esta tabela para auditar a correspondência real no workspace:

### 2.1. Núcleo, Roteamento & Contextos

| Arquivo | Responsabilidade Verificável |
| :--------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `client/src/App.tsx` | Wrapper raiz com`ErrorBoundary`, `ThemeProvider` (`defaultTheme="dark"`, `switchable`), `SoundProvider`, `TooltipProvider` e rotas Wouter (`/`, `/exercicios`, `/404`). |
| `client/src/pages/Home.tsx` | Orquestrador da Landing Page:`Immersive3DBackground`, `AmbientAudio`, `Header`, `HeroSection`, `AboutSection`, `SkillsSection`, `FeaturedProjectsSection`, `TemplateStockSection`, `TestimonialsSection`, `CertificationsSection`, `AcademicProjectsSection`, `ContactSection`, `Footer`, `PrimeAssistantWidget`. |
| `client/src/pages/ExercisesPage.tsx` | Página dedicada (`/exercicios`) para o acervo técnico e fundamentos (*"Para mim, nada é à toa"*). **Alvo principal de expansão para o Livreto de Exercícios.** |
| `client/src/contexts/ThemeContext.tsx` | Controle de tema Dark/Light com persistência em`localStorage`. |
| `client/src/contexts/SoundContext.tsx` | Estado global`isSoundEnabled`, inicialização do `AudioContext` (`initSound`) e hooks (`playHoverTick`, `playClickConfirm`, `playThemeSwitch`, `playModalOpen`). |
| `client/src/lib/soundEngine.ts` | Sintetizador Web Audio API procedural (osciladores +`GainNode` exponencial + drone modulado pelo scroll). |

### 2.2. Seções & Componentes Principais

| Arquivo | Responsabilidade Verificável |
| :---------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `client/src/components/Header.tsx` | Navegação fixa, logo com GIF animado do átomo (`/assets/reactatom.gif`), selo `★ Parceiro Oficial DevClub`, botão de áudio interativo, link discreto de dançarino no hover e toggle Dark/Light. |
| `client/src/components/HeroSection.tsx` | Preloader HUD (`ONLINE // YAN MENEPHYL • FULL-STACK & AI SYSTEMS`), gate de áudio (`Entrar com som` / `Prefiro sem som`), selo `★ Parceiro Oficial DevClub • Prime Team`, fundo full-bleed `https://gifer.com/embed/8FLR` em máxima dimensão, e Scrollytelling 3D (`480vh` ➔ `100dvh` sticky) com crossfade contínuo sem tela preta. |
| `client/src/components/AboutSection.tsx` | Narrativa de posicionamento + carrossel de mídia (`ABOUT_PHOTOS`), iniciando em `index 0` com o embed `https://gifer.com/embed/8FLR` seguido das fotos profissionais (`yan2.png`, `yan3.png`, `y4.png`, `yan-profile.webp`), cards de valores e timeline expansível. |
| `client/src/components/SkillsSection.tsx` | Seção*"Habilidades & Arquitetura Estratégica"* (abordagem Valor Primeiro, Técnica Depois) +`TechnologicalOrganism`. |
| `client/src/components/TechnologicalOrganism.tsx` | Constelação 3D interativa (*"O Núcleo Full-Stack & IA"*) conectando pilares com sinapses SVG animadas e cards de impacto comercial. |
| `client/src/components/FeaturedProjectsSection.tsx` | Vitrine de projetos em produção, em andamento (*Dashboard Next*, *Applive Moedas*) e filtros. |
| `client/src/components/TemplateStockSection.tsx` | Carrossel Embla com templates prontos (incluindo modelo MMN / Recadastramento), CTA*"UM CAFÉ"* e botão de pedido direto via WhatsApp em cada template. |
| `client/src/components/AcademicProjectsSection.tsx` | Projetos acadêmicos categorizados por habilidades técnicas de engenharia (não por instituição). |
| `client/src/components/PrimeAssistantWidget.tsx` | Assistente comercial flutuante (Diagnóstico Comercial & ROI) com integração n8n webhook + fallback local, FABs de WhatsApp/Instagram e botão elevador de scroll. |

### 2.3. Design System & Tokens (`client/src/index.css`)

- **Dark Mode (Padrão):** `--bg-void: #030712`, `--bg-surface: #0A1124`, `--accent-cyan: #00D2FF`, `--accent-amber: #F59E0B` (exclusivo para ROI, métricas financeiras e CTAs), `--text-silver: #E2E8F0`.
- **Light Mode (WCAG AAA):** `--bg-void: #F8FAFC`, `--bg-surface: #FFFFFF`, `--text-silver: #0F172A`, `--text-silver-muted: #334155`, `--accent-cyan: #0284C7`, `--accent-amber: #B45309`.

### 2.4. SEO, Open Graph & Scripts

- `client/index.html`: Meta tags Open Graph (`og:image` 1200x630), Twitter Card `summary_large_image`, Canonical URL, `robots`, e Schema.org JSON-LD (`Person`).
- `client/public/og-preview.png`: Imagem estática `1200x630px` gerada via `scripts/make-og.cjs`.
- `client/public/robots.txt` & `client/public/sitemap.xml`: Configurados para `https://yandev-nine.vercel.app/`.

---

## 3. PROMPT ORIGINAL PARA DESENVOLVER O LIVRETO DE EXERCÍCIOS (`/exercicios`)

> **Instrução:** Copie e utilize o prompt abaixo para instruir a IA a construir a experiência definitiva e original do **Livreto Interativo de Exercícios** dentro de `client/src/pages/ExercisesPage.tsx`, mantendo 100% de coerência visual, sonora e estratégica com o restante do portfólio.

```markdown
Atue como Diretor Criativo e Engenheiro Front-End Sênior. Vamos evoluir a página `/exercicios` (`client/src/pages/ExercisesPage.tsx`) de uma grade estática simples para um **Livreto Técnico Interativo ("Caderno Quântico de Engenharia — Do Movimento ao Código")**, mantendo 100% da identidade visual do portfólio (`#030712`, `#0A1124`, `#00D2FF`, `#F59E0B`, `#E2E8F0` + suporte WCAG AAA no Light Mode) e integração nativa com o `SoundContext` (`playHoverTick`, `playClickConfirm`, `playModalOpen`).

### CONCEITO ORIGINAL (ALINHADO À TRAJETÓRIA DO YAN MENEPHYL)
O livreto deve traduzir a filosofia *"Para mim, nada é à toa"* conectando **coreografia / ritmo / precisão** (da dança de salão) com **lógica / arquitetura / entrega comercial** (da engenharia de software). Em vez de parecer uma lista escolar, o visitante deve sentir que está folheando um **Manual de Campo / Caderno de Bordo Técnico** de um engenheiro que domina a base para construir sistemas lucrativos.

### REQUISITOS DE INTERFACE E EXPERIÊNCIA (UX/UI)
1. **Capa & Índice Interativo (Modo Livreto / Paginação 3D):**
   - Adicione um seletor de visualização no topo: **`Modo Livreto (Folhear Páginas)`** e **`Modo Grade (Visão Geral)`**.
   - No **Modo Livreto**, implemente uma experiência de páginas duplas (ou folha única focada no mobile) com animação 3D de virar página via Framer Motion (`rotateY` + `perspective`), numeração de capítulo (`CAPÍTULO 01` a `07`), barra de progresso de leitura e botões *Página Anterior* / *Próxima Página* (com `playClickConfirm()`).
2. **Estrutura de Cada Página / Capítulo do Livreto:**
   - **Lado Esquerdo (Contexto & Problema Real):**
     - Categoria técnica (ex: *Lógica Algorítmica*, *Manipulação de DOM*, *APIs REST*, *POO em C#*).
     - O **Desafio Técnico** enfrentado e a **Ponte Comercial ("Por que isso importa em produção?")** explicando como aquele fundamento evita bugs, lentidão ou prejuízo em sistemas reais (destaque em Âmbar `#F59E0B`).
   - **Lado Direito (Snippet / Anatomia do Código + Ação):**
     - Um mini-bloco visual estilizado estilo terminal/editor mostrando um trecho real ou padrão arquitetural aprendido naquele exercício (ex: `async/await` com tratamento de erro, `map/filter/reduce`, encapsulamento em C#, ou montagem de URL parametrizada do WhatsApp).
     - Chips de stacks dominadas e botões de **Ver Repositório (GitHub)** e **Testar Ao Vivo (Demo)** quando disponível.
3. **Filtro por Habilidade de Engenharia:**
   - Filtros interativos (`Todos`, `Algoritmos & Lógica`, `DOM & UI`, `APIs & Full-Stack`, `C# & POO`) com som de clique e contador dinâmico.
4. **Encerramento do Livreto (Contracapa de Conversão):**
   - Na última página do livreto, exiba um resumo de evolução (*Fundamentos ➔ Sistemas em Produção*) com CTA direto em Âmbar `#F59E0B` para agendar um projeto ou conversar no WhatsApp, além do selo `★ Parceiro Oficial DevClub • Prime Team`.
5. **Garantia Técnica:**
   - Não quebre a rota `/exercicios` em `client/src/App.tsx`, mantenha suporte total aos temas Dark/Light e valide com `pnpm check` ao final.
```
