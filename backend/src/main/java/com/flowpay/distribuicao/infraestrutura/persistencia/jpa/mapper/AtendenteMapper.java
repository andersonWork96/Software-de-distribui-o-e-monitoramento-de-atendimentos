package com.flowpay.distribuicao.infraestrutura.persistencia.jpa.mapper;

import com.flowpay.distribuicao.dominio.modelo.atendente.Atendente;
import com.flowpay.distribuicao.infraestrutura.persistencia.jpa.entidade.AtendenteJpaEntity;

public final class AtendenteMapper {

    private AtendenteMapper() {
    }

    public static Atendente paraDominio(AtendenteJpaEntity e) {
        return Atendente.reconstituir(
                e.getId(),
                e.getNome(),
                e.getTime(),
                e.isAtivo(),
                e.getAtendimentosAtivos(),
                e.getCriadoEm()
        );
    }

    public static AtendenteJpaEntity paraJpa(Atendente a) {
        return new AtendenteJpaEntity(
                a.getId(),
                a.getNome(),
                a.getTime(),
                a.isAtivo(),
                a.getAtendimentosAtivos(),
                a.getCriadoEm()
        );
    }
}
