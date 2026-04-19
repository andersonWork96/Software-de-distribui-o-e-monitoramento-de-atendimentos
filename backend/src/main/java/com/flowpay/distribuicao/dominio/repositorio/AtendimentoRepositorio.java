package com.flowpay.distribuicao.dominio.repositorio;

import com.flowpay.distribuicao.dominio.modelo.atendimento.Atendimento;
import com.flowpay.distribuicao.dominio.modelo.atendimento.StatusAtendimento;
import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface AtendimentoRepositorio {

    Atendimento salvar(Atendimento atendimento);

    Optional<Atendimento> buscarPorId(UUID id);

    List<Atendimento> listarTodos();

    List<Atendimento> listarPorStatus(StatusAtendimento status);

    List<Atendimento> listarPorStatusETime(StatusAtendimento status, TipoTime time);

    List<Atendimento> listarFilaDoTime(TipoTime time);

    long contarPorStatus(StatusAtendimento status);

    long contarPorStatusETime(StatusAtendimento status, TipoTime time);

    long contarFinalizadosApos(Instant inicio);

    List<Atendimento> listarIniciadosApos(Instant inicio);
}
