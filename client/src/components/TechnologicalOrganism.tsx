import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Server, Database, Bot, TrendingUp, Sparkles, Cpu, CheckCircle2 } from "lucide-react";
import { useSound } from "@/contexts/SoundContext";

interface OrganismNode {
  id: string;
  label: string;
  shortTag: string;
  icon: typeof Code2;
  color: string;
  glow: string;
  x: number; // percentage in coordinate space (0 to 100)
  y: number;
  stacks: string[];
  businessImpact: string;
  commercialMetric: string;
}

const NODES: OrganismNode[] = [
  {
    id: "frontend",
    label: "Frontend & Experiência",
    shortTag: "UX & CONVERSÃO",
    icon: Code2,
    color: "#00D2FF",
    glow: "rgba(0, 210, 255, 0.4)",
    x: 20,
    y: 28,
    stacks: [
      "Next.js",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Three.js",
      "WebRTC",
      "Recharts",
      "Shadcn/UI",
      "Leaflet Maps",
    ],
    businessImpact: "Interfaces de alta conversão carregando em menos de 0.8s, eliminando abandono e retendo até 40% mais visitantes.",
    commercialMetric: "+40% Retenção de Usuários",
  },
  {
    id: "backend",
    label: "Backend & C# (.NET)",
    shortTag: "ALTA CONCORRÊNCIA",
    icon: Server,
    color: "#38BDF8",
    glow: "rgba(56, 189, 248, 0.4)",
    x: 80,
    y: 28,
    stacks: [
      "Node.js",
      "C# (.NET)",
      "ASP.NET Core",
      "Fastify",
      "Express",
      "tRPC",
      "WebSockets",
      "PIX API & Stripe",
      "JWT & Bcrypt",
      "Swagger",
    ],
    businessImpact: "Arquitetura assíncrona focada em alta volumetria, eliminando perda de vendas em checkouts e picos de tráfego.",
    commercialMetric: "<150ms Tempo de Resposta",
  },
  {
    id: "data",
    label: "Dados & Nuvem",
    shortTag: "ESCALABILIDADE & SEGURANÇA",
    icon: Database,
    color: "#818CF8",
    glow: "rgba(129, 140, 248, 0.4)",
    x: 15,
    y: 75,
    stacks: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Firebase",
      "Azure Blob Storage",
      "Azure DevOps CI/CD",
      "Worker Queues",
      "Drizzle ORM",
      "Entity Framework",
      "Docker & Kubernetes",
      "AWS S3",
      "Vercel",
    ],
    businessImpact: "Integridade financeira estrita em pagamentos, migrações seguras e economia de até 65% em servidores.",
    commercialMetric: "99.99% Disponibilidade",
  },
  {
    id: "ai",
    label: "IA & Automações n8n",
    shortTag: "OPERAÇÃO 24/7",
    icon: Bot,
    color: "#F59E0B",
    glow: "rgba(245, 158, 11, 0.4)",
    x: 85,
    y: 75,
    stacks: [
      "OpenAI & Gemini LLMs",
      "RAG & Vetores",
      "Prompt Engineering",
      "n8n Workflows",
      "WhatsApp API",
      "Webhooks",
      "Web Audio API",
    ],
    businessImpact: "Agentes autônomos treinados para vender, qualificar e responder dúvidas em tempo real dia e noite.",
    commercialMetric: "+30h Economizadas / Semana",
  },
  {
    id: "roi",
    label: "Estratégia & Lucro B2B",
    shortTag: "VALOR FINANCEIRO",
    icon: TrendingUp,
    color: "#10B981",
    glow: "rgba(16, 185, 129, 0.4)",
    x: 50,
    y: 92,
    stacks: [
      "Diagnóstico Comercial",
      "Redução de Custos",
      "Funil de Vendas",
      "Conversão & Escala",
      "Precificação",
    ],
    businessImpact: "Conexão direta entre rigor de engenharia de software e geração de lucro líquido real para os negócios dos clientes.",
    commercialMetric: "Retorno Financeiro Direto",
  },
];

