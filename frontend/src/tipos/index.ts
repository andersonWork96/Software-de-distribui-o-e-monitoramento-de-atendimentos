export type TipoTime = "CARTOES" | "EMPRESTIMOS" | "OUTROS";

export type StatusAtendimento = "NA_FILA" | "EM_ATENDIMENTO" | "FINALIZADO";

export type AssuntoAtendimento =
  | "PROBLEMA_CARTAO"
  | "CONTRATACAO_EMPRESTIMO"
  | "DUVIDA_GERAL"
  | "RECLAMACAO"
  | "OUTRO";

export interface AtendimentoResponse {
  id: string;
  clienteNome: string;
  clienteDocumento?: string | null;
  assunto: AssuntoAtendimento;
  assuntoDescricao: string;
  time: TipoTime;
  status: StatusAtendimento;
  atendenteId?: string | null;
  atendenteNome?: string | null;
  descricao?: string | null;
  criadoEm: string;
  iniciadoEm?: string | null;
  finalizadoEm?: string | null;
}

export interface AtendenteResponse {
  id: string;
  nome: string;
  time: TipoTime;
  timeDescricao: string;
  ativo: boolean;
  atendimentosAtivos: number;
  capacidadeMaxima: number;
  vagasLivres: number;
  criadoEm: string;
}

export interface ResumoTimeResponse {
  time: TipoTime;
  timeDescricao: string;
  totalAtendentes: number;
  atendentesAtivos: number;
  capacidadeTotal: number;
  emAtendimento: number;
  naFila: number;
  percentualOcupacao: number;
}

export interface ResumoDashboardResponse {
  totalEmAtendimento: number;
  totalNaFila: number;
  totalFinalizadosHoje: number;
  tempoMedioEsperaSegundos: number | null;
  tempoMedioAtendimentoSegundos: number | null;
  times: ResumoTimeResponse[];
  geradoEm: string;
}

export interface AssuntoOpcao {
  codigo: AssuntoAtendimento;
  descricao: string;
  time: TipoTime;
  timeDescricao: string;
}
