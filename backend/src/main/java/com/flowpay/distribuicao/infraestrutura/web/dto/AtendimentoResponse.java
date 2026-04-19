package com.flowpay.distribuicao.infraestrutura.web.dto;

import com.flowpay.distribuicao.dominio.modelo.atendimento.AssuntoAtendimento;
import com.flowpay.distribuicao.dominio.modelo.atendimento.Atendimento;
import com.flowpay.distribuicao.dominio.modelo.atendimento.StatusAtendimento;
import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;

import java.time.Instant;
import java.util.UUID;

public record AtendimentoResponse(
        UUID id,
        String clienteNome,
        String clienteDocumento,
        AssuntoAtendimento assunto,
        String assuntoDescricao,
        TipoTime time,
        StatusAtendimento status,
        UUID atendenteId,
        String atendenteNome,
        String descricao,
        Instant criadoEm,
        Instant iniciadoEm,
        Instant finalizadoEm
) {
    public static AtendimentoResponse de(Atendimento a, String atendenteNome) {
        return new AtendimentoResponse(
                a.getId(),
                a.getClienteNome(),
                a.getClienteDocumento(),
                a.getAssunto(),
                a.getAssunto().getDescricao(),
                a.getTime(),
                a.getStatus(),
                a.getAtendenteId().orElse(null),
                atendenteNome,
                a.getDescricao(),
                a.getCriadoEm(),
                a.getIniciadoEm(),
                a.getFinalizadoEm()
        );
    }
}
