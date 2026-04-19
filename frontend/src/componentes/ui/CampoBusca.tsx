import { Search, X } from "lucide-react";

interface Props {
  valor: string;
  onAlterar: (valor: string) => void;
  placeholder?: string;
  className?: string;
}

export function CampoBusca({
  valor,
  onAlterar,
  placeholder = "Buscar...",
  className,
}: Props) {
  return (
    <div className={`relative ${className ?? ""}`}>
      <Search
        size={14}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400 pointer-events-none"
      />
      <input
        type="text"
        value={valor}
        onChange={(e) => onAlterar(e.target.value)}
        placeholder={placeholder}
        className="input pl-9 pr-9"
      />
      {valor && (
        <button
          type="button"
          aria-label="Limpar busca"
          onClick={() => onAlterar("")}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700 p-0.5 rounded transition-colors"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
