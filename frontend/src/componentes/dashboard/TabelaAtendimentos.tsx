import { CheckCircle2, Inbox } from "lucide-react";
import type { AtendimentoResponse } from "../../tipos";
import { BadgeStatus, BadgeTime } from "../ui/Badge";
import { Button } from "../ui/Button";
import { EstadoVazio } from "../ui/EstadoVazio";
import { formatarDataHora } from "../../hooks/useFormatadores";

interface Props {
  atendimentos: AtendimentoResponse[];
  onFinalizar?: (id: string) => void;
  mostrarAcao?: boolean;
  tituloVazio?: string;
  descricaoVazio?: string;
}

export function TabelaAtendimentos({
  atendimentos,
  onFinalizar,
  mostrarAcao = true,
  tituloVazio = "Nenhum atendimento",
  descricaoVazio = "Quando clientes entrarem na central eles aparecerao aqui.",
}: Props) {
  if (atendimentos.length === 0) {
    return <EstadoVazio icone={Inbox} titulo={tituloVazio} descricao={descricaoVazio} />;
  }

  return (
    <div className="overflow-x-auto -mx-5 -mb-5">
      <table className="w-full text-sm">
        <thead>
          <tr className="table-head">
            <th className="py-3 px-5">Cliente</th>
            <th className="py-3 px-5">Assunto</th>
            <th className="py-3 px-5">Time</th>
            <th className="py-3 px-5">Atendente</th>
            <th className="py-3 px-5">Status</th>
            <th className="py-3 px-5">Criado em</th>
            {mostrarAcao && <th className="py-3 px-5 text-right">Acao</th>}
          </tr>
        </thead>
        <tbody>
          {atendimentos.map((a) => (
            <tr key={a.id} className="table-row animate-fade-in">
              <td className="py-3 px-5">
                <div className="flex items-center gap-3">
                  <Avatar nome={a.clienteNome} />
                  <div className="min-w-0">
                    <div className="font-semibold text-ink-800 truncate">
                      {a.clienteNome}
                    </div>
                    {a.clienteDocumento && (
                      <div className="text-xs text-ink-400">{a.clienteDocumento}</div>
                    )}
                  </div>
                </div>
              </td>
              <td className="py-3 px-5 text-ink-700">{a.assuntoDescricao}</td>
              <td className="py-3 px-5"><BadgeTime time={a.time} /></td>
              <td className="py-3 px-5 text-ink-700">
                {a.atendenteNome ? (
                  <span className="inline-flex items-center gap-2">
                    <Avatar nome={a.atendenteNome} tamanho="sm" />
                    {a.atendenteNome}
                  </span>
                ) : (
                  <span className="text-ink-400">—</span>
                )}
              </td>
              <td className="py-3 px-5"><BadgeStatus status={a.status} /></td>
              <td className="py-3 px-5 text-ink-500 text-xs">
                {formatarDataHora(a.criadoEm)}
              </td>
              {mostrarAcao && (
                <td className="py-3 px-5 text-right">
                  {a.status === "EM_ATENDIMENTO" && onFinalizar && (
                    <Button
                      variant="secondary"
                      size="sm"
                      iconeEsquerda={<CheckCircle2 size={13} />}
                      onClick={() => onFinalizar(a.id)}
                    >
                      Finalizar
                    </Button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Avatar({ nome, tamanho = "md" }: { nome: string; tamanho?: "sm" | "md" }) {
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
  const size = tamanho === "sm" ? "w-6 h-6 text-[10px]" : "w-8 h-8 text-xs";

  return (
    <div
      className={`${size} ${cor} rounded-full flex items-center justify-center font-semibold shrink-0 ring-2 ring-white`}
    >
      {iniciais || "?"}
    </div>
  );
}
