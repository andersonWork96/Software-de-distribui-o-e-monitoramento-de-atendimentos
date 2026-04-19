package com.flowpay.distribuicao.dominio.modelo.atendimento;

import com.flowpay.distribuicao.dominio.modelo.atendente.Atendente;
import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;

import java.time.Instant;
import java.util.Objects;
import java.util.Optional;
import java.util.UUID;

public final class Atendimento {

    private final UUID id;
    private final String clienteNome;
    private final String clienteDocumento;
    private final AssuntoAtendimento assunto;
    private final TipoTime time;
    private final String descricao;
    private final Instant criadoEm;

    private StatusAtendimento status;
    private UUID atendenteId;
    private Instant iniciadoEm;
    private Instant finalizadoEm;

    private Atendimento(UUID id, String clienteNome, String clienteDocumento,
                        AssuntoAtendimento assunto, TipoTime time, String descricao,
                        StatusAtendimento status, UUID atendenteId,
                        Instant criadoEm, Instant iniciadoEm, Instant finalizadoEm) {
        this.id = Objects.requireNonNull(id, "id");
        this.clienteNome = Objects.requireNonNull(clienteNome, "clienteNome");
        this.clienteDocumento = clienteDocumento;
        this.assunto = Objects.requireNonNull(assunto, "assunto");
        this.time = Objects.requireNonNull(time, "time");
        this.descricao = descricao;
        this.status = Objects.requireNonNull(status, "status");
        this.atendenteId = atendenteId;
        this.criadoEm = Objects.requireNonNull(criadoEm, "criadoEm");
        this.iniciadoEm = iniciadoEm;
        this.finalizadoEm = finalizadoEm;
        if (clienteNome.isBlank()) {
            throw new IllegalArgumentException("Nome do cliente nao pode ser vazio");
        }
    }

    public static Atendimento novo(String clienteNome, String clienteDocumento,
                                   AssuntoAtendimento assunto, String descricao) {
        return new Atendimento(
                UUID.randomUUID(),
                clienteNome,
                clienteDocumento,
                assunto,
                assunto.getTime(),
                descricao,
                StatusAtendimento.NA_FILA,
                null,
                Instant.now(),
                null,
                null
        );
    }

    public static Atendimento reconstituir(UUID id, String clienteNome, String clienteDocumento,
                                           AssuntoAtendimento assunto, TipoTime time, String descricao,
                                           StatusAtendimento status, UUID atendenteId,
                                           Instant criadoEm, Instant iniciadoEm, Instant finalizadoEm) {
        return new Atendimento(id, clienteNome, clienteDocumento, assunto, time, descricao,
                status, atendenteId, criadoEm, iniciadoEm, finalizadoEm);
    }

    public UUID getId() {
        return id;
    }

    public String getClienteNome() {
        return clienteNome;
    }

    public String getClienteDocumento() {
        return clienteDocumento;
    }

    public AssuntoAtendimento getAssunto() {
        return assunto;
    }

    public TipoTime getTime() {
        return time;
    }

    public String getDescricao() {
        return descricao;
    }

    public StatusAtendimento getStatus() {
        return status;
    }

    public Optional<UUID> getAtendenteId() {
        return Optional.ofNullable(atendenteId);
    }

    public Instant getCriadoEm() {
        return criadoEm;
    }

    public Instant getIniciadoEm() {
        return iniciadoEm;
    }

    public Instant getFinalizadoEm() {
        return finalizadoEm;
    }

    public boolean estaNaFila() {
        return status == StatusAtendimento.NA_FILA;
    }

    public boolean estaEmAtendimento() {
        return status == StatusAtendimento.EM_ATENDIMENTO;
    }

    public boolean estaFinalizado() {
        return status == StatusAtendimento.FINALIZADO;
    }

    public void atribuirAo(Atendente atendente) {
        if (status == StatusAtendimento.FINALIZADO) {
            throw new IllegalStateException("Atendimento ja foi finalizado");
        }
        if (!atendente.getTime().equals(this.time)) {
            throw new IllegalArgumentException(
                    "Atendente do time " + atendente.getTime()
                            + " nao pode atender assunto do time " + this.time);
        }
        this.atendenteId = atendente.getId();
        this.status = StatusAtendimento.EM_ATENDIMENTO;
        this.iniciadoEm = Instant.now();
    }

    public void finalizar() {
        if (status == StatusAtendimento.FINALIZADO) {
            throw new IllegalStateException("Atendimento ja esta finalizado");
        }
        this.status = StatusAtendimento.FINALIZADO;
        this.finalizadoEm = Instant.now();
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Atendimento that)) return false;
        return id.equals(that.id);
    }

    @Override
    public int hashCode() {
        return id.hashCode();
    }
}
