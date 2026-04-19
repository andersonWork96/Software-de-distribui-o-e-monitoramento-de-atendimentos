import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Menu, HelpCircle } from "lucide-react";
import clsx from "clsx";

export type CorHeader = "azul" | "violeta" | "verde" | "ambar";

interface Props {
  titulo: string;
  subtitulo?: string;
  icone?: LucideIcon;
  cor?: CorHeader;
  acoes?: ReactNode;
  conectado?: boolean;
  onAbrirMenu?: () => void;
  onAjuda?: () => void;
}

const cores: Record<
  CorHeader,
  { bg: string; icone: string; texto: string; barra: string }
> = {
  azul: {
    bg: "bg-flowpay-50",
    icone: "text-flowpay-600",
    texto: "text-flowpay-700",
    barra: "bg-gradient-to-r from-flowpay-500 to-flowpay-600",
  },
  violeta: {
    bg: "bg-violet-50",
    icone: "text-violet-600",
    texto: "text-violet-700",
    barra: "bg-gradient-to-r from-violet-500 to-fuchsia-500",
  },
  verde: {
    bg: "bg-emerald-50",
    icone: "text-emerald-600",
    texto: "text-emerald-700",
    barra: "bg-gradient-to-r from-emerald-500 to-teal-500",
  },
  ambar: {
    bg: "bg-amber-50",
    icone: "text-amber-600",
    texto: "text-amber-700",
    barra: "bg-gradient-to-r from-amber-500 to-orange-500",
  },
};

export function Header({
  titulo,
  subtitulo,
  icone: Icone,
  cor = "azul",
  acoes,
  conectado = true,
  onAbrirMenu,
  onAjuda,
}: Props) {
  const c = cores[cor];

  return (
    <header className="relative bg-white/70 backdrop-blur-md border-b border-ink-200/60 px-4 sm:px-6 lg:px-8 py-4 lg:py-5 flex items-center justify-between gap-3 sticky top-0 z-20">
      <div className={clsx("absolute bottom-0 left-0 right-0 h-0.5", c.barra)} />

      <div className="flex items-center gap-3 min-w-0">
        {onAbrirMenu && (
          <button
            type="button"
            aria-label="Abrir menu"
            onClick={onAbrirMenu}
            className="md:hidden -ml-1 p-2 rounded-lg text-ink-600 hover:bg-ink-100 hover:text-ink-900 transition-colors"
          >
            <Menu size={20} />
          </button>
        )}

        {Icone && (
          <div
            className={clsx(
              "hidden sm:flex shrink-0 w-10 h-10 lg:w-11 lg:h-11 rounded-xl items-center justify-center ring-1 ring-white",
              c.bg,
              c.icone
            )}
          >
            <Icone size={20} strokeWidth={2.2} />
          </div>
        )}

        <div className="min-w-0">
          <h1
            className={clsx(
              "text-lg sm:text-xl lg:text-2xl font-bold tracking-tight truncate",
              c.texto
            )}
          >
            {titulo}
          </h1>
          {subtitulo && (
            <p className="text-xs sm:text-sm text-ink-500 mt-0.5 truncate">
              {subtitulo}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {acoes}
        {onAjuda && (
          <button
            type="button"
            onClick={onAjuda}
            aria-label="Rever tutorial"
            title="Rever tutorial"
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-medium bg-white hover:bg-ink-50 text-ink-600 hover:text-ink-900 border border-ink-200 transition-colors"
          >
            <HelpCircle size={14} />
            <span className="hidden sm:inline">Tutorial</span>
          </button>
        )}
        <div
          className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${
            conectado
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : "bg-ink-50 text-ink-500 border-ink-200"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              conectado ? "bg-emerald-500 animate-pulse-dot" : "bg-ink-300"
            }`}
          />
          {conectado ? "Tempo real ativo" : "Desconectado"}
        </div>
        <span
          className={`sm:hidden w-2.5 h-2.5 rounded-full ${
            conectado ? "bg-emerald-500 animate-pulse-dot" : "bg-ink-300"
          }`}
          title={conectado ? "Tempo real ativo" : "Desconectado"}
        />
      </div>
    </header>
  );
}
