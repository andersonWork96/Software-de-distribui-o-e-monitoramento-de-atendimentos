import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Users, UserCheck, Activity, UsersRound } from "lucide-react";
import { Header } from "../componentes/layout/Header";
import { useLayout } from "../componentes/layout/Layout";
import { TabelaAtendentes } from "../componentes/atendentes/TabelaAtendentes";
import { FormularioNovoAtendente } from "../componentes/atendentes/FormularioNovoAtendente";
import { CardKPI } from "../componentes/ui/CardKPI";
import { Card, CardHeader } from "../componentes/ui/Card";
import { CampoBusca } from "../componentes/ui/CampoBusca";
import { Paginator } from "../componentes/ui/Paginator";
import { Select } from "../componentes/ui/Campo";
import { endpoints } from "../api/endpoints";
import { usePaginacao } from "../hooks/usePaginacao";
import { useAutoTutorial, useTutorial } from "../tutorial/useTutorial";
import { passosAtendentes } from "../tutorial/passos";
import type { TipoTime } from "../tipos";

export function Atendentes() {
  const { abrirMenu } = useLayout();
  const { iniciar } = useTutorial();
  useAutoTutorial(passosAtendentes, "atendentes");
  const [busca, setBusca] = useState("");
  const [filtroTime, setFiltroTime] = useState<"" | TipoTime>("");

  const { data = [] } = useQuery({
    queryKey: ["atendentes"],
    queryFn: endpoints.listarAtendentes,
    refetchInterval: 10_000,
  });

  const stats = useMemo(() => {
    const total = data.length;
    const ativos = data.filter((a) => a.ativo).length;
    const ocupacaoTotal = data.reduce((s, a) => s + a.atendimentosAtivos, 0);
    const capacidadeTotal = data
      .filter((a) => a.ativo)
      .reduce((s, a) => s + a.capacidadeMaxima, 0);
    const pct = capacidadeTotal === 0 ? 0 : (ocupacaoTotal / capacidadeTotal) * 100;
    return { total, ativos, ocupacao: Math.round(pct) };
  }, [data]);

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return data.filter((a) => {
      if (filtroTime && a.time !== filtroTime) return false;
      if (termo && !a.nome.toLowerCase().includes(termo)) return false;
      return true;
    });
  }, [data, busca, filtroTime]);

  const paginacao = usePaginacao(filtrados, 5);

  return (
    <div className="flex-1 flex flex-col overflow-y-auto">
      <Header
        titulo="Atendentes"
        subtitulo="Cadastro e status das equipes"
        icone={UsersRound}
        cor="verde"
        onAbrirMenu={abrirMenu}
        onAjuda={() => iniciar(passosAtendentes, "atendentes")}
      />
      <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] w-full mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" data-tutorial="atendentes-kpis">
          <CardKPI
            titulo="Total de atendentes"
            valor={stats.total}
            icone={Users}
            cor="azul"
          />
          <CardKPI
            titulo="Ativos agora"
            valor={stats.ativos}
            icone={UserCheck}
            cor="verde"
          />
          <CardKPI
            titulo="Ocupacao geral"
            valor={`${stats.ocupacao}%`}
            icone={Activity}
            cor="violeta"
            hint="Vagas ocupadas / capacidade total"
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2" data-tutorial="atendentes-tabela">
            <Card padding="md">
              <CardHeader
                titulo="Todos os atendentes"
                subtitulo={`Exibindo ${filtrados.length} de ${data.length} cadastrados`}
              />
              <div className="flex flex-col sm:flex-row gap-2 mb-4 pb-4 border-b border-ink-100">
                <CampoBusca
                  valor={busca}
                  onAlterar={setBusca}
                  placeholder="Buscar atendente por nome..."
                  className="flex-1"
                />
                <Select
                  value={filtroTime}
                  onChange={(e) => setFiltroTime(e.target.value as "" | TipoTime)}
                  className="w-full sm:w-48"
                >
                  <option value="">Todos os times</option>
                  <option value="CARTOES">Time Cartoes</option>
                  <option value="EMPRESTIMOS">Time Emprestimos</option>
                  <option value="OUTROS">Time Outros</option>
                </Select>
              </div>

              <TabelaAtendentes atendentes={paginacao.itensPagina} />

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
          <div data-tutorial="atendentes-form">
            <FormularioNovoAtendente />
          </div>
        </div>
      </div>
    </div>
  );
}
