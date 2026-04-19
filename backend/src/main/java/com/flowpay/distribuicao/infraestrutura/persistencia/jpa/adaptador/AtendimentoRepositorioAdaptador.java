package com.flowpay.distribuicao.infraestrutura.persistencia.jpa.adaptador;

import com.flowpay.distribuicao.dominio.modelo.atendimento.Atendimento;
import com.flowpay.distribuicao.dominio.modelo.atendimento.StatusAtendimento;
import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;
import com.flowpay.distribuicao.dominio.repositorio.AtendimentoRepositorio;
import com.flowpay.distribuicao.infraestrutura.persistencia.jpa.entidade.AtendimentoJpaEntity;
import com.flowpay.distribuicao.infraestrutura.persistencia.jpa.mapper.AtendimentoMapper;
import com.flowpay.distribuicao.infraestrutura.persistencia.jpa.repositorio.AtendimentoJpaRepository;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Component
public class AtendimentoRepositorioAdaptador implements AtendimentoRepositorio {

    private final AtendimentoJpaRepository jpa;

    public AtendimentoRepositorioAdaptador(AtendimentoJpaRepository jpa) {
        this.jpa = jpa;
    }

    @Override
    public Atendimento salvar(Atendimento atendimento) {
        AtendimentoJpaEntity salvo = jpa.save(AtendimentoMapper.paraJpa(atendimento));
        return AtendimentoMapper.paraDominio(salvo);
    }

    @Override
    public Optional<Atendimento> buscarPorId(UUID id) {
        return jpa.findById(id).map(AtendimentoMapper::paraDominio);
    }

    @Override
    public List<Atendimento> listarTodos() {
        return jpa.findAll().stream().map(AtendimentoMapper::paraDominio).toList();
    }

    @Override
    public List<Atendimento> listarPorStatus(StatusAtendimento status) {
        return jpa.findByStatusOrderByCriadoEmAsc(status).stream()
                .map(AtendimentoMapper::paraDominio).toList();
    }

    @Override
    public List<Atendimento> listarPorStatusETime(StatusAtendimento status, TipoTime time) {
        return jpa.findByStatusAndTimeOrderByCriadoEmAsc(status, time).stream()
                .map(AtendimentoMapper::paraDominio).toList();
    }

    @Override
    public List<Atendimento> listarFilaDoTime(TipoTime time) {
        return jpa.listarFilaDoTime(time).stream()
                .map(AtendimentoMapper::paraDominio).toList();
    }

    @Override
    public long contarPorStatus(StatusAtendimento status) {
        return jpa.countByStatus(status);
    }

    @Override
    public long contarPorStatusETime(StatusAtendimento status, TipoTime time) {
        return jpa.countByStatusAndTime(status, time);
    }

    @Override
    public long contarFinalizadosApos(Instant inicio) {
        return jpa.countByStatusAndFinalizadoEmAfter(StatusAtendimento.FINALIZADO, inicio);
    }

    @Override
    public List<Atendimento> listarIniciadosApos(Instant inicio) {
        return jpa.listarIniciadosApos(inicio).stream()
                .map(AtendimentoMapper::paraDominio).toList();
    }
}
