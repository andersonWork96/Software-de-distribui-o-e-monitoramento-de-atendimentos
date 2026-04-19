package com.flowpay.distribuicao.aplicacao.servico;

import com.flowpay.distribuicao.aplicacao.porta.entrada.ConsultarDashboardUseCase;
import com.flowpay.distribuicao.dominio.modelo.atendente.Atendente;
import com.flowpay.distribuicao.dominio.modelo.atendimento.Atendimento;
import com.flowpay.distribuicao.dominio.modelo.atendimento.StatusAtendimento;
import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;
import com.flowpay.distribuicao.dominio.repositorio.AtendenteRepositorio;
import com.flowpay.distribuicao.dominio.repositorio.AtendimentoRepositorio;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.function.ToLongFunction;
import java.util.stream.Collectors;

@Service
public class DashboardService implements ConsultarDashboardUseCase {

    private static final long JANELA_METRICAS_SEGUNDOS = 24L * 3600;

    private final AtendenteRepositorio atendenteRepositorio;
    private final AtendimentoRepositorio atendimentoRepositorio;

    public DashboardService(AtendenteRepositorio atendenteRepositorio,
                            AtendimentoRepositorio atendimentoRepositorio) {
        this.atendenteRepositorio = atendenteRepositorio;
        this.atendimentoRepositorio = atendimentoRepositorio;
    }

    @Override
    @Transactional(readOnly = true)
    public Resumo obterResumo() {
        Instant inicioDoDia = LocalDate.now(ZoneId.systemDefault())
                .atStartOfDay(ZoneId.systemDefault()).toInstant();
        Instant inicioJanela = Instant.now().minusSeconds(JANELA_METRICAS_SEGUNDOS);

        long emAtendimento = atendimentoRepositorio.contarPorStatus(StatusAtendimento.EM_ATENDIMENTO);
        long naFila = atendimentoRepositorio.contarPorStatus(StatusAtendimento.NA_FILA);
        long finalizadosHoje = atendimentoRepositorio.contarFinalizadosApos(inicioDoDia);

        List<Atendimento> recentes = atendimentoRepositorio.listarIniciadosApos(inicioJanela);
        Double tempoMedioEspera = mediaSegundos(recentes,
                a -> Duration.between(a.getCriadoEm(), a.getIniciadoEm()).toSeconds());
        Double tempoMedioAtendimento = mediaSegundos(
                recentes.stream()
                        .filter(a -> a.getStatus() == StatusAtendimento.FINALIZADO
                                && a.getFinalizadoEm() != null)
                        .toList(),
                a -> Duration.between(a.getIniciadoEm(), a.getFinalizadoEm()).toSeconds());

        Map<TipoTime, List<Atendente>> atendentesPorTime = atendenteRepositorio.listarTodos().stream()
                .collect(Collectors.groupingBy(Atendente::getTime));

        List<ResumoTime> times = Arrays.stream(TipoTime.values())
                .map(tt -> montarResumoTime(tt, atendentesPorTime.getOrDefault(tt, List.of())))
                .toList();

        return new Resumo(
                emAtendimento,
                naFila,
                finalizadosHoje,
                tempoMedioEspera,
                tempoMedioAtendimento,
                times,
                Instant.now()
        );
    }

    private Double mediaSegundos(List<Atendimento> lista, ToLongFunction<Atendimento> fn) {
        if (lista.isEmpty()) return null;
        double soma = lista.stream().mapToLong(fn).sum();
        return Math.round((soma / lista.size()) * 10.0) / 10.0;
    }

    private ResumoTime montarResumoTime(TipoTime tt, List<Atendente> atendentes) {
        int total = atendentes.size();
        int ativos = (int) atendentes.stream().filter(Atendente::isAtivo).count();
        int capacidade = ativos * Atendente.LIMITE_ATENDIMENTOS_SIMULTANEOS;
        int ocupados = atendentes.stream()
                .filter(Atendente::isAtivo)
                .mapToInt(Atendente::getAtendimentosAtivos)
                .sum();
        long naFila = atendimentoRepositorio.contarPorStatusETime(StatusAtendimento.NA_FILA, tt);
        double percentual = capacidade == 0 ? 0.0 : (ocupados * 100.0) / capacidade;

        return new ResumoTime(
                tt,
                total,
                ativos,
                capacidade,
                ocupados,
                (int) naFila,
                Math.round(percentual * 10.0) / 10.0
        );
    }
}
