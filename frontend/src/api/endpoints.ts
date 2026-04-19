import { api } from "./cliente";
import type {
  AssuntoAtendimento,
  AssuntoOpcao,
  AtendenteResponse,
  AtendimentoResponse,
  ResumoDashboardResponse,
  TipoTime,
} from "../tipos";

export interface NovoAtendimentoPayload {
  clienteNome: string;
  clienteDocumento?: string;
  assunto: AssuntoAtendimento;
  descricao?: string;
}

export interface NovoAtendentePayload {
  nome: string;
  time: TipoTime;
}

export const endpoints = {
  listarAtendimentos: async (params?: { status?: string; time?: string }) => {
    const { data } = await api.get<AtendimentoResponse[]>("/atendimentos", { params });
    return data;
  },
  criarAtendimento: async (payload: NovoAtendimentoPayload) => {
    const { data } = await api.post<AtendimentoResponse>("/atendimentos", payload);
    return data;
  },
  finalizarAtendimento: async (id: string) => {
    const { data } = await api.patch<AtendimentoResponse>(`/atendimentos/${id}/finalizar`);
    return data;
  },
  listarAtendentes: async () => {
    const { data } = await api.get<AtendenteResponse[]>("/atendentes");
    return data;
  },
  criarAtendente: async (payload: NovoAtendentePayload) => {
    const { data } = await api.post<AtendenteResponse>("/atendentes", payload);
    return data;
  },
  alterarStatusAtendente: async (id: string, ativo: boolean) => {
    const { data } = await api.patch<AtendenteResponse>(
      `/atendentes/${id}/status`,
      null,
      { params: { ativo } }
    );
    return data;
  },
  resumoDashboard: async () => {
    const { data } = await api.get<ResumoDashboardResponse>("/dashboard/resumo");
    return data;
  },
  listarAssuntos: async () => {
    const { data } = await api.get<AssuntoOpcao[]>("/dashboard/assuntos");
    return data;
  },
};
