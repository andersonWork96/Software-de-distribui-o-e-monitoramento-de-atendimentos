# FlowPay — Software de Distribuição e Monitoramento de Atendimentos

Solução completa para distribuição automática de atendimentos em uma central de relacionamento, com dashboard de monitoramento em tempo real.

---

## 🚀 TL;DR — Rodando em 1 minuto

### Caminho recomendado (Docker)
Requisito: apenas **Docker Desktop** instalado.

```bash
docker compose up --build
```

Depois abra no navegador:

| Serviço | URL |
|---|---|
| 🖥️ **Dashboard (app principal)** | **http://localhost:8081** |
| 📘 Swagger (testar API) | http://localhost:8080/swagger-ui.html |
| ❤️ Health check | http://localhost:8080/actuator/health |

Para parar: `Ctrl+C` no terminal, depois `docker compose down`.

### Caminho alternativo (sem Docker)
Requisitos: **Java 17** e **Node.js 20+** (Maven NÃO precisa — o projeto inclui Maven Wrapper).

Em **dois terminais separados**:

```bash
# Terminal 1 — Backend
cd backend
./mvnw spring-boot:run          # Linux / macOS
.\mvnw.cmd spring-boot:run      # Windows
```

```bash
# Terminal 2 — Frontend
cd frontend
npm install
npm run dev
```

Depois abra:

| Serviço | URL |
|---|---|
| 🖥️ **Dashboard (app principal)** | **http://localhost:5173** |
| 📘 Swagger | http://localhost:8080/swagger-ui.html |

> ⚠️ **Atenção às portas:** no modo Docker o frontend fica em **8081** (Nginx em produção). No modo dev com `npm run dev`, o frontend fica em **5173** (Vite dev server). Escolha UM modo — não rode os dois ao mesmo tempo.

---

## Regras de negócio

- **Times de atendimento**
  - `CARTOES` — "Problemas com cartão"
  - `EMPRESTIMOS` — "Contratação de empréstimo"
  - `OUTROS` — demais assuntos
- **Limite por atendente**: 3 atendimentos simultâneos
- **Fila FIFO**: se todos os atendentes do time estão ocupados, o atendimento entra em fila e é atribuído automaticamente quando um atendente libera uma vaga
- **Balanceamento**: a atribuição escolhe o atendente de menor carga dentro do time correto

---

## Stack técnica

| Camada | Tecnologias |
|---|---|
| Backend | Java 17 · Spring Boot 3.2 · Spring Data JPA · Spring WebSocket (STOMP) · H2 (in-memory) · springdoc OpenAPI |
| Frontend | React 18 · TypeScript · Vite · TailwindCSS · React Query · Zustand · STOMP.js |
| Infra | Docker · docker-compose · Nginx (serve o build e faz proxy da API/WS) |
| Qualidade | JUnit 5 · Spring Boot Test · Bean Validation · GlobalExceptionHandler |

---

## Arquitetura

```
┌─────────────────────────┐        ┌─────────────────────────────────────────┐
│ React SPA (Nginx :80)   │  HTTP  │ Spring Boot API (8080)                  │
│ Dashboard + formulários │◀──────▶│  ├── REST /api/atendimentos             │
│ React Query + STOMP     │   WS   │  ├── REST /api/atendentes               │
│                         │◀──────▶│  ├── REST /api/dashboard                │
└─────────────────────────┘        │  └── STOMP /ws → /topic/dashboard       │
                                   │        │                                │
                                   │        ▼                                │
                                   │  DistribuicaoService (transacional)     │
                                   │   ├── lock pessimista em Atendente      │
                                   │   └── fila FIFO persistida (JPA)        │
                                   │                                         │
                                   │  DashboardService (KPIs agregados)      │
                                   │                                         │
                                   │  H2 (in-memory)                         │
                                   └─────────────────────────────────────────┘
```

