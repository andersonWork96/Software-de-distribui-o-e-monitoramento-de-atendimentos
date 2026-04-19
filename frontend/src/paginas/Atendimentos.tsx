import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Headphones, Clock, CheckCircle2, Layers, MessagesSquare } from "lucide-react";
import { Header } from "../componentes/layout/Header";
import { useLayout } from "../componentes/layout/Layout";
import { TabelaAtendimentos } from "../componentes/dashboard/TabelaAtendimentos";
import { FormularioNovoAtendimento } from "../componentes/atendimentos/FormularioNovoAtendimento";
import { Card, CardHeader } from "../componentes/ui/Card";
import { CardKPI } from "../componentes/ui/CardKPI";
import { CampoBusca } from "../componentes/ui/CampoBusca";
import { Paginator } from "../componentes/ui/Paginator";
import { FiltroPills } from "../componentes/ui/FiltroPills";
import { Select } from "../componentes/ui/Campo";
import { endpoints } from "../api/endpoints";
import { usePaginacao } from "../hooks/usePaginacao";
import { useAutoTutorial, useTutorial } from "../tutorial/useTutorial";
import { passosAtendimentos } from "../tutorial/passos";
import type { StatusAtendimento, TipoTime } from "../tipos";

type FiltroStatus = "TODOS" | StatusAtendimento;

export function Atendimentos() {
  const queryClient = useQueryClient();
  const { abrirMenu } = useLayout();
  const { iniciar } = useTutorial();
  useAutoTutorial(passosAtendimentos, "atendimentos");
  const [filtroStatus, setFiltroStatus] = useState<FiltroStatus>("TODOS");
  const [time, setTime] = useState<"" | TipoTime>("");
  const [busca, setBusca] = useState("");

  const { data = [] } = useQuery({
    queryKey: ["atendimentos", "todos"],
    queryFn: () => endpoints.listarAtendimentos(),
    refetchInterval: 10_000,
  });

  const finalizar = useMutation({
    mutationFn: (id: string) => endpoints.finalizarAtendimento(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["atendimentos"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard", "resumo"] });
      queryClient.invalidateQueries({ queryKey: ["atendentes"] });
    },
  });

  const contadores = useMemo(() => {
    const base = { TODOS: data.length, NA_FILA: 0, EM_ATENDIMENTO: 0, FINALIZADO: 0 };
    for (const a of data) base[a.status]++;
    return base;
  }, [data]);

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return data.filter((a) => {
      if (filtroStatus !== "TODOS" && a.status !== filtroStatus) return false;
      if (time && a.time !== time) return false;
      if (termo && !a.clienteNome.toLowerCase().includes(termo)) return false;
      return true;
    });
  }, [data, filtroStatus, time, busca]);

  const paginacao = usePaginacao(filtrados, 5);

  return (
    <div className="flex-1 flex flex-col overflow-y-auto">
      <Header
        titulo="Atendimentos"
        subtitulo="Historico completo com filtros por status, time e cliente"
        icone={MessagesSquare}
        cor="violeta"
        onAbrirMenu={abrirMenu}
        onAjuda={() => iniciar(passosAtendimentos, "atendimentos")}
      />
      <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] w-full mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" data-tutorial="atendimentos-kpis">
          <CardKPI titulo="Total" valor={contadores.TODOS} icone={Layers} cor="azul" />
          <CardKPI
            titulo="Em atendimento"
            valor={contadores.EM_ATENDIMENTO}
            icone={Headphones}
            cor="violeta"
          />
          <CardKPI titulo="Na fila" valor={contadores.NA_FILA} icone={Clock} cor="ambar" />
          <CardKPI
            titulo="Finalizados"
            valor={contadores.FINALIZADO}
            icone={CheckCircle2}
            cor="verde"
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-4">
            <Card>
              <CardHeader
                titulo="Todos os atendimentos"
                subtitulo={`Exibindo ${filtrados.length} de ${data.length} registros`}
              />

              <div className="space-y-3 mb-4 pb-4 border-b border-ink-100">
                <div data-tutorial="atendimentos-pills">
                <FiltroPills<FiltroStatus>
                  selecionado={filtroStatus}
                  onSelecionar={setFiltroStatus}
                  opcoes={[
                    {
                      valor: "TODOS",
                      label: "Todos",
                      icone: Layers,
                      contador: contadores.TODOS,
                    },
                    {
                      valor: "EM_ATENDIMENTO",
                      label: "Em atendimento",
                      labelCurto: "Ativos",
                      icone: Headphones,
                      contador: contadores.EM_ATENDIMENTO,
                    },
                    {
                      valor: "NA_FILA",
                      label: "Na fila",
                      labelCurto: "Fila",
                      icone: Clock,
                      contador: contadores.NA_FILA,
                    },
                    {
                      valor: "FINALIZADO",
                      label: "Finalizados",
                      labelCurto: "Finalizados",
                      icone: CheckCircle2,
                      contador: contadores.FINALIZADO,
                    },
                  ]}
                />
                </div>
                <div className="flex flex-col sm:flex-row gap-2" data-tutorial="atendimentos-busca">
                  <CampoBusca
                    valor={busca}
                    onAlterar={setBusca}
                    placeholder="Buscar cliente por nome..."
                    className="flex-1"
                  />
                  <Select
                    value={time}
                    onChange={(e) => setTime(e.target.value as "" | TipoTime)}
                    className="w-full sm:w-48"
                  >
                    <option value="">Todos os times</option>
                    <option value="CARTOES">Time Cartoes</option>
                    <option value="EMPRESTIMOS">Time Emprestimos</option>
                    <option value="OUTROS">Time Outros</option>
                  </Select>
                </div>
              </div>

              <TabelaAtendimentos
                atendimentos={paginacao.itensPagina}
                onFinalizar={(id) => finalizar.mutate(id)}
                tituloVazio={
                  busca || time || filtroStatus !== "TODOS"
                    ? "Nenhum resultado para os filtros aplicados"
                    : "Nenhum atendimento registrado"
                }
                descricaoVazio={
                  busca || time || filtroStatus !== "TODOS"
                    ? "Ajuste os filtros acima ou limpe a busca."
                    : "Use o formulario ao lado para simular um novo atendimento."
                }
              />
              <div className="-mx-5 -mb-5">
                <Paginator
                  paginaAtual={paginacao.paginaAtual}
                  totalPaginas={paginacao.totalPaginas}
                  totalItens={paginacao.totalItens}
                  indicePrimeiro={paginacao.indicePrimeiro}
                  indiceUltimo={paginacao.indiceUltimo}
                  tamanhoPagina={paginacao.tamanhoPagina}
                  onIrPara={paginacao.irPara}
                  onProxima={paginacao.proxima}
                  onAnterior={paginacao.anterior}
                  onTamanhoPagina={paginacao.setTamanhoPagina}
                />
              </div>
            </Card>
          </div>
          <div data-tutorial="atendimentos-form">
            <FormularioNovoAtendimento />
          </div>
        </div>
      </div>
    </div>
  );
}
