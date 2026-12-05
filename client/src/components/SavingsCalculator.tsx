import { useState } from "react";
import { Calculator, Clock, Wallet, Sparkles, ArrowRight } from "lucide-react";
import { useSound } from "@/contexts/SoundContext";
import { openSmartLeadModal } from "./SmartLeadModal";

export default function SavingsCalculator() {
  const [hoursPerWeek, setHoursPerWeek] = useState(12);
  const [hourlyCost, setHourlyCost] = useState(45);
  const { playHoverTick, playClickConfirm } = useSound();

  // Cálculo simples: 4.3 semanas/mês * 75% do tempo recuperável com automação/sistema
  const recoveredHoursMonth = Math.round(hoursPerWeek * 4.3 * 0.75);
  const monthlySavings = Math.round(recoveredHoursMonth * hourlyCost);
  const yearlySavings = monthlySavings * 12;

  const formatBRL = (val: number) =>
    val.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0,
    });

  return (
    <div className="mt-16 sm:mt-20 rounded-3xl bg-white dark:bg-[#0A1124]/90 border border-slate-200 dark:border-[#00D2FF]/25 p-6 sm:p-10 shadow-xl dark:shadow-[0_0_40px_rgba(0,210,255,0.08)]">
      <div className="grid lg:grid-cols-12 gap-8 items-center">
        {/* Esquerda: Controles em Linguagem Simples */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 dark:bg-[#F59E0B]/15 border border-[#B45309]/30 dark:border-[#F59E0B]/30 text-[#B45309] dark:text-[#F59E0B] text-xs font-mono font-bold">
            <Calculator className="w-3.5 h-3.5" />
            <span>SIMULADOR PRÁTICO DE ECONOMIA</span>
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-[#E2E8F0] mb-2">
              Quanto tempo e dinheiro você deixa na mesa hoje?
            </h3>
            <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed">
              Sem palavras difíceis: arraste os controles abaixo e veja quanto sua empresa economiza todo mês trocando planilhas e respostas manuais por um sistema sob medida ou automação no WhatsApp.
            </p>
          </div>

          {/* Slider 1: Horas manuais */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label className="font-semibold text-[#0F172A] dark:text-slate-200">
                Horas perdidas por semana com tarefas repetitivas
              </label>
              <span className="font-mono font-bold text-[#0284C7] dark:text-[#00D2FF] px-2.5 py-0.5 rounded-lg bg-sky-50 dark:bg-[#00D2FF]/10">
                {hoursPerWeek}h / semana
              </span>
            </div>
            <input
              type="range"
              min={4}
              max={60}
              step={2}
              value={hoursPerWeek}
              onChange={(e) => {
                playHoverTick();
                setHoursPerWeek(Number(e.target.value));
              }}
              className="w-full accent-[#0284C7] dark:accent-[#00D2FF] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>4h (Operação pequena)</span>
              <span>30h (Equipe média)</span>
              <span>60h+ (Alta demanda)</span>
            </div>
          </div>

          {/* Slider 2: Valor da hora */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label className="font-semibold text-[#0F172A] dark:text-slate-200">
                Quanto custa 1 hora do seu tempo ou da sua equipe
              </label>
              <span className="font-mono font-bold text-[#B45309] dark:text-[#F59E0B] px-2.5 py-0.5 rounded-lg bg-amber-50 dark:bg-[#F59E0B]/10">
                {formatBRL(hourlyCost)} / hora
              </span>
            </div>
            <input
              type="range"
              min={20}
              max={200}
              step={5}
              value={hourlyCost}
              onChange={(e) => {
                playHoverTick();
                setHourlyCost(Number(e.target.value));
              }}
              className="w-full accent-[#D97706] dark:accent-[#F59E0B] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>R$ 20/h</span>
              <span>R$ 100/h</span>
              <span>R$ 200/h</span>
            </div>
          </div>
        </div>

        {/* Direita: Resultado Claro + Botão de Ação */}
        <div className="lg:col-span-5 rounded-2xl bg-slate-50 dark:bg-[#030712]/80 border border-slate-200 dark:border-slate-800 p-6 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#0284C7] dark:text-[#00D2FF]">
            <Sparkles className="w-4 h-4" />
            <span>RESULTADO ESTIMADO PARA O SEU NEGÓCIO</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-white dark:bg-[#0A1124] border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-xs text-[#334155] dark:text-slate-400 mb-1">
                <Clock className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#00D2FF]" />
                <span>Tempo livre/mês</span>
              </div>
              <div className="text-xl sm:text-2xl font-extrabold text-[#0284C7] dark:text-[#00D2FF]">
                +{recoveredHoursMonth}h
              </div>
            </div>

            <div className="p-4 rounded-xl bg-amber-50 dark:bg-[#F59E0B]/10 border border-amber-200 dark:border-[#F59E0B]/30">
              <div className="flex items-center gap-1.5 text-xs text-[#B45309] dark:text-[#F59E0B] mb-1">
                <Wallet className="w-3.5 h-3.5" />
                <span>Economia/mês</span>
              </div>
              <div className="text-xl sm:text-2xl font-extrabold text-[#B45309] dark:text-[#F59E0B]">
                {formatBRL(monthlySavings)}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-[#0A1124] border border-slate-200 dark:border-slate-800 text-center">
            <span className="text-xs text-[#334155] dark:text-slate-400 block mb-1">
              Em 12 meses, isso representa aproximadamente:
            </span>
            <span className="text-2xl sm:text-3xl font-black text-[#0F172A] dark:text-[#E2E8F0]">
              {formatBRL(yearlySavings)} economizados
            </span>
          </div>

          <button
            onClick={() => {
              playClickConfirm();
              openSmartLeadModal();
            }}
            onMouseEnter={() => playHoverTick()}
            className="glass-btn w-full flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-[#030712] font-extrabold text-sm shadow-[0_0_20px_rgba(245,158,11,0.35)] hover:brightness-105 cursor-pointer group"
          >
            <span>Quero Resolver Isso Agora</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
