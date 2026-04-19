package com.flowpay.distribuicao.aplicacao.servico;

import com.flowpay.distribuicao.aplicacao.porta.entrada.ConsultarAtendimentoUseCase;
import com.flowpay.distribuicao.aplicacao.porta.entrada.FinalizarAtendimentoUseCase;
import com.flowpay.distribuicao.aplicacao.porta.entrada.RegistrarAtendimentoUseCase;
import com.flowpay.distribuicao.aplicacao.porta.saida.NotificadorDashboard;
import com.flowpay.distribuicao.dominio.excecao.RecursoNaoEncontradoException;
import com.flowpay.distribuicao.dominio.excecao.RegraNegocioException;
import com.flowpay.distribuicao.dominio.modelo.atendente.Atendente;
import com.flowpay.distribuicao.dominio.modelo.atendimento.Atendimento;
import com.flowpay.distribuicao.dominio.modelo.atendimento.StatusAtendimento;
import com.flowpay.distribuicao.dominio.repositorio.AtendenteRepositorio;
import com.flowpay.distribuicao.dominio.repositorio.AtendimentoRepositorio;
import com.flowpay.distribuicao.dominio.servico.PoliticaDistribuicao;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class DistribuicaoService implements
        RegistrarAtendimentoUseCase,
        FinalizarAtendimentoUseCase,
        ConsultarAtendimentoUseCase {

    private static final Logger log = LoggerFactory.getLogger(DistribuicaoService.class);

    private final AtendenteRepositorio atendenteRepositorio;
    private final AtendimentoRepositorio atendimentoRepositorio;
    private final PoliticaDistribuicao politicaDistribuicao;
    private final NotificadorDashboard notificador;

    public DistribuicaoService(AtendenteRepositorio atendenteRepositorio,
                               AtendimentoRepositorio atendimentoRepositorio,
                               PoliticaDistribuicao politicaDistribuicao,
                               NotificadorDashboard notificador) {
        this.atendenteRepositorio = atendenteRepositorio;
        this.atendimentoRepositorio = atendimentoRepositorio;
        this.politicaDistribuicao = politicaDistribuicao;
        this.notificador = notificador;
    }

    @Override
    @Transactional
    public Atendimento executar(RegistrarAtendimentoUseCase.Comando comando) {
        Atendimento atendimento = Atendimento.novo(
                comando.clienteNome(),
                comando.clienteDocumento(),
                comando.assunto(),
                comando.descricao()
        );

        List<Atendente> disponiveis =
                atendenteRepositorio.listarDisponiveisComLock(atendimento.getTime());
        Optional<Atendente> escolhido = politicaDistribuicao.escolherAtendente(disponiveis);

        if (escolhido.isPresent()) {
            Atendente atendente = escolhido.get();
            atendente.incrementarAtendimentos();
            atendimento.atribuirAo(atendente);
            atendenteRepositorio.salvar(atendente);
            log.info("Atendimento {} atribuido a {} ({})",
                    atendimento.getId(), atendente.getNome(), atendente.getTime());
        } else {
            log.info("Atendimento do time {} enfileirado", atendimento.getTime());
        }

        Atendimento salvo = atendimentoRepositorio.salvar(atendimento);
        notificador.notificarAtualizacao();
        return salvo;
    }

    @Override
    @Transactional
    public Atendimento executar(UUID atendimentoId) {
        Atendimento atendimento = atendimentoRepositorio.buscarPorId(atendimentoId)
                .orElseThrow(() -> new RecursoNaoEncontradoException(
                        "Atendimento nao encontrado: " + atendimentoId));

        if (atendimento.estaFinalizado()) {
            throw new RegraNegocioException("Atendimento ja esta finalizado");
        }

        UUID atendenteId = atendimento.getAtendenteId().orElse(null);
        atendimento.finalizar();
        atendimentoRepositorio.salvar(atendimento);

        if (atendenteId != null) {
            atendenteRepositorio.buscarPorIdComLock(atendenteId).ifPresent(atendente -> {
                atendente.decrementarAtendimentos();
                atendenteRepositorio.salvar(atendente);
                puxarProximoDaFila(atendente);
            });
        }

        notificador.notificarAtualizacao();
        return atendimento;
    }

    @Override
    public Atendimento obter(UUID id) {
        return atendimentoRepositorio.buscarPorId(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException(
                        "Atendimento nao encontrado: " + id));
    }

    @Override
    public List<Atendimento> listar(StatusAtendimento status,
                                    com.flowpay.distribuicao.dominio.modelo.time.TipoTime time) {
        if (status != null && time != null) {
            return atendimentoRepositorio.listarPorStatusETime(status, time);
        }
        if (status != null) {
            return atendimentoRepositorio.listarPorStatus(status);
        }
        return atendimentoRepositorio.listarTodos();
    }

    private void puxarProximoDaFila(Atendente atendente) {
        if (!atendente.podeReceberNovoAtendimento()) {
            return;
        }
        List<Atendimento> fila = atendimentoRepositorio.listarFilaDoTime(atendente.getTime());
        if (fila.isEmpty()) {
            return;
        }
        Atendimento proximo = fila.get(0);
        atendente.incrementarAtendimentos();
        proximo.atribuirAo(atendente);
        atendenteRepositorio.salvar(atendente);
        atendimentoRepositorio.salvar(proximo);
        log.info("Atendimento {} puxado da fila para atendente {} ({})",
                proximo.getId(), atendente.getNome(), atendente.getTime());
    }
}
