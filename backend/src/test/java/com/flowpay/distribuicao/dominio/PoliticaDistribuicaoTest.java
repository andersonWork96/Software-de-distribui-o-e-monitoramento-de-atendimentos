package com.flowpay.distribuicao.dominio;

import com.flowpay.distribuicao.dominio.modelo.atendente.Atendente;
import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;
import com.flowpay.distribuicao.dominio.servico.PoliticaDistribuicao;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

class PoliticaDistribuicaoTest {

    private final PoliticaDistribuicao politica = new PoliticaDistribuicao();

    @Test
    @DisplayName("Sem candidatos, retorna vazio e deve enfileirar")
    void semCandidatos() {
        assertThat(politica.escolherAtendente(List.of())).isEmpty();
        assertThat(politica.deveEnfileirar(List.of())).isTrue();
    }

    @Test
    @DisplayName("Escolhe atendente de menor carga entre varios ativos")
    void escolheMenorCarga() {
        Atendente a1 = Atendente.novo("Alice", TipoTime.CARTOES);
        Atendente a2 = Atendente.novo("Bob", TipoTime.CARTOES);
        a1.incrementarAtendimentos();
        a1.incrementarAtendimentos();

        Optional<Atendente> escolhido = politica.escolherAtendente(List.of(a1, a2));

        assertThat(escolhido).isPresent();
        assertThat(escolhido.get().getNome()).isEqualTo("Bob");
    }

    @Test
    @DisplayName("Ignora atendente com 3 atendimentos (saturado)")
    void ignoraSaturado() {
        Atendente saturado = Atendente.novo("Cheio", TipoTime.OUTROS);
        saturado.incrementarAtendimentos();
        saturado.incrementarAtendimentos();
        saturado.incrementarAtendimentos();

        assertThat(politica.escolherAtendente(List.of(saturado))).isEmpty();
        assertThat(politica.deveEnfileirar(List.of(saturado))).isTrue();
    }

    @Test
    @DisplayName("Ignora atendente inativo")
    void ignoraInativo() {
        Atendente inativo = Atendente.novo("Inativo", TipoTime.EMPRESTIMOS);
        inativo.desativar();

        assertThat(politica.escolherAtendente(List.of(inativo))).isEmpty();
    }

    @Test
    @DisplayName("Nao enfileira se ha ao menos um atendente com vaga")
    void naoEnfileiraQuandoHaVaga() {
        Atendente a = Atendente.novo("Livre", TipoTime.CARTOES);
        a.incrementarAtendimentos();
        a.incrementarAtendimentos();

        assertThat(politica.deveEnfileirar(List.of(a))).isFalse();
    }
}
