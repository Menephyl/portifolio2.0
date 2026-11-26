# ⚡ Relatório Mestre de Aprendizado, Arquitetura & Pipeline de Engenharia

> **Plataforma:** Portfólio Yan Menephyl (`https://yandev-nine.vercel.app`)
> **Posicionamento:** Engenharia Full-Stack, Arquitetura de Software & Automações com IA (Foco em ROI & Escala)
> **Data de Atualização:** 23 de Novembro de 2026
> **Direção Criativa & Engenharia:** Antigravity Creative Engineering Engine
> **Status:** Unificado & Cumulativo (Fundação Full-Stack + Refatoração Cinematográfica 3D + Pipeline + SEO)

---

## 1. Sumário Executivo & Reposicionamento Estratégico

Este documento consolida **todo o histórico técnico, decisões arquiteturais e pipelines** desenvolvidos no projeto, desde a fundação inicial Full-Stack (tRPC, Drizzle ORM, MySQL, Express) até a evolução cinematográfica com Scrollytelling 3D, Web Audio API nativa e estratégias avançadas de SEO.

### A Tese de Negócio

- **Narrativa de Autoridade:** A jornada pessoal *"De Dançarino de Salão a Analista de Sistemas & Arquiteto de IA"* ancora atributos de rigor técnico: disciplina diária, consciência espacial, ritmo de execução e capacidade analítica aplicados à Engenharia de Software.
- **Engenharia Orientada a ROI:** O portfólio não comercializa "linhas de código" ou "ferramentas soltas", mas sim **eliminação de gargalos operacionais, blindagem de integridade de dados e geração mensurável de lucro** para empresas.
- **Identidade Visual Quântica (Átomo Energizado):**
  - `--bg-void`: `#030712` (Fundo abissal azul-chumbo profundo)
  - `--bg-surface`: `#0A1124` (Cards e superfícies com efeito glassmorphism 3D)
  - `--accent-cyan`: `#00D2FF` (Energia primária, órbitas, realces tecnológicos e interatividade)
  - `--accent-amber`: `#F59E0B` (Uso restrito e exclusivo para métricas de ROI, indicadores financeiros e botões de conversão)
  - `--text-silver`: `#E2E8F0` (Tipografia principal em prata claro de alto contraste)
  - **Modo Claro (WCAG AAA):** Superfícies `#F8FAFC` e `#FFFFFF`, textos `#0F172A` e `#334155`, e acentos `#0284C7` e `#B45309`.

---

## 2. Histórico Cumulativo de Implementação (Fase a Fase)

```mermaid
flowchart TD
    Fase1["Fase 1: Fundação Full-Stack (React 19 + tRPC + MySQL + Drizzle)"] --> Fase2["Fase 2: Vitrine Comercial & Prova Social"]
    Fase2 --> Fase3["Fase 3: Identidade Quântica & Scrollytelling 3D"]
    Fase3 --> Fase4["Fase 4: Sound Design Procedural (Web Audio API)"]
    Fase4 --> Fase5["Fase 5: System Boot HUD & Organismo Tecnológico"]
    Fase5 --> Fase6["Fase 6: Catálogo Estratégico & Acessibilidade WCAG AAA"]
    Fase6 --> Fase7["Fase 7: Open Graph 1200x630 & Arquitetura de SEO"]
```

---

### Fase 1: Fundação Full-Stack & Backend Reativo (Base Histórica)

- **Core da Aplicação:** Construído sobre **React 19**, **TypeScript** e **Vite**, garantindo compilação ultra-rápida e tipagem estrita de ponta a ponta.
- **Camada de Backend (tRPC + Express):**
  - Servidor Express estruturado com procedimentos tRPC (`server/routers.ts`), eliminando a necessidade de rotas REST manuais e garantindo *End-to-End Type Safety*.
  - Cache inteligente na integração com a **GitHub API** para buscar os repositórios reais do usuário `Menephyl`, evitando *rate limits*.
