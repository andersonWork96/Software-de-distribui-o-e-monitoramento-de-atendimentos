package com.flowpay.distribuicao.infraestrutura.web.dto;

import com.flowpay.distribuicao.aplicacao.porta.entrada.GerenciarAtendenteUseCase;
import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record NovoAtendenteRequest(
        @NotBlank(message = "Nome e obrigatorio")
        @Size(max = 120)
        String nome,

        @NotNull(message = "Time e obrigatorio")
        TipoTime time
) {
    public GerenciarAtendenteUseCase.Comando paraComando() {
        return new GerenciarAtendenteUseCase.Comando(nome, time);
    }
}
