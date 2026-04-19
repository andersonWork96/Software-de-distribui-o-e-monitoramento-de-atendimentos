package com.flowpay.distribuicao.infraestrutura.persistencia.jpa.repositorio;

import com.flowpay.distribuicao.dominio.modelo.atendimento.StatusAtendimento;
import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;
import com.flowpay.distribuicao.infraestrutura.persistencia.jpa.entidade.AtendimentoJpaEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public interface AtendimentoJpaRepository extends JpaRepository<AtendimentoJpaEntity, UUID> {

    List<AtendimentoJpaEntity> findByStatusOrderByCriadoEmAsc(StatusAtendimento status);

    List<AtendimentoJpaEntity> findByStatusAndTimeOrderByCriadoEmAsc(
            StatusAtendimento status, TipoTime time);

    long countByStatus(StatusAtendimento status);

    long countByStatusAndTime(StatusAtendimento status, TipoTime time);

    long countByStatusAndFinalizadoEmAfter(StatusAtendimento status, Instant inicio);

    @Query("""
            SELECT a FROM AtendimentoJpaEntity a
            WHERE a.status = com.flowpay.distribuicao.dominio.modelo.atendimento.StatusAtendimento.NA_FILA
              AND a.time = :time
            ORDER BY a.criadoEm ASC
            """)
    List<AtendimentoJpaEntity> listarFilaDoTime(@Param("time") TipoTime time);

    @Query("""
            SELECT a FROM AtendimentoJpaEntity a
            WHERE a.iniciadoEm IS NOT NULL
              AND a.criadoEm >= :inicio
            """)
    List<AtendimentoJpaEntity> listarIniciadosApos(@Param("inicio") Instant inicio);
}