- **Persistência de Dados (Drizzle ORM + MySQL):**
  - Schemas tipados (`drizzle/schema.ts`) para armazenamento e gestão de leads/contatos comerciais.
  - Validação estrita de entradas em tempo de execução via **Zod**.
- **Formulário de Contato Comercial:**
  - Componente `ContactForm` com sanitização, validação regex de e-mail e envio automatizado com feedback instantâneo.
- **Roteamento Leve:** Uso de `wouter` para navegação minimalista sem a sobrecarga do react-router tradicional.

---

### Fase 2: Vitrine Comercial, Social Proof & Ferramentas de Conversão

- **Vitrine de Projetos em Destaque:**

  - *Brazukas Delivery:* Plataforma completa com geolocalização e interface de pedidos em tempo real.
  - *E-book Manual da Vida Moderna:* Landing Page de alta conversão para infoprodutos acadêmicos.
  - *Amakha Filipe / Sanderson AMK:* landing page simples para apresentação de MMN para se cadastrarem.
- **LinkedIn UI Testimonials:**

  - Seção de depoimentos e recomendações que replica com fidelidade milimétrica a interface profissional do LinkedIn (Dark Theme).
- **Estoque de Templates de Pronta Entrega:**

  - Vitrine de templates comerciais prontos, acompanhada do CTA de ticket acessível: *"Tenha acesso aos meus projetos comerciais por apenas UM CAFÉ!"*.
- **Elevador FAB (Scroll Inteligente):**

  - Botão flutuante inferior que monitora o scroll da página, invertendo a direção para conduzir o usuário ao fundo da página ou ao topo com um clique.

---

### Fase 3: Transição Cinematográfica & Scrollytelling 3D

- **Eliminação Completa do Verde Esmeralda:** Migração de todos os componentes para o Design System do Átomo Energizado.
- **Scrollytelling Sticky Container (`HeroSection.tsx`):**
  - Trilho de rolagem de `480vh` ancorando um container sticky `100dvh`.
  - Controle de rotação do átomo amarrado à posição de rolagem com aceleração cinematográfica.
- **Solução Definitiva do Bug de Tela Preta:**
  - O decodificador do navegador travava e exibia quadros pretos durante o *scrubbing* rápido.
  - **Correção em Camadas (Double-Buffering):**
    1. Imagem de pôster de alta resolução (`hero-poster.jpg`) fixada no plano de fundo imediato sob o vídeo.
    2. Overlap crossfade: de `p = 0.0` a `0.75` o vídeo mantém opacidade total; a partir de `p = 0.20`, o conteúdo da Hero ("De Dançarino a Analista") já inicia sua transição suave de opacidade e elevação vertical, evitando qualquer vazio visual.
    3. Trava de sincronização RAF (`requestAnimationFrame`) que só dispara seeks quando `video.readyState >= 2` e `!video.seeking`.

---

### Fase 4: Engine de Áudio Procedural (Web Audio API Nativa)

- **Substituição do Player Externo do YouTube:** O antigo componente `AmbientAudio` baseado no YouTube foi substituído por um sintetizador procedural nativo sem dependências de rede.
- **Zero Arquivos MP3 / Zero Bytes de Download:**
  - Os efeitos sonoros são gerados proceduralmente via osciladores senoidais e triangulares do navegador (`OscillatorNode` + `GainNode`).
  - Decaimentos exponenciais eliminam estalos (*clicks/pops*) e garantem latência zero:
    - `playHoverTick()`: Pulso agudo e discreto (880Hz -> 1320Hz em 40ms) ao passar o mouse em nós 3D, botões e cards.
    - `playClickConfirm()`: Acorde rápido de 2 notas harmônicas (520Hz + 780Hz) confirmando ações e trocas de filtro.
    - `playThemeSwitch(nextTheme)`: Sweep de frequência modulado refletindo a mudança de iluminação (Dark/Light).
    - `playModalOpen()`: Chime futurista ao abrir o assistente comercial de IA.
- **Controle Global de Som (`SoundContext.tsx`):**
  - Gerenciamento unificado do estado sonoro da aplicação.
  - Botão de som fixo no Header com animação de pulso e mute instantâneo.

