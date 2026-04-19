package com.flowpay.distribuicao.infraestrutura.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI flowPayOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("FlowPay - API de Distribuicao de Atendimentos")
                        .description("API REST para distribuicao e monitoramento de atendimentos da central de relacionamento.")
                        .version("1.0.0")
                        .contact(new Contact().name("FlowPay").email("contato@flowpay.com.br"))
                        .license(new License().name("MIT")));
    }
}
