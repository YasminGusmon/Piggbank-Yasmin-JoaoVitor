# Spec Doc: Filtro de Período Dashboard PiggBank

## Overview

**Feature:** Implementação de filtro global por período para sincronizar métricas e transações do dashboard.

**Status:** Draft

**Owner:** [Seu nome]

**Created:** 2026-05-16

**Updated:** 2026-05-16

**Link PRD:** docs/PRD-filtro-periodo.md

**Link Figma:** Não disponível

---

## Goals

- [ ] Goal 1: Permitir seleção personalizada de intervalo de datas
- [ ] Goal 2: Corrigir o filtro atualmente não funcional
- [ ] Goal 3: Habilitar futuras análises por período e novos widgets

---

## Scope & Non-Scope

### In Scope:

- Filtro global do dashboard
- Seleção de data inicial e final
- Atualização de KPIs
- Atualização da tabela de transações
- Validação de intervalo
- Reutilização de calendar.tsx
- Integração com DashboardFilters
- Tratamento mobile básico

### Out of Scope:

- Comparação entre períodos
- Persistência backend
- Exportações
- Analytics avançado
- Filtros individuais por widget

---

## Architecture Decisions

### 1. Reutilizar infraestrutura existente

**Decision:**

Utilizar componentes, tipos e utilitários já existentes.

**Alternatives considered:**

1. Reutilizar calendar.tsx + date.ts — menor duplicação
2. Criar novo componente calendário — maior flexibilidade porém redundante
3. Biblioteca adicional — aumenta dependências

**Rationale:**

- CLAUDE.md exige centralização
- evita lógica duplicada
- reduz manutenção
- mantém padrão atual do projeto

---

### 2. Estado local no dashboard

**Decision:**

Usar estado local inicialmente.

**Alternatives considered:**

1. useState local — simples
2. Context API — maior complexidade
3. Zustand — desnecessário atualmente

**Rationale:**

- projeto não possui hooks globais
- não existe contexto compartilhado
- implementação incremental

---

### API Contract

```txt
GET /dashboard
```

Request:

```json
{
 "dateRange": {
   "from":"2026-05-01",
   "to":"2026-05-31"
 }
}
```

Response (200):

```json
{
 "data":{
   "metrics":[],
   "transactions":[]
 }
}
```

Errors:

```txt
400: intervalo inválido
404: recurso inexistente
422: período excede limite
429: limite excedido
500: erro interno
```

### Database Schema

```sql
-- Sem alterações necessárias
-- Sistema usa dados mockados
```

---

## UI/UX

### Telas afetadas:

- Dashboard principal
- TransactionsTable
- Header do dashboard

### Componentes novos:

DateRangeFilter

Responsável:

- abrir calendário
- selecionar intervalo
- validar datas

---

### Componentes reutilizados:

calendar.tsx

date.ts

DashboardFilters

DateRange

---

### Estados

Loading:

Sem implementação atual

Sugestão futura:

Skeleton

---

Empty:

Exibir:

"Nenhuma transação encontrada para o período selecionado"

---

Error:

Exibir mensagem amigável

---

Success:

Dashboard renderizado com dados filtrados

---

## Test Strategy

### Unitários:

- [ ] valida início > fim
- [ ] valida intervalo máximo
- [ ] valida data futura
- [ ] valida getDefaultDateRange

---

### Integração:

- [ ] getTransactions(filters)
- [ ] getMetrics(filters)

---

### E2E:

- [ ] usuário altera período
- [ ] dashboard atualiza

---

### Edge cases:

- [ ] início igual fim
- [ ] período >12 meses
- [ ] período sem resultados
- [ ] datas futuras

---

## Delivery Checklist

Lista concreta de entregáveis.

### Código:

- [ ] Criar DateRangeFilter.tsx
- [ ] Integrar calendar.tsx
- [ ] Aplicar DashboardFilters
- [ ] Atualizar getTransactions()
- [ ] Atualizar getMetrics()
- [ ] Aplicar validações date.ts

---

### Validações (sensors):

- [ ] Linter passa
- [ ] Build sem erros
- [ ] Testes existentes passam
- [ ] Sem vulnerabilidades críticas

---

### Testes novos:

- [ ] valida intervalo inválido (1/1)
- [ ] valida filtro em métricas (1/1)
- [ ] valida filtro em tabela (1/1)

---

## Rollout Plan

- [ ] Criar feature flag
- [ ] Deploy em staging
- [ ] Teste interno
- [ ] Rollout: 5% → 25% → 50% → 100%
- [ ] Monitorar erros
- [ ] Definir rollback

---

## Risks & Mitigations

| Risco | Probabilidade | Impacto | Mitigação |
|-------|---------------|---------|-----------|
| timezone inconsistente | Média | Alto | normalizar datas |
| intervalo muito grande | Média | Alto | limitar 12 meses |
| falta paginação | Média | Médio | paginação futura |
| UX ruim mobile | Alta | Médio | melhorar responsividade |
| regressão acessibilidade | Média | Alto | testes teclado |

---

## Dependencies

- [ ] calendar.tsx disponível
- [ ] date.ts disponível
- [ ] api.ts funcionando
- [ ] DashboardFilters disponível

---

## Checklist de aprovação

- [ ] Goals claros
- [ ] Scope definido
- [ ] Decisões documentadas
- [ ] API definida
- [ ] Testes cobrem edge cases
- [ ] Rollout definido
- [ ] Riscos mitigados