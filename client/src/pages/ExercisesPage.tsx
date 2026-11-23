import { motion } from "framer-motion";
import { ArrowLeft, Code2, ExternalLink, Github, Sparkles, Terminal, CheckCircle2, BookOpen, Layers } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

interface ExerciseItem {
  title: string;
  category: string;
  description: string;
  skills: string[];
  githubUrl: string;
  demoUrl?: string;
}

const EXERCISES: ExerciseItem[] = [
  {
    title: "Menephyl Dev_Movies",
    category: "React & Consumo de APIs",
    description: "Aplicação SPA que consome API REST de filmes e séries, com trailers em tempo real e layout cinematográfico.",
    skills: ["React", "TypeScript", "REST API", "Styled Components"],
    githubUrl: "https://github.com/Menephyl/dev_movies",
    demoUrl: "https://dev-movies-three.vercel.app/",
  },
  {
    title: "Sistema CRUD de Usuários",
    category: "Full-Stack & APIs REST",
    description: "API e interface web para operações completas de cadastro com métodos GET, POST, PUT, PATCH e DELETE.",
    skills: ["Node.js", "Express", "React", "REST API"],
    githubUrl: "https://github.com/Menephyl/cadastrousuarios",
  },
  {
    title: "Cardápio Dinâmico com Checkout WhatsApp",
    category: "Lógica de Programação & DOM",
    description: "Cálculo de subtotal e frete em tempo real com envio parametrizado do pedido diretamente para o WhatsApp.",
    skills: ["JavaScript ES6+", "DOM Manipulation", "WhatsApp API"],
    githubUrl: "https://github.com/Menephyl/cardapio_dinamico",
    demoUrl: "https://ahcardapio.vercel.app/",
  },
  {
    title: "CV Interativo com Menu Lateral",
    category: "Arquitetura SPA Vanilla",
    description: "Single Page Application desenvolvida em Vanilla JS puro com navegação modular e sidebar dinâmica.",
    skills: ["JavaScript", "HTML Semântico", "CSS3 Flex/Grid"],
    githubUrl: "https://github.com/Menephyl/Y_portifolioY",
    demoUrl: "https://ymenephyl.vercel.app",
  },
  {
    title: "TechHelp.Pro Institucional",
    category: "UI/UX & Responsividade",
    description: "Plataforma institucional multipáginas voltada para suporte técnico em TI e atendimento comercial.",
    skills: ["HTML5", "CSS3", "Design Responsivo", "GitHub Pages"],
    githubUrl: "https://github.com/Menephyl/analist_menephyl_works",
    demoUrl: "https://menephyl.github.io/analist_menephyl_works/index.html",
  },
  {
    title: "Exercícios de Lógica & Estrutura de Dados",
    category: "Algoritmos & JavaScript",
    description: "Bateria de mais de 50 exercícios práticos cobrindo arrays, objetos, loops, recursão e métodos de alta ordem.",
    skills: ["Lógica Algorítmica", "Map/Filter/Reduce", "ES6+"],
    githubUrl: "https://github.com/Menephyl",
  },
  {
    title: "Fundamentos C# & Orientação a Objetos",
    category: "Tipagem Estrita & .NET",
    description: "Exercícios de formação cobrindo classes, encapsulamento, herança, polimorfismo e interfaces em C#.",
    skills: ["C#", ".NET", "POO", "Tipagem Forte"],
    githubUrl: "https://github.com/Menephyl",
  },
];

export default function ExercisesPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-[#E2E8F0] selection:bg-[#00D2FF]/30">
      {/* Background Elements */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0A1124] via-[#030712] to-[#030712] pointer-events-none" />
      <div className="fixed top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#00D2FF]/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        {/* Top Navigation */}
        <div className="mb-12">
          <Link href="/">
            <Button
              variant="outline"
              size="sm"
              className="gap-2 bg-[#0A1124] border-[#00D2FF]/30 text-slate-300 hover:text-[#00D2FF] hover:border-[#00D2FF] transition-all cursor-pointer rounded-xl"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar ao Portfólio Principal</span>
            </Button>
          </Link>
        </div>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A1124] border border-[#00D2FF]/30 text-[#00D2FF] text-xs font-mono font-semibold mb-4 shadow-[0_0_15px_rgba(0,210,255,0.15)]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ACERVO TÉCNICO & FUNDAMENTOS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            "Para mim, <span className="bg-gradient-to-r from-[#00D2FF] to-[#F59E0B] bg-clip-text text-transparent">nada é à toa</span>"
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Cada linha de código, refatoração e desafio prático serviu de degrau para forjar o engenheiro capaz de construir sistemas corporativos de alto valor e retorno comercial.
          </p>
        </motion.div>

        {/* Exercises Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EXERCISES.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              className="bg-[#0A1124]/90 border border-slate-800 hover:border-[#00D2FF]/50 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,210,255,0.1)] group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono text-[#00D2FF] px-2.5 py-0.5 rounded-full bg-[#00D2FF]/10 border border-[#00D2FF]/20">
                    {item.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#E2E8F0] mb-2 group-hover:text-[#00D2FF] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mb-4 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center gap-3">
                <a
                  href={item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700/80 text-xs font-medium text-slate-200 hover:text-[#00D2FF] hover:border-[#00D2FF] transition-all"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Código</span>
                </a>
                {item.demoUrl && (
                  <a
                    href={item.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-[#00D2FF]/20 to-[#F59E0B]/20 border border-[#00D2FF]/40 text-xs font-semibold text-[#E2E8F0] hover:border-[#00D2FF] transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#00D2FF]" />
                    <span>Demo</span>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
