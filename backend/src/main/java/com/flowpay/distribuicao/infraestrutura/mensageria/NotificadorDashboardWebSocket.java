package com.flowpay.distribuicao.infraestrutura.mensageria;

import com.flowpay.distribuicao.aplicacao.porta.entrada.ConsultarDashboardUseCase;
import com.flowpay.distribuicao.aplicacao.porta.saida.NotificadorDashboard;
import com.flowpay.distribuicao.infraestrutura.web.dto.ResumoDashboardResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;
import org.springframework.transaction.event.TransactionPhase;
import org.springframework.transaction.event.TransactionalEventListener;

@Component
public class NotificadorDashboardWebSocket implements NotificadorDashboard {

    public static final String DESTINO_DASHBOARD = "/topic/dashboard";
    private static final Logger log = LoggerFactory.getLogger(NotificadorDashboardWebSocket.class);

    private final ApplicationEventPublisher eventPublisher;
    private final SimpMessagingTemplate messagingTemplate;
    private final ConsultarDashboardUseCase consultarDashboardUseCase;

    public NotificadorDashboardWebSocket(ApplicationEventPublisher eventPublisher,
                                         SimpMessagingTemplate messagingTemplate,
                                         ConsultarDashboardUseCase consultarDashboardUseCase) {
        this.eventPublisher = eventPublisher;
        this.messagingTemplate = messagingTemplate;
        this.consultarDashboardUseCase = consultarDashboardUseCase;
    }

    @Override
    public void notificarAtualizacao() {
        eventPublisher.publishEvent(new AtualizacaoDashboardEvent());
    }

    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    @EventListener
    public void enviarParaDashboard(AtualizacaoDashboardEvent event) {
        try {
            ResumoDashboardResponse resumo = ResumoDashboardResponse.de(
                    consultarDashboardUseCase.obterResumo());
            messagingTemplate.convertAndSend(DESTINO_DASHBOARD, resumo);
        } catch (Exception ex) {
            log.warn("Falha ao publicar evento no WebSocket: {}", ex.getMessage());
        }
    }

    static class AtualizacaoDashboardEvent {
    }
}
