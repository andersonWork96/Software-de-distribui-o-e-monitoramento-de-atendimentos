package com.flowpay.distribuicao.infraestrutura.web.rest;

import com.flowpay.distribuicao.aplicacao.porta.entrada.GerenciarAtendenteUseCase;
import com.flowpay.distribuicao.dominio.modelo.atendente.Atendente;
import com.flowpay.distribuicao.infraestrutura.web.dto.AtendenteResponse;
import com.flowpay.distribuicao.infraestrutura.web.dto.NovoAtendenteRequest;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/atendentes")
@Tag(name = "Atendentes", description = "Cadastro e status dos atendentes")
public class AtendenteController {

    private final GerenciarAtendenteUseCase useCase;

    public AtendenteController(GerenciarAtendenteUseCase useCase) {
        this.useCase = useCase;
    }

    @PostMapping
    @Operation(summary = "Cadastra um novo atendente")
    public ResponseEntity<AtendenteResponse> criar(@RequestBody @Valid NovoAtendenteRequest req) {
        Atendente salvo = useCase.cadastrar(req.paraComando());
        return ResponseEntity.created(URI.create("/api/atendentes/" + salvo.getId()))
                .body(AtendenteResponse.de(salvo));
    }

    @GetMapping
    @Operation(summary = "Lista todos os atendentes com sua carga atual")
    public List<AtendenteResponse> listar() {
        return useCase.listar().stream().map(AtendenteResponse::de).toList();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtem um atendente especifico")
    public AtendenteResponse obter(@PathVariable UUID id) {
        return AtendenteResponse.de(useCase.obter(id));
    }

    @PatchMapping("/{id}/status")
    @Operation(summary = "Ativa ou desativa um atendente")
    public AtendenteResponse alterarStatus(@PathVariable UUID id, @RequestParam boolean ativo) {
        return AtendenteResponse.de(useCase.alterarStatus(id, ativo));
    }
}
