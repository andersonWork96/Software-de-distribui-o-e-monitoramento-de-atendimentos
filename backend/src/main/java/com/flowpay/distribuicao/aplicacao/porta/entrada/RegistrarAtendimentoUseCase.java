package com.flowpay.distribuicao.aplicacao.porta.entrada;

import com.flowpay.distribuicao.dominio.modelo.atendimento.AssuntoAtendimento;
import com.flowpay.distribuicao.dominio.modelo.atendimento.Atendimento;

public interface RegistrarAtendimentoUseCase {

    Atendimento executar(Comando comando);

    record Comando(
            String clienteNome,
            String clienteDocumento,
            AssuntoAtendimento assunto,
            String descricao
    ) {
    }
}
