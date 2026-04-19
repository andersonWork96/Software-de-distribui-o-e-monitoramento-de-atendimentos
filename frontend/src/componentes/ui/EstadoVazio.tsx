import type { LucideIcon } from "lucide-react";

interface Props {
  icone?: LucideIcon;
  titulo: string;
  descricao?: string;
}

export function EstadoVazio({ icone: Icone, titulo, descricao }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
      {Icone && (
        <div className="w-12 h-12 rounded-full bg-ink-100 flex items-center justify-center mb-3">
          <Icone size={22} className="text-ink-400" />
        </div>
      )}
      <div className="text-sm font-medium text-ink-700">{titulo}</div>
      {descricao && <div className="text-xs text-ink-500 mt-1 max-w-xs">{descricao}</div>}
    </div>
  );
}
