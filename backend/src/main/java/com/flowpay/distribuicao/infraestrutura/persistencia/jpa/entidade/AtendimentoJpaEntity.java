package com.flowpay.distribuicao.infraestrutura.persistencia.jpa.entidade;

import com.flowpay.distribuicao.dominio.modelo.atendimento.AssuntoAtendimento;
import com.flowpay.distribuicao.dominio.modelo.atendimento.StatusAtendimento;
import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;
import jakarta.persistence.*;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "atendimento", indexes = {
        @Index(name = "idx_atendimento_status_time", columnList = "status,time"),
        @Index(name = "idx_atendimento_atendente", columnList = "atendente_id")
})
public class AtendimentoJpaEntity {

    @Id
    @Column(columnDefinition = "uuid")
    private UUID id;

    @Column(name = "cliente_nome", nullable = false, length = 150)
    private String clienteNome;

    @Column(name = "cliente_documento", length = 20)
    private String clienteDocumento;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 40)
    private AssuntoAtendimento assunto;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private TipoTime time;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private StatusAtendimento status;

    @Column(name = "atendente_id", columnDefinition = "uuid")
    private UUID atendenteId;

    @Column(name = "criado_em", nullable = false, updatable = false)
    private Instant criadoEm;

    @Column(name = "iniciado_em")
    private Instant iniciadoEm;

    @Column(name = "finalizado_em")
    private Instant finalizadoEm;

    @Column(length = 500)
    private String descricao;

    protected AtendimentoJpaEntity() {
    }

    public AtendimentoJpaEntity(UUID id, String clienteNome, String clienteDocumento,
                                AssuntoAtendimento assunto, TipoTime time,
                                StatusAtendimento status, UUID atendenteId,
                                Instant criadoEm, Instant iniciadoEm, Instant finalizadoEm,
                                String descricao) {
        this.id = id;
        this.clienteNome = clienteNome;
        this.clienteDocumento = clienteDocumento;
        this.assunto = assunto;
        this.time = time;
        this.status = status;
        this.atendenteId = atendenteId;
        this.criadoEm = criadoEm;
        this.iniciadoEm = iniciadoEm;
        this.finalizadoEm = finalizadoEm;
        this.descricao = descricao;
    }

    public UUID getId() { return id; }
    public String getClienteNome() { return clienteNome; }
    public String getClienteDocumento() { return clienteDocumento; }
    public AssuntoAtendimento getAssunto() { return assunto; }
    public TipoTime getTime() { return time; }
    public StatusAtendimento getStatus() { return status; }
    public UUID getAtendenteId() { return atendenteId; }
    public Instant getCriadoEm() { return criadoEm; }
    public Instant getIniciadoEm() { return iniciadoEm; }
    public Instant getFinalizadoEm() { return finalizadoEm; }
    public String getDescricao() { return descricao; }
}
