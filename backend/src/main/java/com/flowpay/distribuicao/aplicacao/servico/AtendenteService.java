package com.flowpay.distribuicao.aplicacao.servico;

import com.flowpay.distribuicao.aplicacao.porta.entrada.GerenciarAtendenteUseCase;
import com.flowpay.distribuicao.dominio.excecao.RecursoNaoEncontradoException;
import com.flowpay.distribuicao.dominio.modelo.atendente.Atendente;
import com.flowpay.distribuicao.dominio.repositorio.AtendenteRepositorio;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class AtendenteService implements GerenciarAtendenteUseCase {

    private final AtendenteRepositorio repositorio;

    public AtendenteService(AtendenteRepositorio repositorio) {
        this.repositorio = repositorio;
    }

    @Override
    @Transactional
    public Atendente cadastrar(Comando comando) {
        Atendente novo = Atendente.novo(comando.nome(), comando.time());
        return repositorio.salvar(novo);
    }

    @Override
    public Atendente obter(UUID id) {
        return repositorio.buscarPorId(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException(
                        "Atendente nao encontrado: " + id));
    }

    @Override
    public List<Atendente> listar() {
        return repositorio.listarTodos();
    }

    @Override
    @Transactional
    public Atendente alterarStatus(UUID id, boolean ativo) {
        Atendente atendente = obter(id);
        atendente.alterarStatus(ativo);
        return repositorio.salvar(atendente);
    }
}