**Decisões técnicas:**
- Fila persistida em banco (vs. memória): sobrevive a restart e é horizontalmente escalável.
- Lock pessimista (`SELECT ... FOR UPDATE`) no atendente evita atribuir o mesmo slot a duas requisições concorrentes.
- Eventos enviados via WebSocket só após `AFTER_COMMIT` — clientes nunca vêem estado inconsistente.
- `DistribuicaoService` concentra todas as regras; controllers são finos.
- DTOs separados (records) mantêm API desacoplada do modelo JPA.

---

## Como rodar

### Com Docker (mais simples)
```bash
docker compose up --build
```
- Dashboard: http://localhost:8081
- API: http://localhost:8080
- Swagger: http://localhost:8080/swagger-ui.html

### Localmente (desenvolvimento)

**Backend** (requer Java 17 — Maven NÃO precisa estar instalado, o projeto inclui o Maven Wrapper)
```bash
cd backend
# Windows:
.\mvnw.cmd spring-boot:run
# Linux / macOS:
./mvnw spring-boot:run
```
- API em http://localhost:8080
- H2 Console em http://localhost:8080/h2-console (jdbc:h2:mem:flowpay, user `sa`, senha vazia)

**Frontend**
```bash
cd frontend
npm install
npm run dev
```
- App em http://localhost:5173 (proxy já apontando para a API)

---

## Endpoints principais

| Método | Rota | Descrição |
|---|---|---|
| POST | `/api/atendimentos` | Cria atendimento e distribui ou enfileira |
| PATCH | `/api/atendimentos/{id}/finalizar` | Finaliza e libera o atendente (puxa o próximo da fila) |
| GET | `/api/atendimentos?status=&time=` | Lista com filtros |
| POST | `/api/atendentes` | Cadastra novo atendente |
| GET | `/api/atendentes` | Lista atendentes com carga atual |
| PATCH | `/api/atendentes/{id}/status?ativo=true` | Ativa ou desativa atendente |
| GET | `/api/dashboard/resumo` | KPIs agregados para o dashboard |
| GET | `/api/dashboard/assuntos` | Lista assuntos → time |
| WS | `/ws` → `/topic/dashboard` | Push de eventos em tempo real |

Documentação interativa (Swagger UI): `/swagger-ui.html`.

---

## Dados de seed

Na primeira execução são criados 6 atendentes (2 por time):

- **Cartões**: Ana Souza, Bruno Lima
- **Empréstimos**: Carla Dias, Diego Alves
- **Outros**: Eduarda Rocha, Felipe Martins

---

## Testes

```bash
cd backend
mvn test
```

Cobre os cenários críticos:
- Distribuição direta quando há atendente livre
- Enfileiramento ao atingir limite de 3 por atendente
- Puxar próximo da fila ao finalizar
- Roteamento por assunto
- Balanceamento entre atendentes

---

## Estrutura do projeto

```
.
├── backend/
│   ├── src/main/java/com/flowpay/distribuicao/
│   │   ├── config/              CORS, WebSocket, OpenAPI, seed
│   │   ├── dominio/             Atendente, Atendimento, TipoTime, repositories
│   │   ├── aplicacao/           DistribuicaoService, DashboardService
│   │   ├── api/                 Controllers REST + DTOs
│   │   └── infra/               GlobalExceptionHandler
│   ├── src/test/…               JUnit 5
│   ├── pom.xml
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── api/                 axios client + endpoints
│   │   ├── hooks/               WebSocket, formatadores
│   │   ├── componentes/         layout, dashboard, ui, forms
│   │   ├── paginas/             Dashboard, Atendimentos, Atendentes
│   │   ├── tipos/               contratos TS
│   │   └── App.tsx
│   ├── package.json
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml
└── README.md
```

---

## Possíveis evoluções

- Autenticação (Spring Security + JWT) com perfis Gestor/Atendente
- Persistência em PostgreSQL + Flyway/Liquibase
- Testes E2E (Playwright) e de concorrência com múltiplas threads
- Métricas Prometheus/Grafana via Actuator
- Mensageria (RabbitMQ/Kafka) para desacoplar distribuição em múltiplas instâncias

---

Desenvolvido como solução para o desafio técnico da FlowPay.
