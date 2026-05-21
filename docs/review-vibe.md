# Review Vibe — Filtro Período

## Resumo Geral
A implementação introduz um filtro de período global para o dashboard, com um novo componente cliente em `src/components/DateRangeFilter/DateRangeFilter.tsx` e uma wrapper de dashboard em `src/components/dashboard/DashboardWithFilters.tsx`. O filtro agora atualiza `getTransactions(filters)` e `getMetrics(filters)` usando `DashboardFilters.dateRange`, alinhando a funcionalidade com o PRD e com o escopo do SPEC.

## Pontos positivos
- Reutiliza `Calendar` de `src/components/ui/calendar.tsx` e os helpers de `src/lib/date.ts`.
- `getTransactions(filters)` aplica o filtro de intervalo de datas de forma inclusiva.
- `getMetrics(filters)` calcula métricas a partir das transações filtradas.
- O componente `DateRangeFilter` cobre validações de datas futuras e limite máximo de 12 meses.
- O dashboard passou a ter um filtro global com estado centralizado em `DashboardWithFilters`.
- O layout do painel já foi adaptado para responsividade básica (`grid-cols-1 md:grid-cols-4`).
- Há tratamento de estado vazio na tabela de transações, conforme exigido.

## Problemas encontrados
### Alta prioridade
- Existe um componente duplicado em `src/components/dashboard/DateRangeFilter.tsx` e teste associado que não são usados pela nova implementação. Isso cria ambiguidade e deve ser removido ou consolidado.
- A cobertura de testes ainda está insuficiente: a implementação não possui testes de integração que verifiquem o fluxo de filtro global, nem testes do `DashboardWithFilters`.

### Média prioridade
- `DateRangeFilter` implementa sua própria lógica de `selectionPhase`, o que pode ser redundante em relação ao comportamento nativo do `react-day-picker` em modo range.
- A mensagem de validação genérica para intervalo inválido não diferencia claramente ocasiões de `início > fim` e `início = fim`.
- O carregamento dos dados em `DashboardWithFilters` é totalmente client-side, o que deixa o dashboard vazio até o primeiro efeito rodar. Isso é aceitável, mas deve ser documentado como tradeoff.

### Baixa prioridade
- A prop `dateRange` chega via estado local no wrapper, em vez de ser passada pelo servidor. Se o projeto evoluir para SSR mais forte, esse ponto pode precisar ser revisado.
- O botão do filtro exibe apenas o intervalo na versão mobile como `DD/MM/YYYY...`; poderia ser mais explícito em telas pequenas com um label adicional.

## Sugestões
- Remover ou unificar o arquivo antigo `src/components/dashboard/DateRangeFilter.tsx` e seu teste para evitar conflito de nomes.
- Adicionar testes de unidade e integração para:
  - `getTransactions(filters)` e `getMetrics(filters)` com intervalos diferentes.
  - `DateRangeFilter` com seleção de início/fim, erro de datas futuras, erro de intervalo maior que 12 meses e botão `Aplicar` desabilitado.
  - `DashboardWithFilters` validando o recarregamento de métricas e transações ao alterar o período.
- Ajustar a mensagem de validação para comunicar especificamente quando `início = fim` e quando `início > fim`.
- Validar teclado e foco no `Popover`/`Calendar` no componente de filtro para garantir acessibilidade plena.
- Considerar manter a inicialização do range em um helper compartilhado para evitar lógica duplicada entre page e wrapper cliente.

## Checklist final
- [ ] Build
- [ ] Testes
- [ ] Linter
- [ ] Acessibilidade
