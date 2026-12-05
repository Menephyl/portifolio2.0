import { useState, useMemo, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  LayoutGrid,
  Code2,
  ExternalLink,
  Github,
  Sparkles,
  Terminal,
  TrendingUp,
  Layers,
  CheckCircle2,
  Copy,
  Check,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  MessageCircle,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useSound } from "@/contexts/SoundContext";
import { useTheme } from "@/contexts/ThemeContext";

type SkillFilter =
  | "Todos"
  | "Algoritmos & Lógica"
  | "DOM & UI"
  | "APIs & Full-Stack"
  | "C# & POO";

interface ExerciseChapter {
  id: string;
  chapter: string;
  title: string;
  category: string;
  filterGroup: Exclude<SkillFilter, "Todos">;
  danceMetaphor: string;
  description: string;
  technicalChallenge: string;
  commercialBridge: string;
  skills: string[];
  codeFile: string;
  codeLang: string;
  codeSnippet: string;
  githubUrl: string;
  demoUrl?: string;
}

const CHAPTERS: ExerciseChapter[] = [
  {
    id: "dev-movies",
    chapter: "CAPÍTULO 01",
    title: "Menephyl Dev_Movies",
    category: "React & Consumo de APIs",
    filterGroup: "APIs & Full-Stack",
    danceMetaphor: "Sincronia de Tempo & Antecipação",
    description:
      "Aplicação SPA que consome API REST de filmes e séries, exibindo catálogos dinâmicos, detalhes e trailers em tempo real com estética cinematográfica.",
    technicalChallenge:
      "Orquestrar chamadas assíncronas paralelas sem travar a interface, tratando estados de loading, erros de rede e race conditions durante buscas rápidas.",
    commercialBridge:
      "Em e-commerces e SaaS reais, requisições mal gerenciadas causam telas congeladas e perda de vendas. Dominar async/await e estados resilientes mantém a conversão fluida sob tráfego intenso.",
    skills: ["React", "TypeScript", "REST API", "Styled Components"],
    codeFile: "useMoviesSync.ts",
    codeLang: "TypeScript",
    codeSnippet: `async function fetchCatalogWithGuard(endpoint: string, signal: AbortSignal) {
  try {
    const res = await fetch(endpoint, { signal });
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    const data = await res.json();
    return data.results ?? [];
  } catch (err) {
    if ((err as Error).name === "AbortError") return [];
    throw err;
  }
}`,
    githubUrl: "https://github.com/Menephyl/dev_movies",
    demoUrl: "https://dev-movies-three.vercel.app/",
  },
  {
    id: "crud-usuarios",
    chapter: "CAPÍTULO 02",
    title: "Sistema CRUD de Usuários",
    category: "Full-Stack & APIs REST",
    filterGroup: "APIs & Full-Stack",
    danceMetaphor: "Condução Limpa & Contrato de Par",
    description:
      "API e interface web para ciclo completo de cadastro, atualização parcial, listagem e remoção de registros com métodos GET, POST, PUT, PATCH e DELETE.",
    technicalChallenge:
      "Garantir consistência entre o estado visual no React e as respostas do servidor Express, validando payloads antes de persistir alterações.",
    commercialBridge:
      "Todo CRM, ERP ou painel financeiro depende de contratos de API íntegros. Um PATCH ou DELETE sem validação gera corrupção de dados e prejuízo operacional direto.",
    skills: ["Node.js", "Express", "React", "REST API"],
    codeFile: "users.controller.ts",
    codeLang: "TypeScript",
    codeSnippet: `router.patch("/users/:id", async (req, res) => {
  const { id } = req.params;
  const payload = validateUserPatch(req.body);
  if (!payload.success) {
    return res.status(400).json({ error: "Payload inválido" });
  }
  const updated = await userRepo.updatePartial(id, payload.data);
  return res.status(200).json(updated);
});`,
    githubUrl: "https://github.com/Menephyl/cadastrousuarios",
  },
  {
    id: "cardapio-whatsapp",
    chapter: "CAPÍTULO 03",
    title: "Cardápio Dinâmico + Checkout WhatsApp",
    category: "Lógica de Programação & DOM",
    filterGroup: "DOM & UI",
    danceMetaphor: "Precisão Rítmica no Fechamento",
    description:
      "Sistema de pedidos com cálculo de subtotal, adicionais e frete em tempo real, compilando o carrinho em uma mensagem estruturada direto para o WhatsApp.",
    technicalChallenge:
      "Calcular valores monetários sem erros de ponto flutuante e serializar múltiplos itens do carrinho em uma URL válida e legível.",
    commercialBridge:
      "É a base direta de sistemas de delivery e catálogos de conversão rápida: elimina atrito no checkout e transforma visitantes em pedidos pagos em segundos.",
    skills: ["JavaScript ES6+", "DOM Manipulation", "WhatsApp API"],
    codeFile: "checkoutWhatsApp.js",
    codeLang: "JavaScript",
    codeSnippet: `const buildOrderUrl = (cart, phone, deliveryFee = 0) => {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const total = (subtotal + deliveryFee).toFixed(2);
  const lines = cart.map(i => \`• \${i.qty}x \${i.name} (R$ \${(i.price * i.qty).toFixed(2)})\`);
  const msg = \`*Novo Pedido*\\n\${lines.join("\\n")}\\n*Total: R$ \${total}*\`;
  return \`https://wa.me/\${phone}?text=\${encodeURIComponent(msg)}\`;
};`,
    githubUrl: "https://github.com/Menephyl/cardapio_dinamico",
    demoUrl: "https://ahcardapio.vercel.app/",
  },
  {
    id: "cv-interativo",
    chapter: "CAPÍTULO 04",
    title: "CV Interativo com Menu Lateral",
    category: "Arquitetura SPA Vanilla",
    filterGroup: "DOM & UI",
    danceMetaphor: "Transição de Eixo Sem Perder a Base",
    description:
      "Single Page Application construída em JavaScript puro com roteamento modular de seções, sidebar fixa e zero recarregamento de página.",
    technicalChallenge:
      "Gerenciar estado de navegação e troca dinâmica de views sem depender de frameworks, mantendo o código desacoplado e fácil de evoluir.",
    commercialBridge:
      "Entender como uma SPA funciona por baixo dos panos permite otimizar bundles React, eliminar re-renders inúteis e entregar LCP abaixo de 1.5s.",
    skills: ["JavaScript", "HTML Semântico", "CSS3 Flex/Grid"],
    codeFile: "spaRouter.js",
    codeLang: "JavaScript",
    codeSnippet: `const navigateTo = (sectionId) => {
  document.querySelectorAll("[data-view]").forEach((el) => {
    const isActive = el.dataset.view === sectionId;
    el.classList.toggle("hidden", !isActive);
    el.setAttribute("aria-hidden", String(!isActive));
  });
  history.replaceState(null, "", \`#\${sectionId}\`);
};`,
    githubUrl: "https://github.com/Menephyl/Y_portifolioY",
    demoUrl: "https://ymenephyl.vercel.app",
  },
  {
    id: "techhelp-pro",
    chapter: "CAPÍTULO 05",
    title: "TechHelp.Pro Institucional",
    category: "UI/UX & Responsividade",
    filterGroup: "DOM & UI",
    danceMetaphor: "Consciência Espacial de Palco",
    description:
      "Plataforma institucional multipáginas desenhada para suporte técnico em TI e captação de clientes corporativos em múltiplos tamanhos de tela.",
    technicalChallenge:
      "Garantir hierarquia visual clara, contraste acessível e adaptação fluida entre mobile, tablet e desktop usando apenas CSS Grid e Flexbox.",
    commercialBridge:
      "Mais de 70% do tráfego pago chega via smartphone. Layouts responsivos bem arquitetados elevam a confiança imediata e reduzem a taxa de rejeição.",
    skills: ["HTML5", "CSS3", "Design Responsivo", "GitHub Pages"],
    codeFile: "layout-grid.css",
    codeLang: "CSS",
    codeSnippet: `.service-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: clamp(1rem, 2.5vw, 2rem);
  align-items: stretch;
}`,
    githubUrl: "https://github.com/Menephyl/analist_menephyl_works",
    demoUrl: "https://menephyl.github.io/analist_menephyl_works/index.html",
  },
  {
    id: "logica-dados",
    chapter: "CAPÍTULO 06",
    title: "Algoritmos & Estrutura de Dados (50+ Desafios)",
    category: "Algoritmos & JavaScript",
    filterGroup: "Algoritmos & Lógica",
    danceMetaphor: "Memória Muscular & Padrões de Passo",
    description:
      "Bateria intensiva de mais de 50 exercícios práticos cobrindo manipulação avançada de arrays, objetos aninhados, recursão e funções puras.",
    technicalChallenge:
      "Substituir loops imperativos complexos por pipelines declarativos legíveis, reduzindo complexidade ciclomática e efeitos colaterais.",
    commercialBridge:
      "Regras de negócio de comissionamento, dashboards de ROI e filtros de catálogo exigem transformações de dados limpas, previsíveis e livres de bugs silenciosos.",
    skills: ["Lógica Algorítmica", "Map/Filter/Reduce", "ES6+"],
    codeFile: "roiPipeline.js",
    codeLang: "JavaScript",
    codeSnippet: `const summarizeRevenueByCategory = (orders) =>
  orders
    .filter((o) => o.status === "paid")
    .reduce((acc, o) => {
      acc[o.category] = (acc[o.category] || 0) + o.amount;
      return acc;
    }, {});`,
    githubUrl: "https://github.com/Menephyl",
  },
  {
    id: "csharp-poo",
    chapter: "CAPÍTULO 07",
    title: "Fundamentos C# & Orientação a Objetos",
    category: "Tipagem Estrita & .NET",
    filterGroup: "C# & POO",
    danceMetaphor: "Postura Estrutural & Disciplina Técnica",
    description:
      "Formação prática em C# cobrindo modelagem de domínio, encapsulamento, herança, polimorfismo, interfaces e contratos estritos.",
    technicalChallenge:
      "Desacoplar regras de negócio através de interfaces e injeção de dependência para permitir evolução segura do código.",
    commercialBridge:
      "Sistemas corporativos e APIs .NET escaláveis dependem de tipagem forte e encapsulamento para evitar falhas críticas em produção e facilitar manutenção por times.",
    skills: ["C#", ".NET", "POO", "Tipagem Forte"],
    codeFile: "PaymentProcessor.cs",
    codeLang: "C#",
    codeSnippet: `public interface IPaymentGateway {
    Task<bool> ChargeAsync(decimal amount, string referenceId);
}

public sealed class PixCheckoutService(IPaymentGateway gateway) {
    public async Task<bool> ExecuteAsync(decimal total, string txId)
        => total > 0 && await gateway.ChargeAsync(total, txId);
}`,
    githubUrl: "https://github.com/Menephyl",
  },
];

