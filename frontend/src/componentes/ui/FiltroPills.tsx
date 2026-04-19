import clsx from "clsx";
import type { LucideIcon } from "lucide-react";

interface Opcao<T extends string> {
  valor: T;
  label: string;
  labelCurto?: string;
  contador?: number;
  icone?: LucideIcon;
}

interface Props<T extends string> {
  opcoes: Opcao<T>[];
  selecionado: T;
  onSelecionar: (valor: T) => void;
  className?: string;
}

export function FiltroPills<T extends string>({
  opcoes,
  selecionado,
  onSelecionar,
  className,
}: Props<T>) {
  return (
    <div
      className={clsx(
        "inline-flex items-center gap-1 p-1 bg-ink-100 rounded-lg w-full sm:w-auto overflow-x-auto no-scrollbar",
        className
      )}
    >
      {opcoes.map((op) => {
        const ativo = op.valor === selecionado;
        const Icone = op.icone;
        return (
          <button
            key={op.valor}
            type="button"
            onClick={() => onSelecionar(op.valor)}
            className={clsx(
              "shrink-0 whitespace-nowrap px-3 py-1.5 rounded-md text-xs font-medium transition-all inline-flex items-center gap-1.5",
              ativo
                ? "bg-white text-ink-900 shadow-sm ring-1 ring-ink-200"
                : "text-ink-600 hover:text-ink-900 hover:bg-white/40"
            )}
          >
            {Icone && <Icone size={13} strokeWidth={2.4} />}
            {op.labelCurto ? (
              <>
                <span className="sm:hidden">{op.labelCurto}</span>
                <span className="hidden sm:inline">{op.label}</span>
              </>
            ) : (
              op.label
            )}
            {op.contador !== undefined && (
              <span
                className={clsx(
                  "tabular-nums px-1.5 py-0.5 rounded text-[10px] font-semibold",
                  ativo ? "bg-flowpay-100 text-flowpay-700" : "bg-ink-200 text-ink-600"
                )}
              >
                {op.contador}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
