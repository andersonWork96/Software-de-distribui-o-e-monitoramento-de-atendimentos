package com.flowpay.distribuicao.dominio.modelo.atendente;

import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;

import java.time.Instant;
import java.util.Objects;
import java.util.UUID;

public final class Atendente {

    public static final int LIMITE_ATENDIMENTOS_SIMULTANEOS = 3;

    private final UUID id;
    private final String nome;
    private final TipoTime time;
    private boolean ativo;
    private int atendimentosAtivos;
    private final Instant criadoEm;

    private Atendente(UUID id, String nome, TipoTime time, boolean ativo,
                      int atendimentosAtivos, Instant criadoEm) {
        this.id = Objects.requireNonNull(id, "id");
        this.nome = Objects.requireNonNull(nome, "nome");
        this.time = Objects.requireNonNull(time, "time");
        this.criadoEm = Objects.requireNonNull(criadoEm, "criadoEm");
        if (nome.isBlank()) {
            throw new IllegalArgumentException("Nome do atendente nao pode ser vazio");
        }
        if (atendimentosAtivos < 0) {
            throw new IllegalArgumentException("atendimentosAtivos nao pode ser negativo");
        }
        this.ativo = ativo;
        this.atendimentosAtivos = atendimentosAtivos;
    }

    public static Atendente novo(String nome, TipoTime time) {
        return new Atendente(UUID.randomUUID(), nome, time, true, 0, Instant.now());
    }

    public static Atendente reconstituir(UUID id, String nome, TipoTime time,
                                         boolean ativo, int atendimentosAtivos,
                                         Instant criadoEm) {
        return new Atendente(id, nome, time, ativo, atendimentosAtivos, criadoEm);
    }

    public UUID getId() {
        return id;
    }

    public String getNome() {
        return nome;
    }

    public TipoTime getTime() {
        return time;
    }

    public boolean isAtivo() {
        return ativo;
    }

    public int getAtendimentosAtivos() {
        return atendimentosAtivos;
    }

    public Instant getCriadoEm() {
        return criadoEm;
    }

    public int vagasLivres() {
        if (!ativo) return 0;
        return Math.max(0, LIMITE_ATENDIMENTOS_SIMULTANEOS - atendimentosAtivos);
    }

    public boolean podeReceberNovoAtendimento() {
        return ativo && atendimentosAtivos < LIMITE_ATENDIMENTOS_SIMULTANEOS;
    }

    public void incrementarAtendimentos() {
        if (atendimentosAtivos >= LIMITE_ATENDIMENTOS_SIMULTANEOS) {
            throw new IllegalStateException(
                    "Atendente ja atingiu o limite de " + LIMITE_ATENDIMENTOS_SIMULTANEOS
                            + " atendimentos simultaneos");
        }
        this.atendimentosAtivos++;
    }

    public void decrementarAtendimentos() {
        if (atendimentosAtivos > 0) {
            this.atendimentosAtivos--;
        }
    }

    public void ativar() {
        this.ativo = true;
    }

    public void desativar() {
        this.ativo = false;
    }

    public void alterarStatus(boolean novoAtivo) {
        this.ativo = novoAtivo;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Atendente that)) return false;
        return id.equals(that.id);
    }

    @Override
    public int hashCode() {
        return id.hashCode();
    }
}
