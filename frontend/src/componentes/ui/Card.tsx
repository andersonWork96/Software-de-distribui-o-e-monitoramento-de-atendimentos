import type { ReactNode } from "react";
import clsx from "clsx";

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
  interactive?: boolean;
}

const paddings = {
  none: "",
  sm: "p-4",
  md: "p-5",
  lg: "p-6",
};

export function Card({ children, className, padding = "md", interactive }: CardProps) {
  return (
    <div
      className={clsx(
        "bg-white rounded-xl border border-ink-200/70 shadow-card",
        interactive && "transition-all hover:shadow-card-hover hover:-translate-y-0.5",
        paddings[padding],
        className
      )}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  titulo: string;
  subtitulo?: string;
  acao?: ReactNode;
  contador?: number | string;
}

export function CardHeader({ titulo, subtitulo, acao, contador }: CardHeaderProps) {
  return (
    <div className="flex items-start justify-between mb-4 gap-4">
      <div className="min-w-0">
        <h2 className="section-title">{titulo}</h2>
        {subtitulo && <p className="section-subtitle">{subtitulo}</p>}
      </div>
      <div className="flex items-center gap-3 shrink-0">
        {contador !== undefined && (
          <span className="text-xs font-medium text-ink-500 bg-ink-100 px-2 py-1 rounded-md tabular-nums">
            {contador}
          </span>
        )}
        {acao}
      </div>
    </div>
  );
}
