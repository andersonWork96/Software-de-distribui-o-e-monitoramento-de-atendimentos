import { useEffect, useMemo, useState } from "react";

export interface UsePaginacaoResult<T> {
  itensPagina: T[];
  paginaAtual: number;
  totalPaginas: number;
  tamanhoPagina: number;
  totalItens: number;
  indicePrimeiro: number;
  indiceUltimo: number;
  irPara: (pagina: number) => void;
  proxima: () => void;
  anterior: () => void;
  setTamanhoPagina: (n: number) => void;
}

export function usePaginacao<T>(
  itens: T[],
  tamanhoPaginaInicial: number = 5
): UsePaginacaoResult<T> {
  const [paginaAtual, setPaginaAtual] = useState(1);
  const [tamanhoPagina, setTamanhoPagina] = useState(tamanhoPaginaInicial);

  const totalItens = itens.length;
  const totalPaginas = Math.max(1, Math.ceil(totalItens / tamanhoPagina));

  useEffect(() => {
    if (paginaAtual > totalPaginas) {
      setPaginaAtual(totalPaginas);
    }
  }, [paginaAtual, totalPaginas]);

  const { itensPagina, indicePrimeiro, indiceUltimo } = useMemo(() => {
    const inicio = (paginaAtual - 1) * tamanhoPagina;
    const fim = Math.min(inicio + tamanhoPagina, totalItens);
    return {
      itensPagina: itens.slice(inicio, fim),
      indicePrimeiro: totalItens === 0 ? 0 : inicio + 1,
      indiceUltimo: fim,
    };
  }, [itens, paginaAtual, tamanhoPagina, totalItens]);

  return {
    itensPagina,
    paginaAtual,
    totalPaginas,
    tamanhoPagina,
    totalItens,
    indicePrimeiro,
    indiceUltimo,
    irPara: (p) => setPaginaAtual(Math.min(totalPaginas, Math.max(1, p))),
    proxima: () => setPaginaAtual((p) => Math.min(totalPaginas, p + 1)),
    anterior: () => setPaginaAtual((p) => Math.max(1, p - 1)),
    setTamanhoPagina: (n) => {
      setTamanhoPagina(n);
      setPaginaAtual(1);
    },
  };
}
