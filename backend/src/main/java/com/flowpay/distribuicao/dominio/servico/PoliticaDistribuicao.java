package com.flowpay.distribuicao.dominio.servico;

import com.flowpay.distribuicao.dominio.modelo.atendente.Atendente;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;

public class PoliticaDistribuicao {

    public Optional<Atendente> escolherAtendente(List<Atendente> candidatos) {
        return candidatos.stream()
                .filter(Atendente::podeReceberNovoAtendimento)
                .min(Comparator
                        .comparingInt(Atendente::getAtendimentosAtivos)
                        .thenComparing(Atendente::getCriadoEm));
    }

    public boolean deveEnfileirar(List<Atendente> candidatos) {
        return escolherAtendente(candidatos).isEmpty();
    }
}
