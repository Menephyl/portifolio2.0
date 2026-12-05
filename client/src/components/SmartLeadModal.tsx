import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  MessageCircle,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Zap,
  HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSound } from "@/contexts/SoundContext";

const QUIZ_STEPS = [
  {
    id: "need",
    question: "1. O que você precisa resolver hoje?",
    options: [
      "Site ou Página de Vendas que atraia clientes",
      "Sistema Web ou Aplicativo sob medida",
      "Robô de Atendimento / Automação no WhatsApp 24h",
      "Template pronto adaptado para o meu negócio",
    ],
  },
  {
    id: "urgency",
    question: "2. Para quando você precisa disso funcionando?",
    options: [
      "O quanto antes (Urgente — esta semana)",
      "Nas próximas 2 a 4 semanas",
      "Estou planejando com calma, sem pressa",
    ],
  },
  {
    id: "budget",
    question: "3. Qual faixa de investimento faz sentido agora?",
    options: [
      "Até R$ 500 (Templates prontos ou ajustes rápidos)",
      "Entre R$ 1.500 e R$ 4.000 (Site ou automação completa)",
      "Acima de R$ 4.000 (Sistema completo / SaaS)",
      "Ainda não sei — quero uma sugestão de valores",
    ],
  },
];

export function openSmartLeadModal() {
  window.dispatchEvent(new CustomEvent("open-smart-lead"));
}

