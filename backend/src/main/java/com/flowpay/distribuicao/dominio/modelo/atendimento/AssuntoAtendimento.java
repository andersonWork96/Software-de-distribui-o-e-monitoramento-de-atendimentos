package com.flowpay.distribuicao.dominio.modelo.atendimento;

import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;

public enum AssuntoAtendimento {
    PROBLEMA_CARTAO("Problemas com cartao", TipoTime.CARTOES),
    CONTRATACAO_EMPRESTIMO("Contratacao de emprestimo", TipoTime.EMPRESTIMOS),
    DUVIDA_GERAL("Duvida geral", TipoTime.OUTROS),
    RECLAMACAO("Reclamacao", TipoTime.OUTROS),
    OUTRO("Outro", TipoTime.OUTROS);

    private final String descricao;
    private final TipoTime time;

    AssuntoAtendimento(String descricao, TipoTime time) {
        this.descricao = descricao;
        this.time = time;
    }

    public String getDescricao() {
        return descricao;
    }

    public TipoTime getTime() {
        return time;
    }
}
