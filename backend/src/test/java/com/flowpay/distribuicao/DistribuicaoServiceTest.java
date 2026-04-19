package com.flowpay.distribuicao;

import com.flowpay.distribuicao.aplicacao.porta.entrada.FinalizarAtendimentoUseCase;
import com.flowpay.distribuicao.aplicacao.porta.entrada.RegistrarAtendimentoUseCase;
import com.flowpay.distribuicao.dominio.modelo.atendente.Atendente;
import com.flowpay.distribuicao.dominio.modelo.atendimento.AssuntoAtendimento;
import com.flowpay.distribuicao.dominio.modelo.atendimento.Atendimento;
import com.flowpay.distribuicao.dominio.modelo.atendimento.StatusAtendimento;
import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;
import com.flowpay.distribuicao.dominio.repositorio.AtendenteRepositorio;
import com.flowpay.distribuicao.dominio.repositorio.AtendimentoRepositorio;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@Transactional
class DistribuicaoServiceTest {

    @Autowired
    private RegistrarAtendimentoUseCase registrar;

    @Autowired
    private FinalizarAtendimentoUseCase finalizar;

    @Autowired
    private AtendenteRepositorio atendenteRepo;

    @Autowired
    private AtendimentoRepositorio atendimentoRepo;

    @Test
    @DisplayName("Atribui atendimento ao atendente livre do time correto")
    void atribuiDiretoQuandoHaAtendenteLivre() {
        Atendente ana = atendenteRepo.salvar(Atendente.novo("Ana Teste", TipoTime.CARTOES));

        Atendimento novo = registrar.executar(new RegistrarAtendimentoUseCase.Comando(
                "Cliente 1", null, AssuntoAtendimento.PROBLEMA_CARTAO, null));

        assertThat(novo.getStatus()).isEqualTo(StatusAtendimento.EM_ATENDIMENTO);
        assertThat(novo.getAtendenteId()).contains(ana.getId());
    }

    @Test
    @DisplayName("Enfileira o 4o atendimento quando 1 atendente atinge limite de 3")
    void enfileiraAoAtingir3PorAtendente() {
        atendenteRepo.salvar(Atendente.novo("Solo", TipoTime.EMPRESTIMOS));

        for (int i = 1; i <= 3; i++) {
            Atendimento a = registrar.executar(new RegistrarAtendimentoUseCase.Comando(
                    "Cliente " + i, null, AssuntoAtendimento.CONTRATACAO_EMPRESTIMO, null));
            assertThat(a.getStatus()).isEqualTo(StatusAtendimento.EM_ATENDIMENTO);
        }

        Atendimento quarto = registrar.executar(new RegistrarAtendimentoUseCase.Comando(
                "Cliente 4", null, AssuntoAtendimento.CONTRATACAO_EMPRESTIMO, null));

        assertThat(quarto.getStatus()).isEqualTo(StatusAtendimento.NA_FILA);
        assertThat(quarto.getAtendenteId()).isEmpty();
    }

    @Test
    @DisplayName("Ao finalizar, puxa proximo da fila do mesmo time")
    void puxaDaFilaAoFinalizar() {
        Atendente solo = atendenteRepo.salvar(Atendente.novo("Solo", TipoTime.OUTROS));

        for (int i = 1; i <= 3; i++) {
            registrar.executar(new RegistrarAtendimentoUseCase.Comando(
                    "C" + i, null, AssuntoAtendimento.DUVIDA_GERAL, null));
        }
        Atendimento naFila = registrar.executar(new RegistrarAtendimentoUseCase.Comando(
                "Proximo", null, AssuntoAtendimento.DUVIDA_GERAL, null));

        assertThat(naFila.getStatus()).isEqualTo(StatusAtendimento.NA_FILA);

        Atendimento emAtendimento = atendimentoRepo
                .listarPorStatus(StatusAtendimento.EM_ATENDIMENTO)
                .get(0);
        finalizar.executar(emAtendimento.getId());

        Atendimento atualizado = atendimentoRepo.buscarPorId(naFila.getId()).orElseThrow();
        assertThat(atualizado.getStatus()).isEqualTo(StatusAtendimento.EM_ATENDIMENTO);
        assertThat(atualizado.getAtendenteId()).contains(solo.getId());
    }

    @Test
    @DisplayName("Roteia pelo assunto para o time correto")
    void roteiaPeloAssunto() {
        atendenteRepo.salvar(Atendente.novo("Cartoes1", TipoTime.CARTOES));
        atendenteRepo.salvar(Atendente.novo("Emprestimos1", TipoTime.EMPRESTIMOS));
        atendenteRepo.salvar(Atendente.novo("Outros1", TipoTime.OUTROS));

        Atendimento cart = registrar.executar(new RegistrarAtendimentoUseCase.Comando(
                "A", null, AssuntoAtendimento.PROBLEMA_CARTAO, null));
        Atendimento emp = registrar.executar(new RegistrarAtendimentoUseCase.Comando(
                "B", null, AssuntoAtendimento.CONTRATACAO_EMPRESTIMO, null));
        Atendimento out = registrar.executar(new RegistrarAtendimentoUseCase.Comando(
                "C", null, AssuntoAtendimento.RECLAMACAO, null));

        assertThat(cart.getTime()).isEqualTo(TipoTime.CARTOES);
        assertThat(emp.getTime()).isEqualTo(TipoTime.EMPRESTIMOS);
        assertThat(out.getTime()).isEqualTo(TipoTime.OUTROS);
    }

    @Test
    @DisplayName("Balanceia entre atendentes escolhendo o de menor carga")
    void balanceiaEntreAtendentes() {
        Atendente a = atendenteRepo.salvar(Atendente.novo("A", TipoTime.CARTOES));
        Atendente b = atendenteRepo.salvar(Atendente.novo("B", TipoTime.CARTOES));

        List<Atendimento> distribuidos = List.of(
                registrar.executar(new RegistrarAtendimentoUseCase.Comando("1", null, AssuntoAtendimento.PROBLEMA_CARTAO, null)),
                registrar.executar(new RegistrarAtendimentoUseCase.Comando("2", null, AssuntoAtendimento.PROBLEMA_CARTAO, null)),
                registrar.executar(new RegistrarAtendimentoUseCase.Comando("3", null, AssuntoAtendimento.PROBLEMA_CARTAO, null)),
                registrar.executar(new RegistrarAtendimentoUseCase.Comando("4", null, AssuntoAtendimento.PROBLEMA_CARTAO, null))
        );

        long atribuidosA = distribuidos.stream()
                .filter(x -> x.getAtendenteId().map(id -> id.equals(a.getId())).orElse(false))
                .count();
        long atribuidosB = distribuidos.stream()
                .filter(x -> x.getAtendenteId().map(id -> id.equals(b.getId())).orElse(false))
                .count();

        assertThat(atribuidosA).isEqualTo(2);
        assertThat(atribuidosB).isEqualTo(2);
    }
}
