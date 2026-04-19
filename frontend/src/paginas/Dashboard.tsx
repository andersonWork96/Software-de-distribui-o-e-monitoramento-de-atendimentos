import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Headphones, Clock, CheckCircle2, Timer, LayoutDashboard } from "lucide-react";
import { Header } from "../componentes/layout/Header";
import { useLayout } from "../componentes/layout/Layout";
import { CardKPI } from "../componentes/ui/CardKPI";
import { Card, CardHeader } from "../componentes/ui/Card";
import { CampoBusca } from "../componentes/ui/CampoBusca";
import { Paginator } from "../componentes/ui/Paginator";
import { CardTime } from "../componentes/dashboard/CardTime";
import { TabelaAtendimentos } from "../componentes/dashboard/TabelaAtendimentos";
import { SimuladorLote } from "../componentes/dashboard/SimuladorLote";
import { FormularioNovoAtendimento } from "../componentes/atendimentos/FormularioNovoAtendimento";
import { endpoints } from "../api/endpoints";
import { formatarDuracao } from "../hooks/useFormatadores";
import { usePaginacao } from "../hooks/usePaginacao";
import { useAutoTutorial, useTutorial } from "../tutorial/useTutorial";
import { passosDashboard } from "../tutorial/passos";
import type { AtendimentoResponse } from "../tipos";

