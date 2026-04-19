package com.flowpay.distribuicao.infraestrutura.web.dto;

import com.flowpay.distribuicao.aplicacao.porta.entrada.ConsultarDashboardUseCase;

import java.time.Instant;
import java.util.List;

public record ResumoDashboardResponse(
        long totalEmAtendimento,
        long totalNaFila,
        long totalFinalizadosHoje,
        Double tempoMedioEsperaSegundos,
        Double tempoMedioAtendimentoSegundos,
        List<ResumoTimeResponse> times,
        Instant geradoEm
) {
    public record ResumoTimeResponse(
            String time,
            String timeDescricao,
            int totalAtendentes,
            int atendentesAtivos,
            int capacidadeTotal,
            int emAtendimento,
            int naFila,
            double percentualOcupacao
    ) {
    }

    public static ResumoDashboardResponse de(ConsultarDashboardUseCase.Resumo r) {
        List<ResumoTimeResponse> times = r.times().stream()
                .map(t -> new ResumoTimeResponse(
                        t.time().name(),
                        t.time().getDescricao(),
                        t.totalAtendentes(),
                        t.atendentesAtivos(),
                        t.capacidadeTotal(),
                        t.emAtendimento(),
                        t.naFila(),
                        t.percentualOcupacao()
                ))
                .toList();
        return new ResumoDashboardResponse(
                r.totalEmAtendimento(),
                r.totalNaFila(),
                r.totalFinalizadosHoje(),
                r.tempoMedioEsperaSegundos(),
                r.tempoMedioAtendimentoSegundos(),
                times,
                r.geradoEm()
        );
    }
}
