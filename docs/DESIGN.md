# Design do Projeto piggbank

## Vis�o geral

O `piggbank` � um dashboard financeiro para PMEs que oferece vis�o de m�tricas de receita, despesas e fluxo de caixa com filtro global por per�odo.

O objetivo do design � garantir:
- arquitetura clara e modular
- separa��o entre UI e l�gica de dados
- uso consistente de componentes `shadcn/ui`
- valida��o de intervalo de datas no cliente
- atualiza��o de m�tricas e tabela via mesmo filtro

## Principais camadas

### 1. Camada de apresenta��o

- `src/app/dashboard/page.tsx`
  - rota do dashboard
  - layout global e navega��o
  - responsabilidade: composi��o de p�gina

- `src/components/dashboard/DashboardWithFilters.tsx`
  - componente cliente que controla o estado do filtro e o carregamento
  - exibe t�tulo, filtro de per�odo, cart�es de m�tricas e tabela de transa��es
  - usa `useEffect` para recarregar dados quando o per�odo muda

### 2. Componente de filtro de datas

- `src/components/DateRangeFilter/DateRangeFilter.tsx`
  - `Popover` que exibe o `Calendar` do `react-day-picker`
  - controla sele��o tempor�ria separada do valor aplicado
  - valida:
    - intervalo inv�lido
    - data futura
    - per�odo maior que 12 meses
  - suporta limpar sele��o e aplicar somente intervalos v�lidos

### 3. Camada de dados e m�tricas

- `src/lib/api.ts`
  - ponto central de acesso a dados
  - exp�e `getInitialDashboardDateRange`, `getTransactions`, `getMetrics`
  - filtra transa��es por data antes de gerar m�tricas

- `src/lib/metrics.ts`
  - deriva��o de KPIs a partir de transa��es filtradas
  - mant�m l�gica de c�lculo isolada da UI

- `src/lib/date.ts`
  - utilit�rios de data com `date-fns`
  - regras de valida��o e par�metros padr�o

## Fluxo de dados

1. `DashboardWithFilters` inicializa `dateRange` com `getInitialDashboardDateRange()`.
2. Ao renderizar, `useEffect` chama `getMetrics({ dateRange })` e `getTransactions({ dateRange })` em paralelo.
3. `api.ts` filtra a lista `mockTransactions` com `from` e `to` do intervalo.
4. `computeMetrics` calcula os resumos das m�tricas com os mesmos dados filtrados.
5. A UI reflete `metrics` e `transactions` correspondentes ao intervalo atual.

## Estrat�gia de UX

### Comportamento desejado

- o filtro de per�odo � global para todo o dashboard
- a data exibida no bot�o deve mostrar o intervalo aplicado
- apenas intervalos v�lidos permitem o clique em `Aplicar`
- mensagens de erro devem ser claras e preventivas
- o loading � mostrado enquanto o dashboard atualiza

### Crit�rios de valida��o

- `from` n�o pode ser maior que `to`
- intervalo m�nimo e m�ximo s�o tratados pelo utilit�rio
- datas no futuro n�o s�o permitidas
- sele��o parcial deve ser poss�vel enquanto o usu�rio escolhe o intervalo

## Estrutura de componentes

- `DashboardWithFilters`
  - `DateRangeFilter`
  - `MetricsCard[]`
  - `TransactionsTable`

- `DateRangeFilter`
  - `PopoverTrigger`
  - `PopoverContent`
  - `Calendar`
  - bot�es `Limpar` e `Aplicar`

## Regras de implementa��o

- usar `TypeScript strict` sem `any`
- componentes de UI reutiliz�veis via `src/components/ui/`
- logicamente separar dados de apresenta��o
- evitar importa��es diretas de `mockTransactions` na UI
- manter o dashboard como `Client Component` apenas quando necess�rio

## �reas de aten��o

- atualmente o filtro est� implementado em cliente, sem URL params ou persist�ncia
- o design prev� evolu��o para:
  - presets de intervalo
  - filtros adicionais (categoria, tipo de transa��o)
  - exporta��o de relat�rios
  - modo mobile aprimorado

## Limita��es conhecidas

- n�o h� backend real: dados s�o mockados em `src/data/mock.ts`
- n�o existe autentica��o nem multi-tenant
- o foco atual � MVP de dashboard e filtro por per�odo

## Crit�rios de aceita��o para o design

- o dashboard deve mostrar o intervalo correto no bot�o do filtro
- m�tricas e tabela devem ser recarregadas ao aplicar novo intervalo
- valida��es de data devem impedir intervalos inv�lidos e futuros
- loading deve ser exibido durante a busca de dados
- o c�digo deve seguir a arquitetura de camadas descrita
