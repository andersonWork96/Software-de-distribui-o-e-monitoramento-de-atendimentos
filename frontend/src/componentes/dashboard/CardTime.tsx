import { Users, Activity, Clock3, CreditCard, HandCoins, MessagesSquare } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import clsx from "clsx";
import type { ResumoTimeResponse, TipoTime } from "../../tipos";
import { Card } from "../ui/Card";
import { BarraProgresso } from "../ui/BarraProgresso";

interface Props {
  resumo: ResumoTimeResponse;
}

const estiloTime: Record<TipoTime, { icone: LucideIcon; gradiente: string; cor: string }> = {
  CARTOES: {
    icone: CreditCard,
    gradiente: "from-violet-500 to-fuchsia-500",
    cor: "text-violet-600 bg-violet-50",
  },
  EMPRESTIMOS: {
    icone: HandCoins,
    gradiente: "from-sky-500 to-cyan-500",
    cor: "text-sky-600 bg-sky-50",
  },
  OUTROS: {
    icone: MessagesSquare,
    gradiente: "from-ink-500 to-ink-700",
    cor: "text-ink-600 bg-ink-100",
  },
};

export function CardTime({ resumo }: Props) {
  const e = estiloTime[resumo.time];
  const Icone = e.icone;
  const vagasLivres = Math.max(0, resumo.capacidadeTotal - resumo.emAtendimento);
  const saturado = vagasLivres === 0 && resumo.capacidadeTotal > 0;

  return (
    <Card className="relative overflow-hidden" interactive>
      <div
        className={clsx("absolute top-0 left-0 right-0 h-1 bg-gradient-to-r", e.gradiente)}
      />
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={clsx("w-10 h-10 rounded-xl flex items-center justify-center", e.cor)}>
            <Icone size={18} strokeWidth={2.2} />
          </div>
          <div>
            <div className="text-sm font-semibold text-ink-800">{resumo.timeDescricao}</div>
            <div className="text-[11px] text-ink-500">
              {resumo.atendentesAtivos} atendente{resumo.atendentesAtivos !== 1 && "s"}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-ink-900 tabular-nums">
            {resumo.percentualOcupacao.toFixed(0)}
            <span className="text-sm text-ink-400">%</span>
          </div>
          <div className="text-[10px] uppercase tracking-wider text-ink-400">Ocupacao</div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-baseline justify-between mb-2">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-ink-900 tabular-nums">
              {resumo.emAtendimento}
            </span>
            <span className="text-sm text-ink-400">/ {resumo.capacidadeTotal} vagas</span>
          </div>
          <span
            className={clsx(
              "text-[11px] font-semibold tabular-nums px-2 py-0.5 rounded-full",
              saturado
                ? "bg-rose-100 text-rose-700"
                : vagasLivres <= 2
                ? "bg-amber-100 text-amber-700"
                : "bg-emerald-100 text-emerald-700"
            )}
          >
            {saturado ? "Saturado — enfileirando" : `${vagasLivres} vaga${vagasLivres !== 1 ? "s" : ""} livre${vagasLivres !== 1 ? "s" : ""}`}
          </span>
        </div>
        <BarraProgresso
          valor={resumo.percentualOcupacao}
          corAutomatica
          tamanho="md"
        />
      </div>

      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-ink-100">
        <Item icone={Users} label="Total" valor={resumo.totalAtendentes} />
        <Item icone={Activity} label="Ativos" valor={resumo.atendentesAtivos} />
        <Item
          icone={Clock3}
          label="Na fila"
          valor={resumo.naFila}
          destaque={resumo.naFila > 0}
        />
      </div>
    </Card>
  );
}

function Item({
  icone: Icone,
  label,
  valor,
  destaque,
}: {
  icone: LucideIcon;
  label: string;
  valor: number;
  destaque?: boolean;
}) {
  return (
    <div className="flex flex-col items-center">
      <Icone
        size={13}
        className={destaque ? "text-amber-500" : "text-ink-400"}
        strokeWidth={2.2}
      />
      <div
        className={clsx(
          "text-lg font-semibold tabular-nums mt-0.5",
          destaque ? "text-amber-600" : "text-ink-800"
        )}
      >
        {valor}
      </div>
      <div className="text-[10px] uppercase tracking-wide text-ink-500 font-medium">
        {label}
      </div>
    </div>
  );
}
