import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useCallback, useState, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ExternalLink, Tag, MessageCircle, ChevronLeft, ChevronRight, Monitor, Smartphone, X, Eye } from "lucide-react";
import { stockTemplates, getTemplateWhatsAppUrl, type StockTemplate } from "@/data/stockTemplates";
import { Button } from "@/components/ui/button";
import { useSound } from "@/contexts/SoundContext";

export default function TemplateStockSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { playHoverTick, playClickConfirm, playModalOpen } = useSound();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [previewTemplate, setPreviewTemplate] = useState<StockTemplate | null>(null);
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      slidesToScroll: 1,
    },
    [Autoplay({ delay: 3200, stopOnInteraction: true })]
  );

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => {
    playClickConfirm();
    emblaApi?.scrollPrev();
  }, [emblaApi, playClickConfirm]);

  const scrollNext = useCallback(() => {
    playClickConfirm();
    emblaApi?.scrollNext();
  }, [emblaApi, playClickConfirm]);

  const scrollTo = useCallback(
    (idx: number) => {
      playClickConfirm();
      emblaApi?.scrollTo(idx);
    },
    [emblaApi, playClickConfirm]
  );

  return (
    <section className="py-20 bg-background/60 backdrop-blur-sm relative overflow-hidden border-t border-border">
      {/* Glow Effects similar to Hero */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Background Intercalado Átomo React */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.04] bg-[url('/assets/reactatom.gif')] bg-no-repeat bg-fixed bg-center" 
        style={{ backgroundSize: '40%' }}
      />
      <div className="container px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Templates em <span className="text-primary">Estoque</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-4">
            Acelere o lançamento do seu negócio com designs Premium de alta conversão.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-semibold text-sm">
            <Tag className="w-4 h-4" />
            Em média R$ 40,00 por template
          </div>
          
          <div className="mt-8 flex flex-col items-center justify-center gap-4 text-center">
            <p className="text-xl sm:text-2xl md:text-3xl font-extrabold text-foreground tracking-tight max-w-2xl">
              Tenha acesso aos meus projetos e repositórios comerciais por apenas <span className="text-[#F59E0B] drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]">UM CAFÉ!</span>
            </p>
            <a
              href="https://wa.me/5535984688884?text=Ol%C3%A1%20Yan!%20Quero%20ter%20acesso%20aos%20seus%20projetos%20comerciais."
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => playHoverTick()}
              onClick={() => playClickConfirm()}
              className="glass-btn inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-[#030712] font-black text-base sm:text-lg shadow-[0_0_30px_rgba(245,158,11,0.45)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer group"
            >
              <span className="text-2xl group-hover:rotate-12 transition-transform">☕</span>
              <span>CAFÉ — Quero Acesso Comercial</span>
            </a>
          </div>
        </motion.div>

        <div className="relative max-w-7xl mx-auto">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6 py-4">
              {stockTemplates.map((template, index) => (
                <div
                  key={template.id}
                  className="flex-[0_0_80%] sm:flex-[0_0_40%] md:flex-[0_0_30%] lg:flex-[0_0_20%] min-w-0"
                >
                  <div
                    onMouseEnter={() => playHoverTick()}
                    className="bg-card border border-border rounded-xl p-6 h-full flex flex-col hover:border-primary/60 hover:-translate-y-1.5 hover:shadow-xl dark:hover:shadow-[0_0_24px_rgba(0,210,255,0.14)] transition-all duration-300 group"
                  >
                    <div className="text-sm text-primary font-medium mb-2">
                      {template.category}
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-4 line-clamp-2">
                      {template.title}
                    </h3>
                    <div className="mt-auto pt-4 border-t border-border flex items-center justify-between gap-2">
                      <span className="font-bold text-foreground">
                        {template.price}
                      </span>
                      <div className="flex items-center gap-1">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            playModalOpen();
                            setPreviewDevice("desktop");
                            setPreviewTemplate(template);
                          }}
                          onMouseEnter={() => playHoverTick()}
                          className="h-8 px-2 rounded-lg text-[11px] flex items-center gap-1"
                          title="Visualizar em Desktop e Celular"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#00D2FF]" />
                          <span>Prévia</span>
                        </Button>
                        <a href={template.liveUrl} target="_blank" rel="noopener noreferrer" title="Abrir em nova aba">
                          <Button size="sm" variant="ghost" className="h-8 px-2 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-all flex items-center gap-1 text-xs">
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Button>
                        </a>
                      </div>
                    </div>

                    {/* Botão de Pedido Direto via WhatsApp */}
                    <a
                      href={getTemplateWhatsAppUrl(template.title, template.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => playHoverTick()}
                      onClick={() => playClickConfirm()}
                      className="glass-btn mt-3 w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-[#25D366] hover:text-[#25D366] text-xs font-bold transition-all shadow-sm"
                      title="Fazer pedido deste template diretamente pelo WhatsApp"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Pedir no WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Controls Desktop */}
          <button
            onClick={scrollPrev}
            onMouseEnter={() => playHoverTick()}
            className="glass-btn hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 w-11 h-11 rounded-full bg-white/75 dark:bg-[#0A1124]/80 border border-slate-300 dark:border-[#00D2FF]/30 items-center justify-center text-[#0F172A] dark:text-[#E2E8F0] hover:text-primary hover:border-primary/60 shadow-lg z-10 cursor-pointer"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={scrollNext}
            onMouseEnter={() => playHoverTick()}
            className="glass-btn hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 w-11 h-11 rounded-full bg-white/75 dark:bg-[#0A1124]/80 border border-slate-300 dark:border-[#00D2FF]/30 items-center justify-center text-[#0F172A] dark:text-[#E2E8F0] hover:text-primary hover:border-primary/60 shadow-lg z-10 cursor-pointer"
            aria-label="Próximo"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Indicadores Dinâmicos de Progresso (Desktop & Mobile) */}
          {scrollSnaps.length > 1 && (
            <div className="flex justify-center items-center gap-1.5 mt-6">
              {scrollSnaps.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollTo(idx)}
                  onMouseEnter={() => playHoverTick()}
                  aria-label={`Ir para slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    selectedIndex === idx
                      ? "w-7 bg-gradient-to-r from-[#0284C7] dark:from-[#00D2FF] to-[#F59E0B]"
                      : "w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
          )}

          {/* Controls Mobile */}
          <div className="flex md:hidden justify-center items-center gap-4 mt-4">
            <button
              onClick={scrollPrev}
              className="glass-btn w-10 h-10 rounded-full bg-white/80 dark:bg-[#0A1124]/80 border border-border flex items-center justify-center shadow"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs text-muted-foreground font-mono">Deslize para explorar</span>
            <button
              onClick={scrollNext}
              className="glass-btn w-10 h-10 rounded-full bg-white/80 dark:bg-[#0A1124]/80 border border-border flex items-center justify-center shadow"
              aria-label="Próximo"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Modal Interativo de Prévia Desktop / Mobile */}
      <AnimatePresence>
        {previewTemplate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewTemplate(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-bar w-full max-w-6xl rounded-3xl border p-4 sm:p-6 shadow-2xl flex flex-col max-h-[92vh]"
            >
              {/* Barra Superior da Prévia */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border">
                <div>
                  <span className="text-[11px] font-mono text-[#0284C7] dark:text-[#00D2FF] font-bold">
                    {previewTemplate.category} • {previewTemplate.price}
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-[#E2E8F0]">
                    {previewTemplate.title}
                  </h3>
                </div>

                {/* Toggle Desktop / Mobile */}
                <div className="flex items-center gap-2">
                  <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-[#030712] border border-border">
                    <button
                      onClick={() => {
                        playClickConfirm();
                        setPreviewDevice("desktop");
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        previewDevice === "desktop"
                          ? "bg-[#0284C7] dark:bg-[#00D2FF] text-white dark:text-[#030712]"
                          : "text-slate-600 dark:text-slate-400"
                      }`}
                    >
                      <Monitor className="w-3.5 h-3.5" />
                      <span>Desktop</span>
                    </button>
                    <button
                      onClick={() => {
                        playClickConfirm();
                        setPreviewDevice("mobile");
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        previewDevice === "mobile"
                          ? "bg-[#0284C7] dark:bg-[#00D2FF] text-white dark:text-[#030712]"
                          : "text-slate-600 dark:text-slate-400"
                      }`}
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>Celular</span>
                    </button>
                  </div>

                  <a
                    href={getTemplateWhatsAppUrl(previewTemplate.title, previewTemplate.price)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playClickConfirm()}
                    className="glass-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#25D366] text-[#030712] font-bold text-xs shadow"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Pedir no WhatsApp</span>
                  </a>

                  <button
                    onClick={() => {
                      playClickConfirm();
                      setPreviewTemplate(null);
                    }}
                    className="glass-btn w-9 h-9 rounded-full bg-white/70 dark:bg-[#0A1124]/80 border border-border flex items-center justify-center cursor-pointer"
                    aria-label="Fechar prévia"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Palco do Iframe Responsivo */}
              <div className="flex-1 overflow-auto pt-4 flex items-center justify-center">
                <div
                  className={`transition-all duration-300 rounded-2xl overflow-hidden border-2 border-slate-300 dark:border-[#00D2FF]/30 bg-white shadow-2xl ${
                    previewDevice === "desktop"
                      ? "w-full h-[65vh]"
                      : "w-[375px] max-w-full h-[65vh] border-[6px] border-slate-800 rounded-[2rem]"
                  }`}
                >
                  <iframe
                    src={previewTemplate.liveUrl}
                    title={previewTemplate.title}
                    className="w-full h-full border-0"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
