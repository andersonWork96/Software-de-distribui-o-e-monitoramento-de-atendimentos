package com.flowpay.distribuicao.aplicacao.servico;

import com.flowpay.distribuicao.dominio.servico.PoliticaDistribuicao;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DominioConfig {

    @Bean
    public PoliticaDistribuicao politicaDistribuicao() {
        return new PoliticaDistribuicao();
    }
}
