import { useEffect } from "react";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";
import { useQueryClient } from "@tanstack/react-query";
import type { ResumoDashboardResponse } from "../tipos";

export function useDashboardSocket() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const client = new Client({
      webSocketFactory: () => new SockJS("/ws"),
      reconnectDelay: 4000,
      debug: () => {},
      onConnect: () => {
        client.subscribe("/topic/dashboard", (message) => {
          try {
            const resumo = JSON.parse(message.body) as ResumoDashboardResponse;
            queryClient.setQueryData(["dashboard", "resumo"], resumo);
            queryClient.invalidateQueries({ queryKey: ["atendimentos"] });
            queryClient.invalidateQueries({ queryKey: ["atendentes"] });
          } catch (err) {
            console.warn("Falha ao processar mensagem do WebSocket", err);
          }
        });
      },
    });

    client.activate();
    return () => {
      void client.deactivate();
    };
  }, [queryClient]);
}
