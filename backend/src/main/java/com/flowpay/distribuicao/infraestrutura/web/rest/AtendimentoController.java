package com.flowpay.distribuicao.infraestrutura.web.rest;

import com.flowpay.distribuicao.aplicacao.porta.entrada.ConsultarAtendimentoUseCase;
import com.flowpay.distribuicao.aplicacao.porta.entrada.FinalizarAtendimentoUseCase;
import com.flowpay.distribuicao.aplicacao.porta.entrada.GerenciarAtendenteUseCase;
import com.flowpay.distribuicao.aplicacao.porta.entrada.RegistrarAtendimentoUseCase;
import com.flowpay.distribuicao.dominio.modelo.atendente.Atendente;
import com.flowpay.distribuicao.dominio.modelo.atendimento.Atendimento;
import com.flowpay.distribuicao.dominio.modelo.atendimento.StatusAtendimento;
import com.flowpay.distribuicao.dominio.modelo.time.TipoTime;
import com.flowpay.distribuicao.infraestrutura.web.dto.AtendimentoResponse;
import com.flowpay.distribuicao.infraestrutura.web.dto.NovoAtendimentoRequest;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/atendimentos")
@Tag(name = "Atendimentos", description = "Gestao e distribuicao de atendimentos")
public class AtendimentoController {

    private final RegistrarAtendimentoUseCase registrarUseCase;
    private final FinalizarAtendimentoUseCase finalizarUseCase;
    private final ConsultarAtendimentoUseCase consultarUseCase;
    private final GerenciarAtendenteUseCase gerenciarAtendenteUseCase;

    public AtendimentoController(RegistrarAtendimentoUseCase registrarUseCase,
                                 FinalizarAtendimentoUseCase finalizarUseCase,
                                 ConsultarAtendimentoUseCase consultarUseCase,
                                 GerenciarAtendenteUseCase gerenciarAtendenteUseCase) {
        this.registrarUseCase = registrarUseCase;
        this.finalizarUseCase = finalizarUseCase;
        this.consultarUseCase = consultarUseCase;
        this.gerenciarAtendenteUseCase = gerenciarAtendenteUseCase;
    }

    @PostMapping
    @Operation(summary = "Registra um novo atendimento e o distribui ou enfileira")
    public ResponseEntity<AtendimentoResponse> criar(
            @RequestBody @Valid NovoAtendimentoRequest request) {
        Atendimento salvo = registrarUseCase.executar(request.paraComando());
        return ResponseEntity.created(URI.create("/api/atendimentos/" + salvo.getId()))
                .body(toResponse(salvo));
    }

    @PatchMapping("/{id}/finalizar")
    @Operation(summary = "Finaliza um atendimento e libera o atendente")
    public AtendimentoResponse finalizar(@PathVariable UUID id) {
        return toResponse(finalizarUseCase.executar(id));
    }

    @GetMapping
    @Operation(summary = "Lista atendimentos com filtros opcionais")
    public List<AtendimentoResponse> listar(
            @RequestParam(required = false) StatusAtendimento status,
            @RequestParam(required = false) TipoTime time) {
        List<Atendimento> atendimentos = consultarUseCase.listar(status, time);
        Map<UUID, String> nomesAtendentes = cachearNomesAtendentes(atendimentos);
        return atendimentos.stream()
                .map(a -> AtendimentoResponse.de(a, nomeDoAtendente(a, nomesAtendentes)))
                .toList();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtem um atendimento especifico")
    public AtendimentoResponse obter(@PathVariable UUID id) {
        return toResponse(consultarUseCase.obter(id));
    }

    private AtendimentoResponse toResponse(Atendimento a) {
        String nome = a.getAtendenteId()
                .map(id -> gerenciarAtendenteUseCase.obter(id).getNome())
                .orElse(null);
        return AtendimentoResponse.de(a, nome);
    }

    private Map<UUID, String> cachearNomesAtendentes(List<Atendimento> atendimentos) {
        Map<UUID, String> cache = new HashMap<>();
        for (Atendimento a : atendimentos) {
            a.getAtendenteId().ifPresent(id ->
                    cache.computeIfAbsent(id, i -> {
                        try {
                            return gerenciarAtendenteUseCase.obter(i).getNome();
                        } catch (Exception ex) {
                            return null;
                        }
                    }));
        }
        return cache;
    }

    private String nomeDoAtendente(Atendimento a, Map<UUID, String> cache) {
        return a.getAtendenteId().map(cache::get).orElse(null);
    }
}