export function Dashboard() {
  const queryClient = useQueryClient();
  const { abrirMenu } = useLayout();
  const { iniciar } = useTutorial();
  useAutoTutorial(passosDashboard, "dashboard");
  const [buscaAtivos, setBuscaAtivos] = useState("");
  const [buscaFila, setBuscaFila] = useState("");

  const { data: resumo } = useQuery({
    queryKey: ["dashboard", "resumo"],
    queryFn: endpoints.resumoDashboard,
    refetchInterval: 10_000,
  });

  const { data: emFila = [] } = useQuery({
    queryKey: ["atendimentos", "NA_FILA"],
    queryFn: () => endpoints.listarAtendimentos({ status: "NA_FILA" }),
    refetchInterval: 10_000,
  });

  const { data: emAtendimento = [] } = useQuery({
    queryKey: ["atendimentos", "EM_ATENDIMENTO"],
    queryFn: () => endpoints.listarAtendimentos({ status: "EM_ATENDIMENTO" }),
    refetchInterval: 10_000,
  });

  const finalizarMutation = useMutation({
    mutationFn: (id: string) => endpoints.finalizarAtendimento(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["atendimentos"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard", "resumo"] });
      queryClient.invalidateQueries({ queryKey: ["atendentes"] });
    },
  });

  const ativosFiltrados = useMemo(
    () => filtrarPorNome(emAtendimento, buscaAtivos),
    [emAtendimento, buscaAtivos]
  );
  const filaFiltrada = useMemo(
    () => filtrarPorNome(emFila, buscaFila),
    [emFila, buscaFila]
  );

  const paginacaoAtivos = usePaginacao(ativosFiltrados, 5);
  const paginacaoFila = usePaginacao(filaFiltrada, 5);

  return (
    <div className="flex-1 flex flex-col overflow-y-auto">
      <Header
        titulo="Dashboard de Atendimentos"
        subtitulo="Monitoramento em tempo real da central de relacionamento"
        icone={LayoutDashboard}
        cor="azul"
        onAbrirMenu={abrirMenu}
        onAjuda={() => iniciar(passosDashboard, "dashboard")}
      />

      <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] w-full mx-auto">
        <section data-tutorial="dashboard-kpis">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <CardKPI
              titulo="Em atendimento"
              valor={resumo?.totalEmAtendimento ?? 0}
              icone={Headphones}
              cor="azul"
            />
            <CardKPI
              titulo="Na fila"
              valor={resumo?.totalNaFila ?? 0}
              icone={Clock}
              cor="ambar"
              hint={
                (resumo?.totalNaFila ?? 0) > 0
                  ? "Aguardando atendente livre"
                  : "Fila vazia"
              }
            />
            <CardKPI
              titulo="Finalizados hoje"
              valor={resumo?.totalFinalizadosHoje ?? 0}
              icone={CheckCircle2}
              cor="verde"
            />
            <CardKPI
              titulo="Tempo medio atendimento"
              valor={formatarDuracao(resumo?.tempoMedioAtendimentoSegundos ?? null)}
              icone={Timer}
              cor="violeta"
              hint={`Espera media: ${formatarDuracao(
                resumo?.tempoMedioEsperaSegundos ?? null
              )}`}
            />
          </div>
        </section>

        <section data-tutorial="dashboard-times">
          <div className="flex items-baseline justify-between mb-3">
            <h2 className="section-title">Performance por time</h2>
            <span className="text-xs text-ink-500">
              Ocupacao atual de cada equipe
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {resumo?.times.map((t) => (
              <CardTime key={t.time} resumo={t} />
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2" data-tutorial="dashboard-ativos">
            <Card>
              <CardHeader
                titulo="Atendimentos ativos"
                subtitulo="Clientes sendo atendidos neste momento"
                contador={`${ativosFiltrados.length} / ${emAtendimento.length}`}
              />
              <div className="mb-4">
                <CampoBusca
                  valor={buscaAtivos}
                  onAlterar={setBuscaAtivos}
                  placeholder="Buscar cliente..."
                />
              </div>
              <TabelaAtendimentos
                atendimentos={paginacaoAtivos.itensPagina}
                onFinalizar={(id) => finalizarMutation.mutate(id)}
                tituloVazio={
                  buscaAtivos
                    ? "Nenhum cliente encontrado"
                    : "Nenhum atendimento ativo"
                }
                descricaoVazio={
                  buscaAtivos
                    ? "Tente outro termo de busca."
                    : "Quando um cliente for atribuido a um atendente aparecera aqui."
                }
              />
              <div className="-mx-5 -mb-5">
                <Paginator
                  paginaAtual={paginacaoAtivos.paginaAtual}
                  totalPaginas={paginacaoAtivos.totalPaginas}
                  totalItens={paginacaoAtivos.totalItens}
                  indicePrimeiro={paginacaoAtivos.indicePrimeiro}
                  indiceUltimo={paginacaoAtivos.indiceUltimo}
                  tamanhoPagina={paginacaoAtivos.tamanhoPagina}
                  onIrPara={paginacaoAtivos.irPara}
                  onProxima={paginacaoAtivos.proxima}
                  onAnterior={paginacaoAtivos.anterior}
                  onTamanhoPagina={paginacaoAtivos.setTamanhoPagina}
                />
              </div>
            </Card>
          </div>

          <div data-tutorial="dashboard-fila"><Card>
            <CardHeader
              titulo="Fila de espera"
              subtitulo="Clientes aguardando atendimento"
              contador={`${filaFiltrada.length} / ${emFila.length}`}
            />
            <div className="mb-4">
              <CampoBusca
                valor={buscaFila}
                onAlterar={setBuscaFila}
                placeholder="Buscar cliente..."
              />
            </div>
            <TabelaAtendimentos
              atendimentos={paginacaoFila.itensPagina}
              mostrarAcao={false}
              tituloVazio={buscaFila ? "Nenhum cliente na busca" : "Fila vazia!"}
              descricaoVazio={
                buscaFila
                  ? "Tente outro termo."
                  : "Todos os clientes estao sendo atendidos."
              }
            />
            <div className="-mx-5 -mb-5">
              <Paginator
                paginaAtual={paginacaoFila.paginaAtual}
                totalPaginas={paginacaoFila.totalPaginas}
                totalItens={paginacaoFila.totalItens}
                indicePrimeiro={paginacaoFila.indicePrimeiro}
                indiceUltimo={paginacaoFila.indiceUltimo}
                tamanhoPagina={paginacaoFila.tamanhoPagina}
                onIrPara={paginacaoFila.irPara}
                onProxima={paginacaoFila.proxima}
                onAnterior={paginacaoFila.anterior}
                onTamanhoPagina={paginacaoFila.setTamanhoPagina}
              />
            </div>
          </Card></div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div data-tutorial="dashboard-form"><FormularioNovoAtendimento /></div>
          <div data-tutorial="dashboard-simulador"><SimuladorLote /></div>
        </section>
      </div>
    </div>
  );
}

function filtrarPorNome(
  lista: AtendimentoResponse[],
  termo: string
): AtendimentoResponse[] {
  const t = termo.trim().toLowerCase();
  if (!t) return lista;
  return lista.filter((a) => a.clienteNome.toLowerCase().includes(t));
}
