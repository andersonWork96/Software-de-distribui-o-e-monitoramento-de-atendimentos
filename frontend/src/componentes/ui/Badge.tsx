import clsx from "clsx";
import type { StatusAtendimento, TipoTime } from "../../tipos";

const estiloStatus: Record<StatusAtendimento, { classe: string; pontoCor: string; label: string }> = {
  NA_FILA: {
    classe: "bg-amber-50 text-amber-700 ring-amber-200",
    pontoCor: "bg-amber-500",
    label: "Na fila",
  },
  EM_ATENDIMENTO: {
    classe: "bg-flowpay-50 text-flowpay-700 ring-flowpay-200",
    pontoCor: "bg-flowpay-500 animate-pulse-dot",
    label: "Em atendimento",
  },
  FINALIZADO: {
    classe: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    pontoCor: "bg-emerald-500",
    label: "Finalizado",
  },
};

const estiloTime: Record<TipoTime, { classe: string; label: string }> = {
  CARTOES: {
    classe: "bg-violet-50 text-violet-700 ring-violet-200",
    label: "Cartoes",
  },
  EMPRESTIMOS: {
    classe: "bg-sky-50 text-sky-700 ring-sky-200",
    label: "Emprestimos",
  },
  OUTROS: {
    classe: "bg-ink-100 text-ink-700 ring-ink-200",
    label: "Outros",
  },
};

export function BadgeStatus({ status }: { status: StatusAtendimento }) {
  const s = estiloStatus[status];
  return (
    <span className={clsx("badge", s.classe)}>
      <span className={clsx("w-1.5 h-1.5 rounded-full", s.pontoCor)} />
      {s.label}
    </span>
  );
}

export function BadgeTime({ time }: { time: TipoTime }) {
  const t = estiloTime[time];
  return <span className={clsx("badge", t.classe)}>{t.label}</span>;
}
