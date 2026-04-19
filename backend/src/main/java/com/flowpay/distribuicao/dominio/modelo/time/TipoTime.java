package com.flowpay.distribuicao.dominio.modelo.time;

public enum TipoTime {
    CARTOES("Time Cartoes"),
    EMPRESTIMOS("Time Emprestimos"),
    OUTROS("Time Outros Assuntos");

    private final String descricao;

    TipoTime(String descricao) {
        this.descricao = descricao;
    }

    public String getDescricao() {
        return descricao;
    }
}
