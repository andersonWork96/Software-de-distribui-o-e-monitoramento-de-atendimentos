package com.flowpay.distribuicao.infraestrutura.web.rest;

import com.flowpay.distribuicao.aplicacao.porta.entrada.ConsultarDashboardUseCase;
import com.flowpay.distribuicao.dominio.modelo.atendimento.AssuntoAtendimento;
import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;
import com.flowpay.distribuicao.infraestrutura.web.dto.ResumoDashboardResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@Tag(name = "Dashboard", description = "KPIs e dados agregados para o monitoramento")
public class DashboardController {

    private final ConsultarDashboardUseCase useCase;

    public DashboardController(ConsultarDashboardUseCase useCase) {
        this.useCase = useCase;
    }

    @GetMapping("/resumo")
    @Operation(summary = "Retorna o resumo agregado para o dashboard")
    public ResumoDashboardResponse resumo() {
        return ResumoDashboardResponse.de(useCase.obterResumo());
    }

    @GetMapping("/assuntos")
    @Operation(summary = "Lista os assuntos disponiveis e o time responsavel")
    public List<Map<String, String>> assuntos() {
        return Arrays.stream(AssuntoAtendimento.values())
                .map(a -> Map.of(
                        "codigo", a.name(),
                        "descricao", a.getDescricao(),
                        "time", a.getTime().name(),
                        "timeDescricao", a.getTime().getDescricao()))
                .toList();
    }

    @GetMapping("/times")
    @Operation(summary = "Lista os times disponiveis")
    public List<Map<String, String>> times() {
        return Arrays.stream(TipoTime.values())
                .map(t -> Map.of("codigo", t.name(), "descricao", t.getDescricao()))
                .toList();
    }
}
