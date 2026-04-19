package com.flowpay.distribuicao.infraestrutura.persistencia.jpa.mapper;

import com.flowpay.distribuicao.dominio.modelo.atendimento.Atendimento;
import com.flowpay.distribuicao.infraestrutura.persistencia.jpa.entidade.AtendimentoJpaEntity;

public final class AtendimentoMapper {

    private AtendimentoMapper() {
    }

    public static Atendimento paraDominio(AtendimentoJpaEntity e) {
        return Atendimento.reconstituir(
                e.getId(),
                e.getClienteNome(),
                e.getClienteDocumento(),
                e.getAssunto(),
                e.getTime(),
                e.getDescricao(),
                e.getStatus(),
                e.getAtendenteId(),
                e.getCriadoEm(),
                e.getIniciadoEm(),
                e.getFinalizadoEm()
        );
    }

    public static AtendimentoJpaEntity paraJpa(Atendimento a) {
        return new AtendimentoJpaEntity(
                a.getId(),
                a.getClienteNome(),
                a.getClienteDocumento(),
                a.getAssunto(),
                a.getTime(),
                a.getStatus(),
                a.getAtendenteId().orElse(null),
                a.getCriadoEm(),
                a.getIniciadoEm(),
                a.getFinalizadoEm(),
                a.getDescricao()
        );
    }
}
