import clsx from "clsx";

interface Props {
  valor: number;
  max?: number;
  tamanho?: "sm" | "md" | "lg";
  corAutomatica?: boolean;
  cor?: "azul" | "verde" | "ambar" | "rosa";
  className?: string;
}

const tamanhos = {
  sm: "h-1.5",
  md: "h-2",
  lg: "h-3",
};

const cores = {
  azul: "bg-flowpay-500",
  verde: "bg-emerald-500",
  ambar: "bg-amber-500",
  rosa: "bg-rose-500",
};

export function BarraProgresso({
  valor,
  max = 100,
  tamanho = "md",
  corAutomatica = false,
  cor = "azul",
  className,
}: Props) {
  const pct = Math.min(100, Math.max(0, (valor / max) * 100));
  const corFinal = corAutomatica
    ? pct >= 90
      ? cores.rosa
      : pct >= 60
      ? cores.ambar
      : cores.verde
    : cores[cor];

  return (
    <div
      className={clsx(
        "w-full bg-ink-100 rounded-full overflow-hidden",
        tamanhos[tamanho],
        className
      )}
    >
      <div
        className={clsx("h-full rounded-full transition-all duration-500", corFinal)}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
