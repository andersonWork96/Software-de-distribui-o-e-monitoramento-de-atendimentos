package com.flowpay.distribuicao.dominio.repositorio;

import com.flowpay.distribuicao.dominio.modelo.atendente.Atendente;
import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface AtendenteRepositorio {

    Atendente salvar(Atendente atendente);

    Optional<Atendente> buscarPorId(UUID id);

    Optional<Atendente> buscarPorIdComLock(UUID id);

    List<Atendente> listarTodos();

    List<Atendente> listarPorTime(TipoTime time);

    List<Atendente> listarDisponiveisComLock(TipoTime time);

    long contarTodos();
}
