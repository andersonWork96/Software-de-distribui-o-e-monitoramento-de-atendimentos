import { useEffect, useLayoutEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useTutorial } from "./useTutorial";

const PADDING = 8;
const GAP = 12;
const TOOLTIP_MAX_WIDTH = 360;
const TOOLTIP_MIN_WIDTH = 280;
const MOBILE_BREAKPOINT = 768;

type Posicao = {
  top: number;
  left: number;
  width: number;
  height: number;
  lado: "top" | "bottom" | "left" | "right" | "center";
};

export function Tutorial() {
  const { ativo, passos, passoAtual, proximo, anterior, pular } = useTutorial();
  const [pos, setPos] = useState<Posicao | null>(null);
  const [viewport, setViewport] = useState({
    w: typeof window !== "undefined" ? window.innerWidth : 1200,
    h: typeof window !== "undefined" ? window.innerHeight : 800,
  });

  const passo = passos[passoAtual];
  const mobile = viewport.w < MOBILE_BREAKPOINT;

  useEffect(() => {
    const handler = () =>
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  useLayoutEffect(() => {
    if (!ativo || !passo) {
      setPos(null);
      return;
    }

    const computar = () => {
      if (!passo.alvo) {
        setPos({ top: 0, left: 0, width: 0, height: 0, lado: "center" });
        return;
      }
      const el = document.querySelector<HTMLElement>(
        `[data-tutorial="${passo.alvo}"]`
      );
      if (!el) {
        setPos({ top: 0, left: 0, width: 0, height: 0, lado: "center" });
        return;
      }
      const r = el.getBoundingClientRect();
      setPos({
        top: r.top,
        left: r.left,
        width: r.width,
        height: r.height,
        lado: escolherLado(r),
      });
    };

    const el = passo.alvo
      ? document.querySelector<HTMLElement>(`[data-tutorial="${passo.alvo}"]`)
      : null;
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: window.innerWidth < MOBILE_BREAKPOINT ? "start" : "center",
      });
    }

    const t = setTimeout(computar, 350);
    window.addEventListener("resize", computar);
    window.addEventListener("scroll", computar, true);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", computar);
      window.removeEventListener("scroll", computar, true);
    };
  }, [ativo, passo, passoAtual]);

  if (!ativo || !passo || !pos) return null;

  const centralizado = pos.lado === "center" || !passo.alvo;
  const tooltipPos = !centralizado && !mobile
    ? calcularPosicaoTooltip(pos, viewport)
    : null;

  const ultimoPasso = passoAtual === passos.length - 1;
  const primeiroPasso = passoAtual === 0;

  return (
    <>
      {centralizado ? (
        <div
          className="fixed inset-0 z-[90] bg-ink-950/70 backdrop-blur-sm animate-fade-in"
          onClick={pular}
        />
      ) : (
        <div
          className="fixed inset-0 z-[90] pointer-events-none animate-fade-in"
          style={{
            background: `
              radial-gradient(
                circle at ${pos.left + pos.width / 2}px ${pos.top + pos.height / 2}px,
                transparent 0,
                transparent ${Math.max(pos.width, pos.height) / 2 + PADDING + 20}px,
                rgba(6, 10, 23, 0.65) ${Math.max(pos.width, pos.height) / 2 + PADDING + 60}px
              )
            `,
          }}
        />
      )}

      {!centralizado && (
        <div
          className="fixed z-[91] rounded-xl pointer-events-none ring-4 ring-flowpay-400/80 shadow-[0_0_0_6px_rgba(61,99,245,0.15)] animate-fade-in"
          style={{
            top: pos.top - PADDING,
            left: pos.left - PADDING,
            width: pos.width + PADDING * 2,
            height: pos.height + PADDING * 2,
          }}
        />
      )}

      <div
        role="dialog"
        aria-label="Tutorial"
        className="fixed z-[92] bg-white rounded-2xl shadow-2xl border border-ink-200 p-5 animate-fade-in"
        style={
          centralizado
            ? {
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                maxWidth: TOOLTIP_MAX_WIDTH,
                width: "calc(100% - 32px)",
              }
            : mobile
            ? {
                bottom: 16,
                left: 16,
                right: 16,
                maxHeight: "calc(100vh - 32px)",
                overflowY: "auto",
              }
            : {
                top: tooltipPos!.top,
                left: tooltipPos!.left,
                maxWidth: TOOLTIP_MAX_WIDTH,
                minWidth: TOOLTIP_MIN_WIDTH,
              }
        }
      >
        <div className="flex items-start gap-3 mb-3">
          <div className="w-9 h-9 shrink-0 rounded-xl bg-flowpay-50 text-flowpay-600 flex items-center justify-center">
            <Sparkles size={18} strokeWidth={2.2} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[10px] uppercase tracking-widest text-flowpay-600 font-bold">
              Passo {passoAtual + 1} de {passos.length}
            </div>
            <h3 className="text-base font-bold text-ink-900 leading-tight mt-0.5">
              {passo.titulo}
            </h3>
          </div>
          <button
            type="button"
            onClick={pular}
            aria-label="Fechar tutorial"
            className="text-ink-400 hover:text-ink-700 -mr-1 -mt-1 p-1"
          >
            <X size={18} />
          </button>
        </div>

        <div className="text-sm text-ink-600 leading-relaxed mb-4">
          {passo.descricao}
        </div>

        <div className="flex items-center gap-1 mb-4">
          {passos.map((_, i) => (
            <span
              key={i}
              className={`h-1 rounded-full transition-all ${
                i === passoAtual
                  ? "bg-flowpay-500 w-6"
                  : i < passoAtual
                  ? "bg-flowpay-300 w-3"
                  : "bg-ink-200 w-3"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={pular}
            className="text-xs text-ink-500 hover:text-ink-700 font-medium px-2 py-1"
          >
            Pular tutorial
          </button>
          <div className="flex items-center gap-2">
            {!primeiroPasso && (
              <button
                type="button"
                onClick={anterior}
                className="inline-flex items-center gap-1.5 bg-white border border-ink-200 text-ink-700 hover:bg-ink-50 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
              >
                <ChevronLeft size={14} /> Anterior
              </button>
            )}
            <button
              type="button"
              onClick={proximo}
              className="inline-flex items-center gap-1.5 bg-flowpay-600 hover:bg-flowpay-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm transition-colors"
            >
              {ultimoPasso ? "Concluir" : "Proximo"}
              {!ultimoPasso && <ChevronRight size={14} />}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function escolherLado(r: DOMRect): Posicao["lado"] {
  const vh = window.innerHeight;
  const vw = window.innerWidth;
  const espacoBaixo = vh - r.bottom;
  const espacoCima = r.top;
  const espacoDir = vw - r.right;
  const espacoEsq = r.left;
  const min = 220;

  if (espacoBaixo >= min) return "bottom";
  if (espacoCima >= min) return "top";
  if (espacoDir >= 320) return "right";
  if (espacoEsq >= 320) return "left";
  return "bottom";
}

function calcularPosicaoTooltip(p: Posicao, vp: { w: number; h: number }) {
  let top = 0;
  let left = 0;
  const w = Math.min(TOOLTIP_MAX_WIDTH, vp.w - 32);
  const hEstim = 220;

  switch (p.lado) {
    case "bottom":
      top = p.top + p.height + GAP;
      left = p.left + p.width / 2 - w / 2;
      break;
    case "top":
      top = p.top - hEstim - GAP;
      left = p.left + p.width / 2 - w / 2;
      break;
    case "right":
      top = p.top + p.height / 2 - hEstim / 2;
      left = p.left + p.width + GAP;
      break;
    case "left":
      top = p.top + p.height / 2 - hEstim / 2;
      left = p.left - w - GAP;
      break;
    default:
      top = vp.h / 2 - hEstim / 2;
      left = vp.w / 2 - w / 2;
  }

  left = Math.max(16, Math.min(left, vp.w - w - 16));
  top = Math.max(16, Math.min(top, vp.h - hEstim - 16));

  return { top, left };
}
