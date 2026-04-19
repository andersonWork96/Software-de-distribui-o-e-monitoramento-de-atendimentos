import type { PassoTutorial } from "./useTutorial";

export const passosDashboard: PassoTutorial[] = [
  {
    titulo: "Bem-vindo ao FlowPay!",
    descricao:
      "Esta e a central de monitoramento em tempo real. Em alguns passos voce vai entender cada parte da tela.",
  },
  {
    alvo: "dashboard-kpis",
    titulo: "KPIs em tempo real",
    descricao:
      "Aqui voce acompanha os numeros-chave: quantos atendimentos estao ativos, quantos aguardam na fila, quantos foram finalizados hoje e o tempo medio de atendimento.",
  },
  {
    alvo: "dashboard-times",
    titulo: "Performance por time",
    descricao:
      "Cada time de atendimento (Cartoes, Emprestimos e Outros) tem 2 atendentes x 3 slots = 6 vagas. O badge lateral mostra quantas vagas estao livres e se o time esta saturado (enfileirando).",
  },
  {
    alvo: "dashboard-ativos",
    titulo: "Atendimentos ativos",
    descricao:
      "Clientes que estao sendo atendidos neste momento. Voce pode buscar por nome e finalizar cada atendimento direto aqui — ao finalizar, o proximo da fila e puxado automaticamente.",
  },
  {
    alvo: "dashboard-fila",
    titulo: "Fila de espera",
    descricao:
      "Quando todos os atendentes de um time estao ocupados, novos clientes entram nesta fila FIFO e sao distribuidos assim que um atendente liberar um slot.",
  },
  {
    alvo: "dashboard-simulador",
    titulo: "Simulador em lote",
    descricao:
      "Precisa demonstrar a fila funcionando? Dispare 7+ atendimentos do mesmo time aqui — os 6 primeiros vao direto pra atendimento e o 7o entra na fila automaticamente.",
  },
  {
    titulo: "Tudo pronto!",
    descricao:
      "Todas as telas atualizam em tempo real via WebSocket. Explore o menu para ver os Atendimentos e Atendentes. Voce pode reabrir este tutorial pelo botao ? no topo direito.",
  },
];

export const passosAtendimentos: PassoTutorial[] = [
  {
    titulo: "Tela de Atendimentos",
    descricao:
      "Aqui voce ve o historico completo de atendimentos da central, com filtros avancados.",
  },
  {
    alvo: "atendimentos-kpis",
    titulo: "Totais por status",
    descricao:
      "Contadores rapidos: quantos atendimentos estao em cada estado (em atendimento, na fila, finalizados) e o total geral.",
  },
  {
    alvo: "atendimentos-pills",
    titulo: "Filtro por status",
    descricao:
      "Clique em qualquer aba para filtrar a tabela por status. O numero ao lado de cada aba mostra quantos atendimentos tem naquele estado.",
  },
  {
    alvo: "atendimentos-busca",
    titulo: "Busca e filtro por time",
    descricao:
      "Pesquise pelo nome do cliente ou filtre por time. Os filtros podem ser combinados entre si.",
  },
  {
    alvo: "atendimentos-form",
    titulo: "Criar novo atendimento",
    descricao:
      "Simule a entrada de um novo cliente. O time e definido automaticamente pelo assunto escolhido.",
  },
];

export const passosAtendentes: PassoTutorial[] = [
  {
    titulo: "Gestao de Atendentes",
    descricao:
      "Esta tela mostra os atendentes cadastrados, a carga atual de cada um e permite ativar/desativar.",
  },
  {
    alvo: "atendentes-kpis",
    titulo: "Visao geral da equipe",
    descricao:
      "Total de atendentes cadastrados, quantos estao ativos agora e o percentual de ocupacao geral (vagas ocupadas / capacidade total).",
  },
  {
    alvo: "atendentes-tabela",
    titulo: "Carga atual de cada atendente",
    descricao:
      "A barra colorida mostra quantos atendimentos cada atendente tem (0 a 3). Quando atinge 3, fica vermelho — o atendente esta no limite e novos atendimentos vao pra fila.",
  },
  {
    alvo: "atendentes-form",
    titulo: "Cadastrar novo atendente",
    descricao:
      "Adicione atendentes aos times. O time define quais assuntos este atendente vai receber automaticamente.",
  },
];