const FILTER_OPTIONS: SkillFilter[] = [
  "Todos",
  "Algoritmos & Lógica",
  "DOM & UI",
  "APIs & Full-Stack",
  "C# & POO",
];

const pageVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    rotateY: direction > 0 ? 16 : -16,
    x: direction > 0 ? 32 : -32,
    scale: 0.98,
  }),
  center: {
    opacity: 1,
    rotateY: 0,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    rotateY: direction > 0 ? -16 : 16,
    x: direction > 0 ? -32 : 32,
    scale: 0.98,
  }),
};

export default function ExercisesPage() {
  const { isSoundEnabled, toggleSound, playHoverTick, playClickConfirm, playThemeSwitch, playModalOpen } =
    useSound();
  const { theme, toggleTheme } = useTheme();

  const [viewMode, setViewMode] = useState<"booklet" | "grid">("booklet");
  const [activeFilter, setActiveFilter] = useState<SkillFilter>("Todos");
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredChapters = useMemo(() => {
    if (activeFilter === "Todos") return CHAPTERS;
    return CHAPTERS.filter((c) => c.filterGroup === activeFilter);
  }, [activeFilter]);

  // Total de páginas no Modo Livreto = capítulos filtrados + 1 (Contracapa de Conversão)
  const totalPages = filteredChapters.length + 1;
  const isBackCover = pageIndex >= filteredChapters.length;
  const currentChapter = !isBackCover ? filteredChapters[pageIndex] : null;
  const progressPercent = totalPages > 1 ? Math.round(((pageIndex + 1) / totalPages) * 100) : 100;

  const handleSelectFilter = (filter: SkillFilter) => {
    playClickConfirm();
    setActiveFilter(filter);
    setDirection(-1);
    setPageIndex(0);
  };

  const handleSwitchView = (mode: "booklet" | "grid") => {
    playClickConfirm();
    setViewMode(mode);
  };

  const goToPage = useCallback(
    (nextIdx: number) => {
      if (nextIdx < 0 || nextIdx >= totalPages || nextIdx === pageIndex) return;
      playClickConfirm();
      setDirection(nextIdx > pageIndex ? 1 : -1);
      setPageIndex(nextIdx);
    },
    [pageIndex, totalPages, playClickConfirm]
  );

  const handleOpenInBooklet = (chapterId: string) => {
    const idx = filteredChapters.findIndex((c) => c.id === chapterId);
    playModalOpen();
    setViewMode("booklet");
    if (idx !== -1) {
      setDirection(1);
      setPageIndex(idx);
    }
  };

  const handleCopySnippet = (id: string, code: string) => {
    navigator.clipboard?.writeText(code);
    playClickConfirm();
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  // Navegação por teclado no Modo Livreto
  useEffect(() => {
    if (viewMode !== "booklet") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goToPage(pageIndex + 1);
      if (e.key === "ArrowLeft") goToPage(pageIndex - 1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [viewMode, pageIndex, goToPage]);

  const handleToggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    playThemeSwitch(nextTheme);
    toggleTheme?.();
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#030712] text-[#0F172A] dark:text-[#E2E8F0] selection:bg-[#00D2FF]/30 transition-colors duration-300 relative overflow-x-hidden">
      {/* Background Quântico */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-100/70 via-[#F8FAFC] to-[#F8FAFC] dark:from-[#0A1124] dark:via-[#030712] dark:to-[#030712] pointer-events-none" />
      <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[620px] h-[620px] bg-[#0284C7]/10 dark:bg-[#00D2FF]/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        {/* Top Bar: Voltar + Controles de Som e Tema */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <Link href="/">
            <Button
              variant="outline"
              size="sm"
              onMouseEnter={() => playHoverTick()}
              onClick={() => playClickConfirm()}
              className="gap-2 bg-white dark:bg-[#0A1124] border-2 border-[#0F172A] dark:border-[#00D2FF]/30 text-[#0F172A] dark:text-slate-200 hover:text-[#0284C7] dark:hover:text-[#00D2FF] hover:border-[#0284C7] dark:hover:border-[#00D2FF] font-semibold transition-all cursor-pointer rounded-xl"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar ao Portfólio Principal</span>
            </Button>
          </Link>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => toggleSound()}
              onMouseEnter={() => playHoverTick()}
              className="rounded-xl bg-white dark:bg-[#0A1124] border border-slate-300 dark:border-slate-700 text-[#B45309] dark:text-[#F59E0B] cursor-pointer"
              aria-label={isSoundEnabled ? "Silenciar áudio" : "Ativar áudio"}
              title={isSoundEnabled ? "Silenciar áudio" : "Ativar áudio"}
            >
              {isSoundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={handleToggleTheme}
              onMouseEnter={() => playHoverTick()}
              className="rounded-xl bg-white dark:bg-[#0A1124] border border-slate-300 dark:border-slate-700 text-[#0F172A] dark:text-[#E2E8F0] cursor-pointer"
              aria-label="Alternar tema"
              title="Alternar Tema Dark/Light"
            >
              {theme === "dark" ? <Sun className="w-4 h-4 text-[#F59E0B]" /> : <Moon className="w-4 h-4 text-[#0284C7]" />}
            </Button>
          </div>
        </div>

        {/* Cabeçalho Conceitual do Livreto */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-10 max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#0A1124] border border-[#0284C7]/40 dark:border-[#00D2FF]/30 text-[#0284C7] dark:text-[#00D2FF] text-xs font-mono font-semibold mb-4 shadow-sm dark:shadow-[0_0_15px_rgba(0,210,255,0.15)]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CADERNO QUÂNTICO DE ENGENHARIA • DO MOVIMENTO AO CÓDIGO</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 text-[#0F172A] dark:text-[#E2E8F0]">
            &ldquo;Para mim,{" "}
            <span className="bg-gradient-to-r from-[#0284C7] dark:from-[#00D2FF] to-[#D97706] dark:to-[#F59E0B] bg-clip-text text-transparent">
              nada é à toa
            </span>
            &rdquo;
          </h1>
          <p className="text-[#334155] dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Manual de campo técnico conectando a precisão rítmica da dança de salão aos fundamentos de lógica, arquitetura e engenharia que sustentam sistemas lucrativos em produção.
          </p>
        </motion.div>

        {/* Barra de Controle: Seletor de Modo + Filtros por Habilidade */}
        <div className="glass-bar border rounded-2xl p-4 sm:p-5 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Seletor Modo Livreto vs Modo Grade */}
            <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-[#030712] border border-slate-200 dark:border-slate-800 self-start">
              <button
                onClick={() => handleSwitchView("booklet")}
                onMouseEnter={() => playHoverTick()}
                className={`glass-btn inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  viewMode === "booklet"
                    ? "bg-[#0284C7] dark:bg-[#00D2FF] text-white dark:text-[#030712] shadow-sm"
                    : "text-[#334155] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-200"
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Modo Livreto (Folhear Páginas)</span>
              </button>
              <button
                onClick={() => handleSwitchView("grid")}
                onMouseEnter={() => playHoverTick()}
                className={`glass-btn inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-[#0284C7] dark:bg-[#00D2FF] text-white dark:text-[#030712] shadow-sm"
                    : "text-[#334155] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-200"
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                <span>Modo Grade (Visão Geral)</span>
              </button>
            </div>

            {/* Filtros por Habilidade */}
            <div className="flex flex-wrap items-center gap-2">
              {FILTER_OPTIONS.map((filter) => {
                const count =
                  filter === "Todos"
                    ? CHAPTERS.length
                    : CHAPTERS.filter((c) => c.filterGroup === filter).length;
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    onClick={() => handleSelectFilter(filter)}
                    onMouseEnter={() => playHoverTick()}
                    className={`glass-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      active
                        ? "bg-amber-50 dark:bg-[#F59E0B]/15 border-[#B45309] dark:border-[#F59E0B] text-[#B45309] dark:text-[#F59E0B]"
                        : "bg-slate-50 dark:bg-[#030712]/70 border-slate-200 dark:border-slate-800 text-[#334155] dark:text-slate-300 hover:border-[#0284C7] dark:hover:border-[#00D2FF]/50"
                    }`}
                  >
                    <span>{filter}</span>
                    <span
                      className={`px-1.5 py-0.2 rounded-md text-[10px] font-mono ${
                        active
                          ? "bg-[#B45309]/15 dark:bg-[#F59E0B]/25 text-[#B45309] dark:text-[#F59E0B]"
                          : "bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-400"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* MODO LIVRETO (Paginação 3D com Perspective) */}
        {viewMode === "booklet" ? (
          <div className="space-y-6">
            {/* Barra de Progresso de Leitura & Índice Rápido */}
            <div className="bg-white dark:bg-[#0A1124]/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5 text-xs font-mono">
                <span className="font-bold text-[#0284C7] dark:text-[#00D2FF]">
                  {isBackCover
                    ? "CONTRACAPA • CONVERSÃO & PRODUÇÃO"
                    : `${currentChapter?.chapter} DE 0${filteredChapters.length} — ${currentChapter?.danceMetaphor.toUpperCase()}`}
                </span>
                <span className="text-[#334155] dark:text-slate-400">
                  Leitura: <strong className="text-[#B45309] dark:text-[#F59E0B]">{progressPercent}%</strong>
                </span>
              </div>

              <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mb-3">
                <div
                  className="h-full bg-gradient-to-r from-[#0284C7] via-[#00D2FF] to-[#F59E0B] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* Índice Clicável */}
              <div className="flex flex-wrap items-center gap-1.5">
                {filteredChapters.map((chap, idx) => (
                  <button
                    key={chap.id}
                    onClick={() => goToPage(idx)}
                    onMouseEnter={() => playHoverTick()}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition-all cursor-pointer ${
                      pageIndex === idx
                        ? "bg-[#0284C7] dark:bg-[#00D2FF] text-white dark:text-[#030712]"
                        : "bg-slate-100 dark:bg-slate-900 text-[#334155] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-200"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </button>
                ))}
                <button
                  onClick={() => goToPage(filteredChapters.length)}
                  onMouseEnter={() => playHoverTick()}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition-all cursor-pointer ${
                    isBackCover
                      ? "bg-[#F59E0B] text-[#030712]"
                      : "bg-amber-50 dark:bg-[#F59E0B]/10 text-[#B45309] dark:text-[#F59E0B] border border-[#F59E0B]/30"
                  }`}
                >
                  FIM / CTA
                </button>
              </div>
            </div>

            {/* Palco 3D do Livreto */}
            <div style={{ perspective: 1800 }} className="relative">
              <AnimatePresence mode="wait" custom={direction}>
                {!isBackCover && currentChapter ? (
                  <motion.div
                    key={currentChapter.id}
                    custom={direction}
                    variants={pageVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="relative bg-white dark:bg-[#0A1124] border border-slate-200 dark:border-[#00D2FF]/30 rounded-3xl shadow-xl dark:shadow-[0_0_50px_rgba(0,210,255,0.12)] overflow-hidden"
                  >
                    {/* Lombada central decorativa em telas grandes */}
                    <div className="hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-slate-300 dark:via-[#00D2FF]/30 to-transparent z-10" />

                    <div className="grid lg:grid-cols-2">
                      {/* LADO ESQUERDO: Contexto, Desafio & Ponte Comercial */}
                      <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800/80">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                            <span className="px-3 py-1 rounded-full bg-sky-50 dark:bg-[#00D2FF]/10 border border-[#0284C7]/30 dark:border-[#00D2FF]/30 text-[#0284C7] dark:text-[#00D2FF] text-xs font-mono font-bold">
                              {currentChapter.chapter} • {currentChapter.category}
                            </span>
                            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                              {currentChapter.danceMetaphor}
                            </span>
                          </div>

                          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-[#E2E8F0] mb-3">
                            {currentChapter.title}
                          </h2>

                          <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed mb-6">
                            {currentChapter.description}
                          </p>

                          {/* Desafio Técnico */}
                          <div className="mb-4 p-4 rounded-2xl bg-slate-50 dark:bg-[#030712]/70 border border-slate-200 dark:border-slate-800">
                            <span className="text-[11px] font-mono font-bold text-[#0284C7] dark:text-[#00D2FF] uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                              <Layers className="w-3.5 h-3.5" />
                              Desafio Técnico Enfrentado
                            </span>
                            <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                              {currentChapter.technicalChallenge}
                            </p>
                          </div>

                          {/* Ponte Comercial (Por que isso importa em produção?) */}
                          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-[#F59E0B]/10 border border-amber-300 dark:border-[#F59E0B]/40">
                            <span className="text-[11px] font-mono font-bold text-[#B45309] dark:text-[#F59E0B] uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                              <TrendingUp className="w-3.5 h-3.5" />
                              Ponte Comercial — Por que isso importa em produção?
                            </span>
                            <p className="text-xs sm:text-sm font-medium text-[#0F172A] dark:text-slate-100 leading-relaxed">
                              {currentChapter.commercialBridge}
                            </p>
                          </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                          <span>FOLHA ESQUERDA • ARQUITETURA</span>
                          <span>PÁG. {String(pageIndex + 1).padStart(2, "0")}A</span>
                        </div>
                      </div>

                      {/* LADO DIREITO: Anatomia do Código, Stacks & Ações */}
                      <div className="p-6 sm:p-8 lg:p-10 bg-slate-50/70 dark:bg-[#030712]/40 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-mono font-bold text-[#0F172A] dark:text-slate-200 flex items-center gap-1.5">
                              <Terminal className="w-4 h-4 text-[#0284C7] dark:text-[#00D2FF]" />
                              Anatomia do Código Aplicado
                            </span>
                            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-[#334155] dark:text-slate-300">
                              {currentChapter.codeLang}
                            </span>
                          </div>

                          {/* Terminal / Editor Window */}
                          <div className="rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-800 bg-[#030712] shadow-lg mb-6">
                            <div className="flex items-center justify-between px-4 py-2.5 bg-[#0A1124] border-b border-slate-800">
                              <div className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                                <span className="ml-2 text-[11px] font-mono text-slate-400">
                                  {currentChapter.codeFile}
                                </span>
                              </div>
                              <button
                                onClick={() => handleCopySnippet(currentChapter.id, currentChapter.codeSnippet)}
                                onMouseEnter={() => playHoverTick()}
                                className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-300 hover:text-[#00D2FF] transition-colors cursor-pointer"
                              >
                                {copiedId === currentChapter.id ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                                    <span className="text-emerald-400">Copiado</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>Copiar</span>
                                  </>
                                )}
                              </button>
                            </div>
                            <pre className="p-4 text-[11px] sm:text-xs font-mono text-[#E2E8F0] overflow-x-auto leading-relaxed">
                              <code>{currentChapter.codeSnippet}</code>
                            </pre>
                          </div>

                          {/* Chips de Stacks Dominadas */}
                          <div className="mb-6">
                            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-2">
                              Stacks & Fundamentos Dominados:
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {currentChapter.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-white dark:bg-[#0A1124] border border-slate-300 dark:border-[#00D2FF]/30 text-[#0F172A] dark:text-[#00D2FF]"
                                >
                                  <CheckCircle2 className="w-3 h-3 text-[#0284C7] dark:text-[#00D2FF]" />
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Botões de Ação */}
                        <div>
                          <div className="flex flex-col sm:flex-row gap-3 mb-5">
                            <a
                              href={currentChapter.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onMouseEnter={() => playHoverTick()}
                              onClick={() => playClickConfirm()}
                              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white dark:bg-[#0A1124] border-2 border-[#0F172A] dark:border-slate-700 text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-slate-200 hover:border-[#0284C7] dark:hover:border-[#00D2FF] hover:text-[#0284C7] dark:hover:text-[#00D2FF] transition-all"
                            >
                              <Github className="w-4 h-4" />
                              <span>Ver Repositório (GitHub)</span>
                            </a>
                            {currentChapter.demoUrl && (
                              <a
                                href={currentChapter.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onMouseEnter={() => playHoverTick()}
                                onClick={() => playClickConfirm()}
                                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-[#030712] text-xs sm:text-sm font-bold shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:brightness-110 transition-all"
                              >
                                <ExternalLink className="w-4 h-4" />
                                <span>Testar Ao Vivo (Demo)</span>
                              </a>
                            )}
                          </div>

                          <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                            <span>FOLHA DIREITA • IMPLEMENTAÇÃO</span>
                            <span>PÁG. {String(pageIndex + 1).padStart(2, "0")}B</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  /* CONTRACAPA DE CONVERSÃO */
                  <motion.div
                    key="back-cover"
                    custom={direction}
                    variants={pageVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="bg-white dark:bg-[#0A1124] border-2 border-[#F59E0B]/50 rounded-3xl p-8 sm:p-12 shadow-xl dark:shadow-[0_0_50px_rgba(245,158,11,0.15)] text-center"
                  >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 dark:bg-[#F59E0B]/15 border border-[#B45309]/30 dark:border-[#F59E0B]/40 text-[#B45309] dark:text-[#F59E0B] text-xs font-mono font-bold mb-6">
                      <Rocket className="w-4 h-4" />
                      <span>CONTRACAPA • DOS FUNDAMENTOS À PRODUÇÃO</span>
                    </div>

                    <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-[#E2E8F0] mb-4 max-w-2xl mx-auto">
                      Fundamentos Sólidos Geram{" "}
                      <span className="text-[#B45309] dark:text-[#F59E0B]">Sistemas Lucrativos</span>
                    </h2>

                    <p className="text-[#334155] dark:text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-8">
                      Cada exercício deste caderno consolidou a base de lógica, tipagem, performance e arquitetura que hoje aplica-se diretamente em plataformas SaaS, automações com IA e operações comerciais 24/7.
                    </p>

                    {/* Linha de Evolução */}
                    <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-10 text-left">
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#030712]/80 border border-slate-200 dark:border-slate-800">
                        <Code2 className="w-5 h-5 text-[#0284C7] dark:text-[#00D2FF] mb-2" />
                        <h3 className="font-bold text-sm text-[#0F172A] dark:text-[#E2E8F0] mb-1">
                          1. Fundamentos & Ritmo
                        </h3>
                        <p className="text-xs text-[#334155] dark:text-slate-400">
                          Lógica algorítmica, DOM puro e tipagem estrita C# sem atalhos frágeis.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#030712]/80 border border-slate-200 dark:border-slate-800">
                        <ShieldCheck className="w-5 h-5 text-[#0284C7] dark:text-[#00D2FF] mb-2" />
                        <h3 className="font-bold text-sm text-[#0F172A] dark:text-[#E2E8F0] mb-1">
                          2. Arquitetura Escalável
                        </h3>
                        <p className="text-xs text-[#334155] dark:text-slate-400">
                          APIs REST, tRPC, Drizzle ORM, bancos relacionais e alta disponibilidade.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-amber-50 dark:bg-[#F59E0B]/10 border border-amber-300 dark:border-[#F59E0B]/40">
                        <TrendingUp className="w-5 h-5 text-[#B45309] dark:text-[#F59E0B] mb-2" />
                        <h3 className="font-bold text-sm text-[#0F172A] dark:text-[#E2E8F0] mb-1">
                          3. +30 Sistemas em Produção
                        </h3>
                        <p className="text-xs text-[#334155] dark:text-slate-300">
                          Soluções comerciais com agentes de IA, n8n e foco comprovado em ROI.
                        </p>
                      </div>
                    </div>

                    {/* CTAs de Conversão */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                      <a
                        href="https://wa.me/5535984688884?text=Ol%C3%A1%20Yan!%20Vi%20seu%20Caderno%20de%20Engenharia%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto."
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => playHoverTick()}
                        onClick={() => playModalOpen()}
                        className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-[#030712] font-extrabold text-sm sm:text-base shadow-[0_0_25px_rgba(245,158,11,0.4)] hover:scale-105 active:scale-95 transition-all"
                      >
                        <MessageCircle className="w-5 h-5" />
                        <span>Agendar Projeto ou Falar no WhatsApp</span>
                      </a>

                      <Link href="/">
                        <Button
                          variant="outline"
                          onMouseEnter={() => playHoverTick()}
                          onClick={() => playClickConfirm()}
                          className="px-6 py-6 rounded-2xl bg-white dark:bg-[#030712] border-2 border-[#0F172A] dark:border-[#00D2FF]/40 text-[#0F172A] dark:text-[#E2E8F0] font-semibold cursor-pointer"
                        >
                          Explorar Projetos em Produção
                        </Button>
                      </Link>
                    </div>

                    <div className="pt-5 border-t border-slate-200 dark:border-slate-800 inline-flex items-center gap-2 text-xs font-mono text-[#334155] dark:text-slate-400">
                      <span className="text-[#0284C7] dark:text-[#00D2FF] font-bold">
                        ★ Parceiro Oficial DevClub
                      </span>
                      <span>•</span>
                      <span className="text-[#B45309] dark:text-[#F59E0B] font-bold">Prime Team</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Controles de Navegação do Livreto */}
            <div className="flex items-center justify-between gap-4 pt-2">
              <Button
                variant="outline"
                onClick={() => goToPage(pageIndex - 1)}
                onMouseEnter={() => playHoverTick()}
                disabled={pageIndex === 0}
                className="gap-2 px-5 py-5 rounded-xl bg-white dark:bg-[#0A1124] border-2 border-[#0F172A] dark:border-slate-700 text-[#0F172A] dark:text-slate-200 font-semibold disabled:opacity-40 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Página Anterior</span>
              </Button>

              <span className="hidden sm:inline text-xs font-mono text-[#334155] dark:text-slate-400">
                Use as setas ← → do teclado para folhear
              </span>

              <Button
                onClick={() => goToPage(pageIndex + 1)}
                onMouseEnter={() => playHoverTick()}
                disabled={pageIndex >= totalPages - 1}
                className="gap-2 px-5 py-5 rounded-xl bg-gradient-to-r from-[#0284C7] to-[#0369A1] dark:from-[#00D2FF] dark:to-[#0284C7] text-white dark:text-[#030712] font-bold disabled:opacity-40 cursor-pointer shadow-md"
              >
                <span>Próxima Página</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ) : (
          /* MODO GRADE (Visão Geral) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredChapters.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06, duration: 0.35 }}
                onMouseEnter={() => playHoverTick()}
                className="bg-white dark:bg-[#0A1124]/90 border border-slate-200 dark:border-slate-800 hover:border-[#0284C7] dark:hover:border-[#00D2FF]/50 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-xl dark:hover:shadow-[0_0_25px_rgba(0,210,255,0.1)] group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono font-bold text-[#0284C7] dark:text-[#00D2FF] px-2.5 py-0.5 rounded-full bg-sky-50 dark:bg-[#00D2FF]/10 border border-[#0284C7]/25 dark:border-[#00D2FF]/20">
                      {item.chapter}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0F172A] dark:text-[#E2E8F0] mb-2 group-hover:text-[#0284C7] dark:group-hover:text-[#00D2FF] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 mb-4 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Ponte Comercial Resumida */}
                  <div className="mb-4 p-3 rounded-xl bg-amber-50 dark:bg-[#F59E0B]/10 border border-amber-200 dark:border-[#F59E0B]/30">
                    <span className="text-[10px] font-mono font-bold text-[#B45309] dark:text-[#F59E0B] uppercase block mb-0.5">
                      Impacto em Produção:
                    </span>
                    <p className="text-xs text-[#0F172A] dark:text-slate-200 line-clamp-2">
                      {item.commercialBridge}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[#334155] dark:text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 space-y-2.5">
                  <button
                    onClick={() => handleOpenInBooklet(item.id)}
                    onMouseEnter={() => playHoverTick()}
                    className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-sky-50 dark:bg-[#00D2FF]/10 border border-[#0284C7]/30 dark:border-[#00D2FF]/30 text-xs font-bold text-[#0284C7] dark:text-[#00D2FF] hover:bg-[#0284C7] hover:text-white dark:hover:bg-[#00D2FF] dark:hover:text-[#030712] transition-all cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Abrir Capítulo no Livreto</span>
                  </button>

                  <div className="flex items-center gap-2.5">
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playClickConfirm()}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700/80 text-xs font-semibold text-[#0F172A] dark:text-slate-200 hover:text-[#0284C7] dark:hover:text-[#00D2FF] hover:border-[#0284C7] dark:hover:border-[#00D2FF] transition-all"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Código</span>
                    </a>
                    {item.demoUrl && (
                      <a
                        href={item.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playClickConfirm()}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-xs font-bold text-[#030712] hover:brightness-110 transition-all"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
