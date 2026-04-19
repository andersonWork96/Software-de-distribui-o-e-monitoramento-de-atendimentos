package com.flowpay.distribuicao.infraestrutura.persistencia.jpa.repositorio;

import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;
import com.flowpay.distribuicao.infraestrutura.persistencia.jpa.entidade.AtendenteJpaEntity;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface AtendenteJpaRepository extends JpaRepository<AtendenteJpaEntity, UUID> {

    List<AtendenteJpaEntity> findByTime(TipoTime time);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
            SELECT a FROM AtendenteJpaEntity a
            WHERE a.time = :time
              AND a.ativo = true
              AND a.atendimentosAtivos < 3
            ORDER BY a.atendimentosAtivos ASC, a.criadoEm ASC
            """)
    List<AtendenteJpaEntity> listarDisponiveisComLock(@Param("time") TipoTime time);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT a FROM AtendenteJpaEntity a WHERE a.id = :id")
    Optional<AtendenteJpaEntity> buscarPorIdComLock(@Param("id") UUID id);
}
