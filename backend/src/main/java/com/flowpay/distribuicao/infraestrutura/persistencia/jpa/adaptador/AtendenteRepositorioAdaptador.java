package com.flowpay.distribuicao.infraestrutura.persistencia.jpa.adaptador;

import com.flowpay.distribuicao.dominio.modelo.atendente.Atendente;
import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;
import com.flowpay.distribuicao.dominio.repositorio.AtendenteRepositorio;
import com.flowpay.distribuicao.infraestrutura.persistencia.jpa.entidade.AtendenteJpaEntity;
import com.flowpay.distribuicao.infraestrutura.persistencia.jpa.mapper.AtendenteMapper;
import com.flowpay.distribuicao.infraestrutura.persistencia.jpa.repositorio.AtendenteJpaRepository;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Component
public class AtendenteRepositorioAdaptador implements AtendenteRepositorio {

    private final AtendenteJpaRepository jpa;

    public AtendenteRepositorioAdaptador(AtendenteJpaRepository jpa) {
        this.jpa = jpa;
    }

    @Override
    public Atendente salvar(Atendente atendente) {
        AtendenteJpaEntity salvo = jpa.save(AtendenteMapper.paraJpa(atendente));
        return AtendenteMapper.paraDominio(salvo);
    }

    @Override
    public Optional<Atendente> buscarPorId(UUID id) {
        return jpa.findById(id).map(AtendenteMapper::paraDominio);
    }

    @Override
    public Optional<Atendente> buscarPorIdComLock(UUID id) {
        return jpa.buscarPorIdComLock(id).map(AtendenteMapper::paraDominio);
    }

    @Override
    public List<Atendente> listarTodos() {
        return jpa.findAll().stream().map(AtendenteMapper::paraDominio).toList();
    }

    @Override
    public List<Atendente> listarPorTime(TipoTime time) {
        return jpa.findByTime(time).stream().map(AtendenteMapper::paraDominio).toList();
    }

    @Override
    public List<Atendente> listarDisponiveisComLock(TipoTime time) {
        return jpa.listarDisponiveisComLock(time).stream()
                .map(AtendenteMapper::paraDominio)
                .toList();
    }

    @Override
    public long contarTodos() {
        return jpa.count();
    }
}