---

### Fase 5: System Boot HUD & Organismo Tecnológico 3D

- **Tela de Inicialização de Alta Autoridade (`HeroSection.tsx`):**
  - Cabeçalho: `ONLINE // YAN MENEPHYL • FULL-STACK & AI SYSTEMS`.
  - Posicionamento em destaque: *"Arquitetura escalável, automações com IA e sistemas focados em ROI."*.
  - 4 Barras de telemetria baseadas em provas reais de engenharia, convergindo a 100%:
    1. `01 Full-Stack Architecture (React • Node • .NET)`
    2. `02 AI Agents & n8n Automations`
    3. `03 3D Shaders & Web Audio Engine`
    4. `04 +30 Sistemas & SaaS em Produção` (Destaque em Âmbar `#F59E0B`).
  - Gate de áudio limpo com botões objetivos: *"Entrar com som"* (desbloqueia `AudioContext`) e *"Prefiro sem som"*, sem emojis duplicados e com ícones vetoriais `Volume2` e `VolumeX`.
  - Rodapé institucional: `★ Parceiro Oficial DevClub • Prime Team`.
- **Organismo Tecnológico ("Núcleo Full-Stack & IA"):**
  - Componente [TechnologicalOrganism.tsx](file:///c:/Real_projects/portifolio2.0/client/src/components/TechnologicalOrganism.tsx) inserido entre Habilidades e Arquitetura.
  - Constelação interativa conectando os pilares de desenvolvimento com sinapses SVG animadas, destacando impacto comercial e tecnologias ao toque/hover.

---

### Fase 6: Reorganização do Catálogo & Acessibilidade WCAG AAA

- **Reorganização de Projetos:**
  - *Dashboard Next* e *Applive Moedas* (aplicação estilo TikTok com salas ao vivo, gamificação e conversão de moedas via PIX) movidos para **Projetos em Andamento**.
  - Inclusão do sistema de **Marketing Multinível (MMN / Recadastramento)** estilo S-Move, AMK e Atlântica nos templates comerciais.
  - Botões diretos com link de WhatsApp em cada card de template com mensagem pré-configurada para conversão imediata de pedidos.
  - Projetos acadêmicos categorizados por **Habilidades Técnicas** (Manipulação de DOM, Arquitetura MVC, Integridade Transacional) em vez de instituições de ensino.
- **Auditoria de Contraste WCAG AAA (Tema Light):**
  - O bloco do Organismo Tecnológico e as seções Sobre Mim e Habilidades foram refinados com fundos `#F8FAFC` / `#FFFFFF`, bordas `#CBD5E1`, títulos em `#0F172A` e corpos de texto em `#334155`.
  - Botões de ação secundária como *"Ver Trajetória Completa"* e *"Baixar Currículo"* agora possuem fundo branco, texto `#0F172A` e borda sólida de 2px para legibilidade impecável.

---

### Fase 7: Open Graph Preview (1200x630) & Infraestrutura de SEO

- **Card Oficial de Compartilhamento ([og-preview.png](file:///c:/Real_projects/portifolio2.0/client/public/og-preview.png)):**
  - Imagem estática gerada via FFmpeg em `1200x630px` contendo o átomo energizado, logo oficial do DevClub, título `Yan Menephyl`, subtítulo em ciano e faixa de impacto em âmbar (`+30 Projetos em Produção | Sistemas Escaláveis & Automações 24/7`).
- **Arquitetura de Indexação Completa:**
  - Inserção de Canonical URL e meta tags no [client/index.html](file:///c:/Real_projects/portifolio2.0/client/index.html).
  - Schema estruturado **Schema.org JSON-LD** (`Person` / `SoftwareEngineer`).
  - Criação de [client/public/robots.txt](file:///c:/Real_projects/portifolio2.0/client/public/robots.txt) e [client/public/sitemap.xml](file:///c:/Real_projects/portifolio2.0/client/public/sitemap.xml).

---

## 3. Pipelines Técnicos Detalhados

### 3.1. Pipeline de Mídia & Scrollytelling 3D (FFmpeg + Scrubbing)

```bash
# 1. Pipeline Obrigatório de Transcodificação FFmpeg (keyint=1)
ffmpeg -y -i input-atom.mp4 \
  -vf "scale=1920:-2:flags=lanczos" \
  -c:v libx264 \
  -x264-params keyint=1:min-keyint=1:scenecut=0 \
  -g 1 \
  -crf 22 \
  -preset slow \
  -pix_fmt yuv420p \
  -movflags +faststart \
  -an client/public/hero-atom-optimized.mp4

# 2. Extração do Poster Frame Estático (Garante zero tela preta)
ffmpeg -y -ss 00:00:00.100 -i client/public/hero-atom-optimized.mp4 \
  -vframes 1 -q:v 2 client/public/hero-poster.jpg
```

**Diretrizes de Execução no Frontend:**

- Todo frame de vídeo atua como **Keyframe (I-frame)**, permitindo que saltos de milissegundos causados pela rolagem do mouse sejam decodificados instantaneamente sem atraso de interpolação.
- O evento de scroll é capturado via `requestAnimationFrame` throttled.
- A sincronização respeita a guarda: `if (!video.seeking && video.readyState >= 2)`.

---

### 3.2. Pipeline de Áudio Procedural (Web Audio API)

```typescript
// Exemplo arquitetural do sintetizador procedural em soundEngine.ts
function playTone(freqStart: number, freqEnd: number, duration: number, type: OscillatorType = "sine") {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== "running") return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(freqEnd, ctx.currentTime + duration);

  gain.gain.setValueAtTime(0.05, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + duration);
}
```

---

### 3.3. Pipeline de Geração Automatizada do Open Graph

O arquivo de prévia social foi construído pelo script [scripts/make-og.cjs](file:///c:/Real_projects/portifolio2.0/scripts/make-og.cjs):

```bash
node scripts/make-og.cjs
```

- Composição multicamada via FFmpeg `filter_complex`:
  - Camada 0: `hero-poster.jpg` escalado e recortado para `1200x630`.
  - Camada 1: Vinheta cósmica escura para foco no texto central.
  - Camada 2: Borda exterior em ciano energizado (`#00D2FF`).
  - Camada 3: Logo oficial do DevClub em alta fidelidade dentro de um pill com acabamento glassmorphism.
  - Camada 4: Tipografia nítida do nome e área de atuação.
  - Camada 5: Destaque em âmbar `#F59E0B` para a métrica de +30 projetos em produção e ROI comprovado.

---

### 3.4. Pipeline de Backend & Dados (tRPC + Drizzle ORM)

- **Rotas Type-Safe (`server/routers.ts`):** Definição de routers tipados que se comunicam diretamente com o client através do `@trpc/client` e `@tanstack/react-query`.
- **Migrações e Schemas (`drizzle/`):** Modelagem declarativa em TypeScript gerando migrações SQL limpas para MySQL.
- **Validação de Entrada:** Esquemas `Zod` blindando todas as chamadas de API contra injeções ou tipos incompatíveis.

---

## 4. Guia "Pós" para SEO & Otimização de Tráfego

### 4.1. Configurações Ativas no Projeto

- **Meta Tags & Redes Sociais ([client/index.html](file:///c:/Real_projects/portifolio2.0/client/index.html)):**
  - `og:type = website`
  - `og:title = Yan Menephyl | Engenharia Full-Stack, IA & Automações`
  - `og:description = Engenharia de Software de alta performance, plataformas SaaS escaláveis, agentes de IA e automações com foco comprovado em ROI.`
  - `og:image = https://yandev-nine.vercel.app/og-preview.png` (1200x630px)
  - `twitter:card = summary_large_image`
  - `canonical = https://yandev-nine.vercel.app/`
  - `robots = index, follow`
- **Schema.org JSON-LD:** Marcação estruturada do tipo `Person` e competências em `knowsAbout`.
- **Rastreabilidade:** [client/public/robots.txt](file:///c:/Real_projects/portifolio2.0/client/public/robots.txt) e [client/public/sitemap.xml](file:///c:/Real_projects/portifolio2.0/client/public/sitemap.xml) integrados no deploy.

---

### 4.2. Checklist Prático Pós-Deploy

```mermaid
flowchart LR
    A["Deploy no Vercel"] --> B["Google Search Console"]
    B --> C["Submeter sitemap.xml"]
    C --> D["Inspeção de URL & Indexação"]
    D --> E["Validação em Social Debuggers"]
    E --> F["Auditoria Core Web Vitals"]
```

#### Passo 1: Cadastro e Submissão no Google Search Console

1. Acesse o [Google Search Console](https://search.google.com/search-console).
2. Adicione a propriedade: `https://yandev-nine.vercel.app/`.
3. Verifique a propriedade (via meta tag no `<head>` ou registro DNS).
4. Em **Sitemaps**, insira a URL: `https://yandev-nine.vercel.app/sitemap.xml` e envie.
5. Use a ferramenta de **Inspeção de URL** para consultar `https://yandev-nine.vercel.app/` e clique em **"Solicitar Indexação"** para priorizar o rastreamento.

#### Passo 2: Limpeza de Cache de Compartilhamento (Social Debuggers)

Para que o novo card `1200x630` apareça imediatamente nas redes sociais sem exibir dados antigos:

- **LinkedIn Post Inspector:** [https://www.linkedin.com/post-inspector/](https://www.linkedin.com/post-inspector/)*(Cole a URL e force a atualização dos metadados).*
- **Facebook Sharing Debugger:** [https://developers.facebook.com/tools/debug/](https://developers.facebook.com/tools/debug/)*(Execute "Scrape Again" para renovar o cache do Facebook e WhatsApp).*
- **Twitter Card Preview:** Valide o card de resumo grande em rascunho de post.
- **WhatsApp Web:** Envie a URL em uma conversa de teste e confirme a exibição correta de imagem, título e descrição.

#### Passo 3: Métricas de Core Web Vitals (Lighthouse)

- **LCP (Largest Contentful Paint):** Abaixo de `1.8s`. O pôster fixo `hero-poster.jpg` atua como primeira imagem do DOM, garantindo renderização instantânea do maior elemento visual.
- **CLS (Cumulative Layout Shift):** Pontuação `0`. Dimensões fixas e layout baseado em `100dvh` impedem saltos de tela durante o scroll.
- **INP (Interaction to Next Paint):** Abaixo de `100ms`. Manipuladores de áudio e scroll desacoplados de renderizações pesadas.

#### Passo 4: Estratégia de Backlinks & Autoridade Técnica

1. **GitHub Profile:** Inserir card estilizado do portfólio no repositório público `Menephyl/Menephyl`.
2. **LinkedIn Featured:** Posicionar o portfólio em primeiro lugar na seção "Em Destaque" do perfil pessoal.
3. **Comunidade DevClub:** Compartilhar o case de engenharia e obter menção/link na vitrine de parceiros oficiais.
4. **Artigos Técnicos:** Publicar estudos de caso no Dev.to e LinkedIn Pulse focando em *"Arquitetura de Automação com n8n e React"* com links contextuais apontando para o portfólio.

---

## 5. Tabela de Comandos Operacionais

| Operação | Comando | Descrição |
| :------------------------------------ | :--------------------------- | :------------------------------------------------------------------------- |
| **Checagem de Tipos** | `pnpm check` | Roda`tsc --noEmit` em toda a base TypeScript. |
| **Build de Produção** | `pnpm build` | Compila os chunks do frontend com Vite e o bundle do servidor com esbuild. |
| **Geração de Social Card** | `node scripts/make-og.cjs` | Reconstrói o card`og-preview.png` em 1200x630 via FFmpeg. |
| **Servidor de Desenvolvimento** | `pnpm dev` | Inicia o ambiente de desenvolvimento local Full-Stack. |

---

*Este documento é a fonte única de verdade arquitetural e operacional do Portfólio Yan Menephyl 2.0.*
