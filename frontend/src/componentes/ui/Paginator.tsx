import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import clsx from "clsx";

interface Props {
  paginaAtual: number;
  totalPaginas: number;
  totalItens: number;
  indicePrimeiro: number;
  indiceUltimo: number;
  tamanhoPagina: number;
  onIrPara: (p: number) => void;
  onProxima: () => void;
  onAnterior: () => void;
  onTamanhoPagina?: (n: number) => void;
  opcoesTamanho?: number[];
}

export function Paginator({
  paginaAtual,
  totalPaginas,
  totalItens,
  indicePrimeiro,
  indiceUltimo,
  tamanhoPagina,
  onIrPara,
  onProxima,
  onAnterior,
  onTamanhoPagina,
  opcoesTamanho = [5, 10, 25, 50],
}: Props) {
  if (totalItens === 0) return null;

  const menorTamanho = Math.min(...opcoesTamanho);
  const modoCompacto = totalPaginas <= 1 && totalItens <= menorTamanho;

  if (modoCompacto) {
    return (
      <div className="px-5 py-2.5 border-t border-ink-100 text-[11px] text-ink-400 text-right tabular-nums">
        {totalItens} {totalItens === 1 ? "registro" : "registros"}
      </div>
    );
  }

  const temMultiplasPaginas = totalPaginas > 1;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3 border-t border-ink-100 text-xs">
      <div className="flex items-center gap-3 text-ink-500 flex-wrap">
        <span className="tabular-nums">
          Mostrando <span className="font-semibold text-ink-700">{indicePrimeiro}</span>–
          <span className="font-semibold text-ink-700">{indiceUltimo}</span> de{" "}
          <span className="font-semibold text-ink-700">{totalItens}</span>
        </span>
        {onTamanhoPagina && (
          <>
            <span className="text-ink-300">|</span>
            <label className="flex items-center gap-1.5">
              <span>Por pagina:</span>
              <select
                value={tamanhoPagina}
                onChange={(e) => onTamanhoPagina(Number(e.target.value))}
                className="bg-white border border-ink-200 rounded-md px-1.5 py-0.5 text-xs font-medium text-ink-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-flowpay-500/30"
              >
                {opcoesTamanho.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
          </>
        )}
      </div>

      {temMultiplasPaginas && (
        <div className="flex items-center gap-1">
          <BotaoPagina
            aoClicar={() => onIrPara(1)}
            desabilitado={paginaAtual === 1}
            rotulo="Primeira"
          >
            <ChevronsLeft size={14} />
          </BotaoPagina>
          <BotaoPagina
            aoClicar={onAnterior}
            desabilitado={paginaAtual === 1}
            rotulo="Anterior"
          >
            <ChevronLeft size={14} />
          </BotaoPagina>

          {construirPaginas(paginaAtual, totalPaginas).map((p, i) =>
            p === "..." ? (
              <span key={`gap-${i}`} className="px-2 text-ink-400">
                …
              </span>
            ) : (
              <button
                key={p}
                type="button"
                onClick={() => onIrPara(p)}
                className={clsx(
                  "min-w-[28px] h-7 px-2 rounded-md text-xs font-semibold transition-colors tabular-nums",
                  p === paginaAtual
                    ? "bg-flowpay-600 text-white shadow-sm"
                    : "text-ink-600 hover:bg-ink-100"
                )}
              >
                {p}
              </button>
            )
          )}

          <BotaoPagina
            aoClicar={onProxima}
            desabilitado={paginaAtual === totalPaginas}
            rotulo="Proxima"
          >
            <ChevronRight size={14} />
          </BotaoPagina>
          <BotaoPagina
            aoClicar={() => onIrPara(totalPaginas)}
            desabilitado={paginaAtual === totalPaginas}
            rotulo="Ultima"
          >
            <ChevronsRight size={14} />
          </BotaoPagina>
        </div>
      )}
    </div>
  );
}

function BotaoPagina({
  aoClicar,
  desabilitado,
  rotulo,
  children,
}: {
  aoClicar: () => void;
  desabilitado: boolean;
  rotulo: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={rotulo}
      onClick={aoClicar}
      disabled={desabilitado}
      className="w-7 h-7 flex items-center justify-center rounded-md text-ink-600 hover:bg-ink-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
    >
      {children}
    </button>
  );
}

function construirPaginas(atual: number, total: number): (number | "...")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const paginas: (number | "...")[] = [1];
  if (atual > 3) paginas.push("...");
  const inicio = Math.max(2, atual - 1);
  const fim = Math.min(total - 1, atual + 1);
  for (let p = inicio; p <= fim; p++) paginas.push(p);
  if (atual < total - 2) paginas.push("...");
  paginas.push(total);
  return paginas;
}
