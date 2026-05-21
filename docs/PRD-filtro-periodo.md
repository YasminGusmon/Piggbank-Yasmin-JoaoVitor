# PRD: Filtro de Período Dashboard PiggBank

## Overview

**Feature:** Implementação de filtro global por período para o dashboard financeiro.

**Status:** Draft

**Owner:** [Seu nome]

**Created:** 2026-05-16

**Updated:** 2026-05-16

---

## Contexto

Hoje o dashboard exibe métricas financeiras considerando automaticamente os últimos 30 dias.

Existe apenas um placeholder visual:

```txt
Últimos 30 dias
```

Apesar da estrutura de filtros existir (`DashboardFilters`), a implementação atual não aplica nenhum filtro real nos dados.

Consequentemente:

- métricas usam todas as transações
- tabela exibe todos os dados
- o usuário não consegue personalizar análises

---

## Problema

Usuários de PMEs precisam analisar diferentes períodos:

- fechamento mensal
- semanas específicas
- períodos personalizados
- acompanhamento de sazonalidade

Hoje o sistema impede essas análises porque o período é fixo.

---

## Objetivos

- Permitir seleção personalizada de intervalo
- Aplicar filtro em todo dashboard
- Manter consistência entre KPIs e tabela
- Preparar arquitetura para componentes futuros

---

## Métricas de sucesso

### Adoção

- >20% das sessões utilizam o filtro

### Uso de presets

- ≥50% usando atalhos rápidos

### Performance

- p90 <1s

### Qualidade UX

- reduzir mis-taps mobile em 30%

### Confiabilidade

- erros <1%

---

## Escopo

### Incluído

- filtro global dashboard
- data inicial
- data final
- atualização de KPIs
- atualização da tabela
- validação de períodos
- mobile responsivo básico
- estado vazio

### Não incluído

- exportações
- comparação entre períodos
- analytics avançado
- filtros por widget
- persistência backend

---

## Estado Atual Descoberto

### Fluxo atual

```ts
getMetrics(filters)

getTransactions(filters)
```

Problema:

```ts
getTransactions(_filters)
```

recebe filtro mas ignora parâmetros.

Resultado:

todos os dados são retornados.

---

## Regras descobertas

### Validação atual

```ts
isValidDateRange()
```

Hoje:

- início > fim → inválido
- início = fim → inválido
- período vazio → inválido

---

### Limite máximo

```ts
MAX_DATE_RANGE_MONTHS
```

Atual:

```txt
12 meses
```

---

### Datas futuras

Existe:

```ts
isDateInFuture()
```

Mas não existe tratamento visual.

---

### Seleção parcial

Hoje não existe suporte para:

- somente início
- somente fim

---

## Fonte de Dados

Atualmente:

```ts
Transaction.date
```

Não existe distinção entre:

- criação
- liquidação
- processamento
- compensação

Risco:

inconsistência futura em KPIs.

---

## UX Atual

Não existem:

- filtros reais
- loading
- spinner
- skeleton
- URL params
- persistência
- botão Aplicar
- presets

Existe apenas:

```txt
Últimos 30 dias
```

hardcoded.

---

## Mobile e acessibilidade

Pontos positivos:

- react-day-picker
- teclado
- foco acessível

Limitações:

- popover fixo
- targets pequenos
- UX limitada em celular

Recomendações:

- modal fullscreen mobile
- aumentar área de toque
- exibir um mês
- botões:
  - Aplicar
  - Limpar
  - Hoje
  - Últimos 7 dias
  - Últimos 30 dias

---

## Hipóteses

Hipótese principal:

"Um datepicker otimizado para mobile aumenta uso e reduz erros."

Sub-hipóteses:

- presets serão mais usados
- mobile prefere modal

---

## Riscos

### Técnicos

- timezone inconsistente
- grandes intervalos
- cache incorreto
- ausência de paginação

### Negócio

- KPIs incorretos
- baixa adoção
- UX confusa

### Operacionais

- ausência de telemetria
- múltiplos requests
- rollback complexo

---

## Dependências

- calendar.tsx
- DashboardFilters
- date.ts
- api.ts
- metrics.ts

---

## Decisões pendentes

Definir:

### Dados

- semântica da data
- timezone oficial
- tratamento DST

### Regras

- permitir datas futuras?
- mínimo de dias?
- início=fim é válido?

### UX

- auto-apply?
- botão aplicar?
- presets?
- persistência?

### Arquitetura

- URL
- localStorage
- cache
- paginação

---

## Critérios de sucesso

- dashboard sincronizado
- métricas corretas
- filtros funcionando
- mobile responsivo
- acessibilidade preservada
- build funcionando
- testes aprovados