export default function SmartLeadModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<"choice" | "quiz" | "summary">("choice");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const { playModalOpen, playClickConfirm, playHoverTick } = useSound();

  useEffect(() => {
    const handler = () => {
      playModalOpen();
      setMode("choice");
      setStep(0);
      setAnswers({});
      setIsOpen(true);
    };
    window.addEventListener("open-smart-lead", handler);
    return () => window.removeEventListener("open-smart-lead", handler);
  }, [playModalOpen]);

  const handleClose = () => {
    playClickConfirm();
    setIsOpen(false);
  };

  const handleDirectWhatsApp = () => {
    playClickConfirm();
    const url =
      "https://wa.me/5535984688884?text=" +
      encodeURIComponent(
        "Olá Yan! Já sei o que preciso para o meu projeto e quero conversar direto com você."
      );
    window.open(url, "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  const handleStartQuiz = () => {
    playClickConfirm();
    setMode("quiz");
    setStep(0);
  };

  const handleSelectOption = (option: string) => {
    playClickConfirm();
    const currentKey = QUIZ_STEPS[step].id;
    const updated = { ...answers, [currentKey]: option };
    setAnswers(updated);

    if (step < QUIZ_STEPS.length - 1) {
      setStep((s) => s + 1);
    } else {
      setMode("summary");
    }
  };

  const buildQuizWhatsAppUrl = () => {
    const msg = `Olá Yan! Respondi às 3 perguntas no seu site:\n\n• *Preciso de:* ${
      answers.need || "-"
    }\n• *Prazo:* ${answers.urgency || "-"}\n• *Investimento:* ${
      answers.budget || "-"
    }\n\nPodemos conversar sobre os próximos passos?`;
    return `https://wa.me/5535984688884?text=${encodeURIComponent(msg)}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-bar relative w-full max-w-lg rounded-3xl border p-6 sm:p-8 text-[#0F172A] dark:text-[#E2E8F0] shadow-2xl"
          >
            <button
              onClick={handleClose}
              onMouseEnter={() => playHoverTick()}
              aria-label="Fechar"
              className="glass-btn absolute top-4 right-4 w-9 h-9 rounded-full bg-white/70 dark:bg-[#0A1124]/80 border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00D2FF] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {mode === "choice" && (
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-[#00D2FF]/10 border border-[#0284C7]/30 dark:border-[#00D2FF]/30 text-[#0284C7] dark:text-[#00D2FF] text-xs font-mono font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>ATENDIMENTO RÁPIDO</span>
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold mb-2">
                    Como você prefere começar?
                  </h3>
                  <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                    Sem burocracia: se você já tem clareza do que precisa, vá direto ao WhatsApp. Se preferir, responda 3 perguntas rápidas para eu já preparar a melhor solução.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <button
                    onClick={handleDirectWhatsApp}
                    onMouseEnter={() => playHoverTick()}
                    className="glass-btn w-full flex items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-[#030712] font-bold text-left shadow-[0_0_24px_rgba(245,158,11,0.35)] hover:brightness-105 cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <MessageCircle className="w-5 h-5 shrink-0" />
                      <div>
                        <div className="text-sm sm:text-base font-extrabold">
                          Já sei o que eu quero
                        </div>
                        <div className="text-xs opacity-85 font-medium">
                          Ir direto para o WhatsApp com o Yan
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform shrink-0" />
                  </button>

                  <button
                    onClick={handleStartQuiz}
                    onMouseEnter={() => playHoverTick()}
                    className="glass-btn w-full flex items-center justify-between gap-3 p-4 rounded-2xl bg-white/80 dark:bg-[#0A1124]/85 border-2 border-[#0284C7]/40 dark:border-[#00D2FF]/40 text-[#0F172A] dark:text-[#E2E8F0] hover:border-[#0284C7] dark:hover:border-[#00D2FF] text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-[#0284C7] dark:text-[#00D2FF] shrink-0" />
                      <div>
                        <div className="text-sm sm:text-base font-bold">
                          Quero ajuda para escolher
                        </div>
                        <div className="text-xs text-[#334155] dark:text-slate-400">
                          Responder 3 perguntas rápidas (leva 20 segundos)
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[#0284C7] dark:text-[#00D2FF] group-hover:translate-x-1 transition-transform shrink-0" />
                  </button>
                </div>
              </div>
            )}

            {mode === "quiz" && (
              <div className="space-y-5">
                <div className="flex items-center justify-between pr-8">
                  <span className="text-xs font-mono font-bold text-[#0284C7] dark:text-[#00D2FF]">
                    PASSO {step + 1} DE {QUIZ_STEPS.length}
                  </span>
                  <button
                    onClick={() => (step === 0 ? setMode("choice") : setStep(step - 1))}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#334155] dark:text-slate-400 hover:text-[#0284C7] cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Voltar
                  </button>
                </div>

                <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#0284C7] via-[#00D2FF] to-[#F59E0B] transition-all duration-300"
                    style={{ width: `${((step + 1) / QUIZ_STEPS.length) * 100}%` }}
                  />
                </div>

                <h3 className="text-xl font-extrabold">{QUIZ_STEPS[step].question}</h3>

                <div className="space-y-2.5">
                  {QUIZ_STEPS[step].options.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleSelectOption(option)}
                      onMouseEnter={() => playHoverTick()}
                      className="glass-btn w-full p-3.5 rounded-xl bg-white/80 dark:bg-[#030712]/70 border border-slate-300 dark:border-slate-700 hover:border-[#0284C7] dark:hover:border-[#00D2FF] text-left text-sm font-medium flex items-center justify-between gap-2 cursor-pointer group"
                    >
                      <span>{option}</span>
                      <ArrowRight className="w-4 h-4 text-[#0284C7] dark:text-[#00D2FF] opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {mode === "summary" && (
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-mono font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>RESUMO PRONTO!</span>
                </div>

                <h3 className="text-2xl font-extrabold">
                  Perfeito! Já entendi o seu momento.
                </h3>

                <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-[#030712]/70 border border-slate-200 dark:border-slate-800 space-y-2 text-xs sm:text-sm">
                  <p>
                    <strong>Objetivo:</strong> {answers.need}
                  </p>
                  <p>
                    <strong>Prazo:</strong> {answers.urgency}
                  </p>
                  <p>
                    <strong>Investimento:</strong> {answers.budget}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildQuizWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      playClickConfirm();
                      setIsOpen(false);
                    }}
                    className="glass-btn flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-[#030712] font-extrabold text-sm shadow-lg"
                  >
                    <Zap className="w-4 h-4" />
                    <span>Enviar Resumo no WhatsApp</span>
                  </a>
                  <Button
                    variant="outline"
                    onClick={() => {
                      playClickConfirm();
                      setMode("quiz");
                      setStep(0);
                    }}
                    className="rounded-xl py-6"
                  >
                    Refazer
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
