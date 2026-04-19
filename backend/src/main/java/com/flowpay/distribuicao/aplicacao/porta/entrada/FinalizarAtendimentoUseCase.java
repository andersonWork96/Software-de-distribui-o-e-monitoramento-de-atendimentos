package com.flowpay.distribuicao.aplicacao.porta.entrada;

import com.flowpay.distribuicao.dominio.modelo.atendimento.Atendimento;

import java.util.UUID;

public interface FinalizarAtendimentoUseCase {
    Atendimento executar(UUID atendimentoId);
}
