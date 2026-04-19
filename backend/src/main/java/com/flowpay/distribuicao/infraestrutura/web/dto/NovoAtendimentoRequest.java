package com.flowpay.distribuicao.infraestrutura.web.dto;

import com.flowpay.distribuicao.aplicacao.porta.entrada.RegistrarAtendimentoUseCase;
import com.flowpay.distribuicao.dominio.modelo.atendimento.AssuntoAtendimento;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record NovoAtendimentoRequest(
        @NotBlank(message = "Nome do cliente e obrigatorio")
        @Size(max = 150)
        String clienteNome,

        @Size(max = 20)
        String clienteDocumento,

        @NotNull(message = "Assunto e obrigatorio")
        AssuntoAtendimento assunto,

        @Size(max = 500)
        String descricao
) {
    public RegistrarAtendimentoUseCase.Comando paraComando() {
        return new RegistrarAtendimentoUseCase.Comando(
                clienteNome, clienteDocumento, assunto, descricao);
    }
}
