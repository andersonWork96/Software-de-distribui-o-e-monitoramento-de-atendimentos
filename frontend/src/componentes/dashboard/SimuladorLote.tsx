import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Zap, AlertCircle, CheckCircle2 } from "lucide-react";
import { Card, CardHeader } from "../ui/Card";
import { Button } from "../ui/Button";
import { Campo, Input, Select } from "../ui/Campo";
import { endpoints } from "../../api/endpoints";
import type { AssuntoAtendimento } from "../../tipos";

const NOMES = [
  "Lucas Almeida",
  "Mariana Silva",
  "Pedro Costa",
  "Julia Santos",
  "Rafael Oliveira",
  "Beatriz Ferreira",
  "Thiago Pereira",
  "Amanda Gomes",
  "Gustavo Lima",
  "Camila Martins",
  "Felipe Rodrigues",
  "Isabela Souza",
  "Matheus Carvalho",
  "Larissa Ribeiro",
  "Bruno Mendes",
];

const assuntoLabel: Record<AssuntoAtendimento, string> = {
  PROBLEMA_CARTAO: "Problemas com cartao",
  CONTRATACAO_EMPRESTIMO: "Contratacao de emprestimo",
  DUVIDA_GERAL: "Duvida geral (Outros)",
  RECLAMACAO: "Reclamacao (Outros)",
  OUTRO: "Outro (Outros)",
};

export function SimuladorLote() {
  const queryClient = useQueryClient();
  const [quantidade, setQuantidade] = useState(7);
  const [assunto, setAssunto] = useState<AssuntoAtendimento>("PROBLEMA_CARTAO");
  const [resultado, setResultado] = useState<
    { atribuidos: number; enfileirados: number } | null
  >(null);

  const mutation = useMutation({
    mutationFn: async ({
      qtd,
      assuntoEscolhido,
    }: {
      qtd: number;
      assuntoEscolhido: AssuntoAtendimento;
    }) => {
      let atribuidos = 0;
      let enfileirados = 0;
      for (let i = 0; i < qtd; i++) {
        const nome = NOMES[i % NOMES.length];
        const r = await endpoints.criarAtendimento({
          clienteNome: `${nome} ${i + 1}`,
          assunto: assuntoEscolhido,
        });
        if (r.status === "EM_ATENDIMENTO") atribuidos++;
        else enfileirados++;
      }
      return { atribuidos, enfileirados };
    },
    onSuccess: (r) => {
      setResultado(r);
      queryClient.invalidateQueries({ queryKey: ["atendimentos"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard", "resumo"] });
      queryClient.invalidateQueries({ queryKey: ["atendentes"] });
    },
    onError: () => setResultado(null),
  });

  const disparar = (e: React.FormEvent) => {
    e.preventDefault();
    setResultado(null);
    mutation.mutate({ qtd: quantidade, assuntoEscolhido: assunto });
  };

  return (
    <Card>
      <form onSubmit={disparar} className="space-y-4">
        <CardHeader
          titulo="Simulador em lote"
          subtitulo="Cria varios atendimentos de uma vez para demonstrar a fila"
        />

        <div className="flex items-start gap-2.5 text-xs bg-flowpay-50 border border-flowpay-200 text-flowpay-800 rounded-lg px-3 py-2.5">
          <AlertCircle size={14} className="text-flowpay-600 mt-0.5 shrink-0" />
          <div>
            <strong>Como funciona:</strong> cada time tem 2 atendentes × 3 slots = <b>6 vagas</b>.
            Ao criar o <b>7º atendimento</b> do mesmo time, ele entra em <b>fila</b>.
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Campo rotulo="Quantidade">
            <Input
              type="number"
              min={1}
              max={30}
              value={quantidade}
              onChange={(e) => setQuantidade(Number(e.target.value) || 1)}
            />
          </Campo>
          <Campo rotulo="Assunto">
            <Select
              value={assunto}
              onChange={(e) => setAssunto(e.target.value as AssuntoAtendimento)}
            >
              {(Object.keys(assuntoLabel) as AssuntoAtendimento[]).map((a) => (
                <option key={a} value={a}>
                  {assuntoLabel[a]}
                </option>
              ))}
            </Select>
          </Campo>
        </div>

        {resultado && (
          <div className="flex items-start gap-2.5 text-sm bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg px-3 py-2.5 animate-fade-in">
            <CheckCircle2 size={16} className="text-emerald-600 mt-0.5 shrink-0" />
            <span>
              <strong>{resultado.atribuidos}</strong> atendimento
              {resultado.atribuidos !== 1 ? "s" : ""} atribuido
              {resultado.atribuidos !== 1 ? "s" : ""} e{" "}
              <strong>{resultado.enfileirados}</strong> na fila.
            </span>
          </div>
        )}

        <div className="flex justify-end">
          <Button
            type="submit"
            variant="primary"
            carregando={mutation.isPending}
            iconeEsquerda={<Zap size={15} />}
          >
            {mutation.isPending ? `Criando ${quantidade}...` : `Disparar ${quantidade}`}
          </Button>
        </div>
      </form>
    </Card>
  );
}
