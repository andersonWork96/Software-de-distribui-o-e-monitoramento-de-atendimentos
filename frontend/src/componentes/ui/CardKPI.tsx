import type { LucideIcon } from "lucide-react";
import clsx from "clsx";
import { Card } from "./Card";

interface Props {
  titulo: string;
  valor: string | number;
  icone: LucideIcon;
  cor?: "azul" | "verde" | "ambar" | "violeta";
  hint?: string;
}

const cores: Record<NonNullable<Props["cor"]>, { bg: string; texto: string; barra: string }> = {
  azul: { bg: "bg-flowpay-50", texto: "text-flowpay-600", barra: "bg-flowpay-500" },
  verde: { bg: "bg-emerald-50", texto: "text-emerald-600", barra: "bg-emerald-500" },
  ambar: { bg: "bg-amber-50", texto: "text-amber-600", barra: "bg-amber-500" },
  violeta: { bg: "bg-violet-50", texto: "text-violet-600", barra: "bg-violet-500" },
};

export function CardKPI({ titulo, valor, icone: Icone, cor = "azul", hint }: Props) {
  const c = cores[cor];
  return (
    <Card className="relative overflow-hidden" interactive>
      <div className={clsx("absolute top-0 left-0 right-0 h-1", c.barra)} />
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <div className="label">{titulo}</div>
          <div className="stat-value mt-2">{valor}</div>
          {hint && <div className="text-xs text-ink-400 mt-1.5">{hint}</div>}
        </div>
        <div className={clsx("rounded-xl p-3 shrink-0", c.bg, c.texto)}>
          <Icone size={20} strokeWidth={2.2} />
        </div>
      </div>
    </Card>
  );
}
