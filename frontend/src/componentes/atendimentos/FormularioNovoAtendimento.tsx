import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, AlertCircle, CheckCircle2, Clock } from "lucide-react";
import { endpoints, type NovoAtendimentoPayload } from "../../api/endpoints";
import type { AssuntoAtendimento } from "../../tipos";
import { Card, CardHeader } from "../ui/Card";
import { Button } from "../ui/Button";
import { Campo, Input, Select, Textarea } from "../ui/Campo";
import { InputDocumento } from "../ui/InputDocumento";
import { apenasNumeros } from "../../utils/documento";

export function FormularioNovoAtendimento() {
  const queryClient = useQueryClient();
  const [clienteNome, setClienteNome] = useState("");
  const [clienteDocumento, setClienteDocumento] = useState("");
  const [documentoValido, setDocumentoValido] = useState(true);
  const [assunto, setAssunto] = useState<AssuntoAtendimento>("PROBLEMA_CARTAO");
  const [descricao, setDescricao] = useState("");
  const [feedback, setFeedback] = useState<
    { tipo: "sucesso" | "fila" | "erro"; texto: string } | null
  >(null);

  const { data: assuntos } = useQuery({
    queryKey: ["assuntos"],
    queryFn: endpoints.listarAssuntos,
    staleTime: 60_000,
  });

  const mutation = useMutation({
    mutationFn: (payload: NovoAtendimentoPayload) => endpoints.criarAtendimento(payload),
    onSuccess: (data) => {
      if (data.status === "EM_ATENDIMENTO") {
        setFeedback({
          tipo: "sucesso",
          texto: `Atendimento atribuido a ${data.atendenteNome}.`,
        });
      } else {
        setFeedback({
          tipo: "fila",
          texto: "Todos atendentes ocupados - atendimento entrou na fila.",
        });
      }
      setClienteNome("");
      setClienteDocumento("");
      setDocumentoValido(true);
      setDescricao("");
      queryClient.invalidateQueries({ queryKey: ["atendimentos"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard", "resumo"] });
      queryClient.invalidateQueries({ queryKey: ["atendentes"] });
    },
    onError: (err: Error) => setFeedback({ tipo: "erro", texto: err.message }),
  });

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!documentoValido) {
      setFeedback({ tipo: "erro", texto: "Corrija o documento antes de enviar." });
      return;
    }
    setFeedback(null);
    mutation.mutate({
      clienteNome: clienteNome.trim(),
      clienteDocumento: clienteDocumento ? apenasNumeros(clienteDocumento) : undefined,
      assunto,
      descricao: descricao.trim() || undefined,
    });
  };

  return (
    <Card>
      <form onSubmit={enviar} className="space-y-4">
        <CardHeader
          titulo="Novo atendimento"
          subtitulo="Simule a entrada de um cliente na central."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Campo rotulo="Cliente" obrigatorio>
            <Input
              value={clienteNome}
              onChange={(e) => setClienteNome(e.target.value)}
              required
              maxLength={150}
              placeholder="Nome completo do cliente"
            />
          </Campo>
          <Campo rotulo="Documento">
            <InputDocumento
              value={clienteDocumento}
              onChange={(mascarado) => setClienteDocumento(mascarado)}
              onValidacao={(valido) => setDocumentoValido(valido)}
            />
          </Campo>
        </div>

        <Campo rotulo="Assunto" obrigatorio>
          <Select
            value={assunto}
            onChange={(e) => setAssunto(e.target.value as AssuntoAtendimento)}
          >
            {(assuntos ?? []).map((a) => (
              <option key={a.codigo} value={a.codigo}>
                {a.descricao} — {a.timeDescricao}
              </option>
            ))}
          </Select>
        </Campo>

        <Campo rotulo="Descricao" hint="Detalhes adicionais sobre o atendimento (opcional)">
          <Textarea
            rows={3}
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            maxLength={500}
            placeholder="Ex: Cliente relata que o cartao nao esta sendo reconhecido na maquininha..."
          />
        </Campo>

        {feedback && <MensagemFeedback feedback={feedback} />}

        <div className="flex items-center justify-end pt-2 border-t border-ink-100">
          <Button
            type="submit"
            carregando={mutation.isPending}
            disabled={!documentoValido}
            iconeEsquerda={<Plus size={15} />}
          >
            Registrar atendimento
          </Button>
        </div>
      </form>
    </Card>
  );
}

function MensagemFeedback({
  feedback,
}: {
  feedback: { tipo: "sucesso" | "fila" | "erro"; texto: string };
}) {
  const cfg = {
    sucesso: {
      classe: "bg-emerald-50 border-emerald-200 text-emerald-800",
      icone: <CheckCircle2 size={16} className="text-emerald-600" />,
    },
    fila: {
      classe: "bg-amber-50 border-amber-200 text-amber-800",
      icone: <Clock size={16} className="text-amber-600" />,
    },
    erro: {
      classe: "bg-rose-50 border-rose-200 text-rose-800",
      icone: <AlertCircle size={16} className="text-rose-600" />,
    },
  }[feedback.tipo];

  return (
    <div
      className={`flex items-start gap-2.5 text-sm border rounded-lg px-3 py-2.5 ${cfg.classe} animate-fade-in`}
    >
      <span className="mt-0.5">{cfg.icone}</span>
      <span className="font-medium">{feedback.texto}</span>
    </div>
  );
}
