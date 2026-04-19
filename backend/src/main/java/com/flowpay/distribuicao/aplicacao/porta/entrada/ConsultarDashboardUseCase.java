package com.flowpay.distribuicao.aplicacao.porta.entrada;

import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;

import java.time.Instant;
import java.util.List;

public interface ConsultarDashboardUseCase {

    Resumo obterResumo();

    record Resumo(
            long totalEmAtendimento,
            long totalNaFila,
            long totalFinalizadosHoje,
            Double tempoMedioEsperaSegundos,
            Double tempoMedioAtendimentoSegundos,
            List<ResumoTime> times,
            Instant geradoEm
    ) {
    }

    record ResumoTime(
            TipoTime time,
            int totalAtendentes,
            int atendentesAtivos,
            int capacidadeTotal,
            int emAtendimento,
            int naFila,
            double percentualOcupacao
    ) {
    }
}
