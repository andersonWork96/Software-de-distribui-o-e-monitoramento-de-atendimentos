package com.flowpay.distribuicao.aplicacao.porta.entrada;

import com.flowpay.distribuicao.dominio.modelo.atendente.Atendente;
import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;

import java.util.List;
import java.util.UUID;

public interface GerenciarAtendenteUseCase {

    Atendente cadastrar(Comando comando);

    Atendente obter(UUID id);

    List<Atendente> listar();

    Atendente alterarStatus(UUID id, boolean ativo);

    record Comando(String nome, TipoTime time) {
    }
}