export default function TechnologicalOrganism() {
  const [activeNodeId, setActiveNodeId] = useState<string>("roi");
  const { playHoverTick, playClickConfirm } = useSound();

  const activeNode = NODES.find((n) => n.id === activeNodeId) || NODES[4];

  const handleNodeSelect = (nodeId: string) => {
    setActiveNodeId(nodeId);
    playHoverTick();
  };

  return (
    <div className="my-16 sm:my-20 p-6 sm:p-10 rounded-3xl bg-[#F1F5F9] dark:bg-[#0A1124]/70 border border-[#CBD5E1] dark:border-[#00D2FF]/20 backdrop-blur-xl relative overflow-hidden shadow-lg shadow-slate-200/50 dark:shadow-[0_0_50px_rgba(0,210,255,0.08)] transition-colors duration-300">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00D2FF]/5 blur-[140px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#030712] border border-[#0284C7]/30 dark:border-[#00D2FF]/30 text-[#0284C7] dark:text-[#00D2FF] text-xs font-mono font-semibold mb-3 shadow-sm">
          <Cpu className="w-3.5 h-3.5" />
          <span>ORGANISMO TECNOLÓGICO INTERATIVO</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-[#E2E8F0]">
          O Núcleo <span className="bg-gradient-to-r from-[#0284C7] dark:from-[#00D2FF] to-[#D97706] dark:to-[#F59E0B] bg-clip-text text-transparent">Full-Stack & IA</span>
        </h3>
        <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-400 max-w-xl mx-auto mt-2">
          Interaja com os pilares da constelação para visualizar a sinergia entre engenharia e impacto comercial.
        </p>
      </div>

      {/* Visual Constellation Map (SVG Lines + Floating Nodes) */}
      <div className="relative w-full max-w-2xl h-[320px] sm:h-[380px] mx-auto mb-8 select-none">
        {/* SVG Synapse Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          {NODES.map((node) => {
            const isTarget = activeNodeId === node.id;
            return (
              <line
                key={node.id}
                x1="50%"
                y1="48%"
                x2={`${node.x}%`}
                y2={`${node.y}%`}
                stroke={isTarget ? node.color : "currentColor"}
                strokeWidth={isTarget ? 2.5 : 1.2}
                strokeDasharray={isTarget ? "4 2" : "none"}
                className={isTarget ? "animate-pulse" : "text-slate-300 dark:text-cyan-500/20"}
                style={{
                  filter: isTarget ? `drop-shadow(0 0 8px ${node.glow})` : "none",
                  transition: "all 0.3s ease",
                }}
              />
            );
          })}
        </svg>

        {/* Central Core Pulse */}
        <div
          className="absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 sm:w-24 sm:h-24 rounded-full flex flex-col items-center justify-center text-center p-2 z-10 bg-white dark:bg-[#030712] border-2 border-[#0284C7] dark:border-[#00D2FF] shadow-lg shadow-sky-500/20 dark:shadow-[0_0_30px_rgba(0,210,255,0.4)] cursor-pointer hover:scale-105 transition-all"
          onClick={() => {
            playClickConfirm();
            handleNodeSelect("roi");
          }}
        >
          <div className="absolute inset-0 rounded-full border border-[#D97706]/40 dark:border-[#F59E0B]/40 animate-ping" />
          <img
            src="/assets/reactatom.gif"
            alt="Core"
            className="w-8 h-8 object-cover rounded-full animate-spin"
            style={{ animationDuration: "10s" }}
            onError={(e) => {
              e.currentTarget.src = "/assets/ractatom.gif";
            }}
          />
          <span className="text-[9px] font-mono font-bold text-[#0F172A] dark:text-[#E2E8F0] tracking-tighter mt-1">
            CORE YAN
          </span>
        </div>

        {/* 5 Satellite Nodes */}
        {NODES.map((node) => {
          const isActive = activeNodeId === node.id;
          const Icon = node.icon;

          return (
            <motion.button
              key={node.id}
              onClick={() => {
                playClickConfirm();
                handleNodeSelect(node.id);
              }}
              onMouseEnter={() => handleNodeSelect(node.id)}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.95 }}
              className={`absolute z-20 flex flex-col items-center gap-1.5 p-2 sm:p-2.5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-white dark:bg-[#0A1124] border-2 shadow-xl scale-110"
                  : "bg-white/95 dark:bg-[#030712]/90 border-[#CBD5E1] dark:border-slate-700/80 hover:border-[#0284C7] dark:hover:border-[#00D2FF]/50 shadow-md dark:shadow-none"
              }`}
              style={{
                borderColor: isActive ? node.color : undefined,
                boxShadow: isActive ? `0 0 25px ${node.glow}` : undefined,
                left: `${node.x}%`,
                top: `${node.y}%`,
                transform: "translate(-50%, -50%)",
              }}
              title={node.label}
            >
              <div
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition-colors"
                style={{
                  backgroundColor: isActive ? `${node.color}20` : undefined,
                  color: node.color,
                }}
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <span className="text-[10px] sm:text-xs font-bold text-[#0F172A] dark:text-[#E2E8F0] whitespace-nowrap">
                {node.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Real-time Dynamic Impact Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeNode.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.25 }}
          className="max-w-2xl mx-auto p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#030712]/90 border border-[#CBD5E1] dark:border-slate-800 shadow-xl relative z-10 transition-colors"
          style={{ borderColor: `${activeNode.color}50` }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full animate-pulse"
                style={{ backgroundColor: activeNode.color }}
              />
              <span className="text-xs font-mono font-bold tracking-wider" style={{ color: activeNode.color }}>
                {activeNode.shortTag}
              </span>
            </div>
            <div
              className="text-xs font-bold px-3 py-1 rounded-full border"
              style={{
                backgroundColor: `${activeNode.color}15`,
                borderColor: `${activeNode.color}40`,
                color: activeNode.color,
              }}
            >
              {activeNode.commercialMetric}
            </div>
          </div>

          <h4 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#E2E8F0] mb-2">
            {activeNode.label}
          </h4>

          <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed mb-4">
            {activeNode.businessImpact}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200 dark:border-slate-800">
            {activeNode.stacks.map((stack) => (
              <span
                key={stack}
                className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[#0F172A] dark:text-slate-300"
              >
                {stack}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
