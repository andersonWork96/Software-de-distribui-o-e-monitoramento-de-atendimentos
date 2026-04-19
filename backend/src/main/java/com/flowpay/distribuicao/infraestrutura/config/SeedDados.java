package com.flowpay.distribuicao.infraestrutura.config;

import com.flowpay.distribuicao.dominio.modelo.atendente.Atendente;
import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;
import com.flowpay.distribuicao.dominio.repositorio.AtendenteRepositorio;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class SeedDados implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(SeedDados.class);

    private final AtendenteRepositorio repositorio;

    public SeedDados(AtendenteRepositorio repositorio) {
        this.repositorio = repositorio;
    }

    @Override
    public void run(String... args) {
        if (repositorio.contarTodos() > 0) {
            return;
        }
        log.info("Populando atendentes iniciais...");
        List<Atendente> iniciais = List.of(
                Atendente.novo("Ana Souza", TipoTime.CARTOES),
                Atendente.novo("Bruno Lima", TipoTime.CARTOES),
                Atendente.novo("Carla Dias", TipoTime.EMPRESTIMOS),
                Atendente.novo("Diego Alves", TipoTime.EMPRESTIMOS),
                Atendente.novo("Eduarda Rocha", TipoTime.OUTROS),
                Atendente.novo("Felipe Martins", TipoTime.OUTROS)
        );
        iniciais.forEach(repositorio::salvar);
        log.info("{} atendentes cadastrados.", iniciais.size());
    }
}
