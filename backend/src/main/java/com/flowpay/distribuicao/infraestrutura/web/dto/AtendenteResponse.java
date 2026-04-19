package com.flowpay.distribuicao.infraestrutura.web.dto;

import com.flowpay.distribuicao.dominio.modelo.atendente.Atendente;
import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;

import java.time.Instant;
import java.util.UUID;

public record AtendenteResponse(
        UUID id,
        String nome,
        TipoTime time,
        String timeDescricao,
        boolean ativo,
        int atendimentosAtivos,
        int capacidadeMaxima,
        int vagasLivres,
        Instant criadoEm
) {
    public static AtendenteResponse de(Atendente a) {
        return new AtendenteResponse(
                a.getId(),
                a.getNome(),
                a.getTime(),
                a.getTime().getDescricao(),
                a.isAtivo(),
                a.getAtendimentosAtivos(),
                Atendente.LIMITE_ATENDIMENTOS_SIMULTANEOS,
                a.vagasLivres(),
                a.getCriadoEm()
        );
    }
}
