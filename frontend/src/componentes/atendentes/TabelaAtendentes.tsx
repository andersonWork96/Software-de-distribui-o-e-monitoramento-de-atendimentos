import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Power, UserX } from "lucide-react";
import { endpoints } from "../../api/endpoints";
import { BadgeTime } from "../ui/Badge";
import { Button } from "../ui/Button";
import { BarraProgresso } from "../ui/BarraProgresso";
import { EstadoVazio } from "../ui/EstadoVazio";
import type { AtendenteResponse } from "../../tipos";

interface Props {
  atendentes: AtendenteResponse[];
  tituloVazio?: string;
  descricaoVazio?: string;
}

export function TabelaAtendentes({
  atendentes,
  tituloVazio = "Nenhum atendente encontrado",
  descricaoVazio = "Ajuste a busca ou cadastre um novo atendente.",
}: Props) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ id, ativo }: { id: string; ativo: boolean }) =>
      endpoints.alterarStatusAtendente(id, ativo),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["atendentes"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard", "resumo"] });
    },
  });

  if (atendentes.length === 0) {
    return <EstadoVazio icone={UserX} titulo={tituloVazio} descricao={descricaoVazio} />;
  }

  return (
    <div className="overflow-x-auto -mx-5">
      <table className="w-full text-sm">
        <thead>
          <tr className="table-head">
            <th className="py-3 px-5">Nome</th>
            <th className="py-3 px-5">Time</th>
            <th className="py-3 px-5 w-64">Carga atual</th>
            <th className="py-3 px-5">Status</th>
            <th className="py-3 px-5 text-right">Acao</th>
          </tr>
        </thead>
        <tbody>
          {atendentes.map((a) => (
            <tr key={a.id} className="table-row animate-fade-in">
              <td className="py-3 px-5">
                <div className="flex items-center gap-3">
                  <Avatar nome={a.nome} />
                  <div className="font-semibold text-ink-800">{a.nome}</div>
                </div>
              </td>
              <td className="py-3 px-5">
                <BadgeTime time={a.time} />
              </td>
              <td className="py-3 px-5">
                <div className="flex items-center gap-3">
                  <BarraProgresso
                    valor={a.atendimentosAtivos}
                    max={a.capacidadeMaxima}
                    corAutomatica
                    tamanho="sm"
                    className="max-w-[120px]"
                  />
                  <span className="text-xs font-semibold text-ink-700 tabular-nums shrink-0">
                    {a.atendimentosAtivos}/{a.capacidadeMaxima}
                  </span>
                </div>
              </td>
              <td className="py-3 px-5">
                <span
                  className={
                    a.ativo
                      ? "badge bg-emerald-50 text-emerald-700 ring-emerald-200"
                      : "badge bg-ink-100 text-ink-500 ring-ink-200"
                  }
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      a.ativo ? "bg-emerald-500" : "bg-ink-300"
                    }`}
                  />
                  {a.ativo ? "Ativo" : "Inativo"}
                </span>
              </td>
              <td className="py-3 px-5 text-right">
                <Button
                  variant={a.ativo ? "secondary" : "primary"}
                  size="sm"
                  iconeEsquerda={<Power size={13} />}
                  onClick={() => mutation.mutate({ id: a.id, ativo: !a.ativo })}
                  disabled={mutation.isPending}
                >
                  {a.ativo ? "Desativar" : "Ativar"}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Avatar({ nome }: { nome: string }) {
  const iniciais = nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
  const cores = [
    "bg-flowpay-100 text-flowpay-700",
    "bg-violet-100 text-violet-700",
    "bg-sky-100 text-sky-700",
    "bg-amber-100 text-amber-700",
    "bg-emerald-100 text-emerald-700",
    "bg-rose-100 text-rose-700",
  ];
  const hash = Array.from(nome).reduce((s, c) => s + c.charCodeAt(0), 0);
  const cor = cores[hash % cores.length];
  return (
    <div
      className={`w-8 h-8 ${cor} rounded-full flex items-center justify-center font-semibold text-xs shrink-0 ring-2 ring-white`}
    >
      {iniciais || "?"}
    </div>
  );
}
