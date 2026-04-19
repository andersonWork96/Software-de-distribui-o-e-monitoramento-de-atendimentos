import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UserPlus, AlertCircle } from "lucide-react";
import { endpoints, type NovoAtendentePayload } from "../../api/endpoints";
import type { TipoTime } from "../../tipos";
import { Card, CardHeader } from "../ui/Card";
import { Button } from "../ui/Button";
import { Campo, Input, Select } from "../ui/Campo";

const times: { value: TipoTime; label: string }[] = [
  { value: "CARTOES", label: "Time Cartoes" },
  { value: "EMPRESTIMOS", label: "Time Emprestimos" },
  { value: "OUTROS", label: "Time Outros Assuntos" },
];

export function FormularioNovoAtendente() {
  const queryClient = useQueryClient();
  const [nome, setNome] = useState("");
  const [time, setTime] = useState<TipoTime>("CARTOES");

  const mutation = useMutation({
    mutationFn: (payload: NovoAtendentePayload) => endpoints.criarAtendente(payload),
    onSuccess: () => {
      setNome("");
      queryClient.invalidateQueries({ queryKey: ["atendentes"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard", "resumo"] });
    },
  });

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({ nome: nome.trim(), time });
  };

  return (
    <Card>
      <form onSubmit={enviar} className="space-y-4">
        <CardHeader
          titulo="Novo atendente"
          subtitulo="Adicione um atendente a um dos times."
        />

        <Campo rotulo="Nome completo" obrigatorio>
          <Input
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            maxLength={120}
            placeholder="Ex: Gabriel Santos"
          />
        </Campo>

        <Campo rotulo="Time" obrigatorio hint="O time define quais assuntos este atendente atende.">
          <Select value={time} onChange={(e) => setTime(e.target.value as TipoTime)}>
            {times.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </Select>
        </Campo>

        {mutation.isError && (
          <div className="flex items-start gap-2 text-sm bg-rose-50 border border-rose-200 text-rose-800 rounded-lg px-3 py-2.5">
            <AlertCircle size={16} className="text-rose-600 mt-0.5 shrink-0" />
            <span className="font-medium">{(mutation.error as Error).message}</span>
          </div>
        )}

        <div className="flex justify-end pt-2 border-t border-ink-100">
          <Button
            type="submit"
            carregando={mutation.isPending}
            iconeEsquerda={<UserPlus size={15} />}
          >
            Cadastrar atendente
          </Button>
        </div>
      </form>
    </Card>
  );
}
