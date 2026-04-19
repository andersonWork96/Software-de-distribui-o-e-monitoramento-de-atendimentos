package com.flowpay.distribuicao.aplicacao.porta.entrada;

import com.flowpay.distribuicao.dominio.modelo.atendimento.Atendimento;
import com.flowpay.distribuicao.dominio.modelo.atendimento.StatusAtendimento;
import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;

import java.util.List;
import java.util.UUID;

public interface ConsultarAtendimentoUseCase {

    Atendimento obter(UUID id);

    List<Atendimento> listar(StatusAtendimento status, TipoTime time);
}
