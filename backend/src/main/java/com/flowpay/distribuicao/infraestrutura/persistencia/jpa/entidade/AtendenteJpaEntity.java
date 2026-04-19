package com.flowpay.distribuicao.infraestrutura.persistencia.jpa.entidade;

import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;
import jakarta.persistence.*;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "atendente")
public class AtendenteJpaEntity {

    @Id
    @Column(columnDefinition = "uuid")
    private UUID id;

    @Column(nullable = false, length = 120)
    private String nome;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private TipoTime time;

    @Column(nullable = false)
    private boolean ativo;

    @Column(name = "atendimentos_ativos", nullable = false)
    private int atendimentosAtivos;

    @Column(name = "criado_em", nullable = false, updatable = false)
    private Instant criadoEm;

    protected AtendenteJpaEntity() {
    }

    public AtendenteJpaEntity(UUID id, String nome, TipoTime time, boolean ativo,
                              int atendimentosAtivos, Instant criadoEm) {
        this.id = id;
        this.nome = nome;
        this.time = time;
        this.ativo = ativo;
        this.atendimentosAtivos = atendimentosAtivos;
        this.criadoEm = criadoEm;
    }

    public UUID getId() { return id; }
    public String getNome() { return nome; }
    public TipoTime getTime() { return time; }
    public boolean isAtivo() { return ativo; }
    public int getAtendimentosAtivos() { return atendimentosAtivos; }
    public Instant getCriadoEm() { return criadoEm; }
}
