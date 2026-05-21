# Review Spec — Filtro Período

## Spec Compliance
- [CRITICAL] O novo filtro atende ao escopo principal do Spec Doc: filtro global, seleção de intervalo, atualização de KPIs e transações. No entanto, há uma discrepância de implementação importante: o arquivo antigo `src/components/dashboard/DateRangeFilter.tsx` permanece no código e cria ambiguidade sobre qual componente é o válido.
  - Sugestão: remover ou consolidar o componente duplicado e manter apenas `src/components/DateRangeFilter/DateRangeFilter.tsx`.
- [MEDIUM] O spec documenta validações de intervalo e limite máximo, mas a cobertura de erro do UI não está totalmente refletida no código de teste. O componente atual valida corretamente `início > fim`, `início = fim`, datas futuras e limite de 12 meses, mas esses fluxos não têm testes dedicados.
  - Sugestão: adicionar testes de UI para cada caso de validação especificado.
- [MEDIUM] O Spec Doc menciona `DashboardFilters` e `DateRange`; a implementação usa `DashboardFilters` na API e `DateRange` no componente, o que está correto. Ainda assim, não há nenhuma validação explícita de esquema ou erro 422/400 no fluxo atual, pois a validação é feita no cliente.
  - Sugestão: documentar a decisão de validação client-side e garantir que o serviço rejeite filtros inválidos caso a API for exposta.

## Architecture
- [CRITICAL] Há uma inconsistência de camada causada pelo componente legacy `src/components/dashboard/DateRangeFilter.tsx` coexistindo com `src/components/DateRangeFilter/DateRangeFilter.tsx`. Isso viola o princípio de clareza de módulo e mantém lógica duplicada no repositório.
  - Sugestão: remover o arquivo antigo ou refatorar para que ele seja reutilizado pela nova estrutura.
- [LOW] `DashboardWithFilters` é um wrapper cliente e não há violação clara de separação de camadas. A abordagem de manter estado local no dashboard está alinhada com o Spec Doc.
- [LOW] `getTransactions` e `getMetrics` chamam o mock diretamente no serviço, que é aceitável para esta base de código, mas se o projeto evoluir para backend real, será preciso encapsular melhor a fonte de dados.

## Code Quality
- [HIGH] `DateRangeFilter` é um componente grande (>50 linhas) que mistura UI, lógica de abertura/fechamento de popover, estado temporário e validação. Isso aumenta a complexidade e dificulta teste e manutenção.
  - Sugestão: extrair validação e estado temporário para hooks ou utilitários menores; separar o bloco de erro/estado em componentes auxiliares.
- [CRITICAL] Há duplicação efetiva dentro do repositório devido ao arquivo antigo `src/components/dashboard/DateRangeFilter.tsx` e à nova implementação. Mesmo que o código do novo componente esteja correto, a presença de dois componentes com o mesmo nome é um problema de qualidade.
- [MEDIUM] `DateRangeFilter` usa `useMemo` para valores derivados simples (`hasFutureDate`, `rangeTooLong`, `errorMessage`) onde poderia simplesmente calcular em linha. Isso não é um bug, mas adiciona complexidade desnecessária.
- [MEDIUM] A mensagem de erro é genérica para `início = fim` e `início > fim`; o spec diferencia ambos, então a UX pode ser melhorada.

## Performance
- [LOW] `DashboardWithFilters` executa `getMetrics` e `getTransactions` em paralelo no efeito de `dateRange`, que é adequado. Não há problema de N+1 nem de overfetching na forma atual.
- [LOW] O componente cliente carrega os dados após a montagem, o que gera um render inicial vazio. Isso não é um problema de performance grave, mas pode ser usado como área de melhoria de UX com skeletons ou SSR incremental.

## Security & LGPD
- [NONE] Não há problemas de segurança ou LGPD evidentes no conjunto de mudanças analisado. Não existem secrets hardcoded, logs de PII ou manipulação de SQL.

## Test Coverage
- [HIGH] A camada de UI não tem testes fortes o suficiente. O novo `src/components/DateRangeFilter/DateRangeFilter.test.tsx` cobre apenas renderização básica e não interage com seleção de data, erros ou validação de `Aplicar`.
  - Sugestão: adicionar testes para seleção de datas, erro de intervalo, erro de datas futuras, limite de 12 meses, botão `Aplicar` desabilitado e fluxo de `onChange`.
- [MEDIUM] Existe cobertura de API em `src/lib/api-filter.test.ts`, o que é positivo, mas falta validação de `DashboardWithFilters` e do caminho completo de dashboard.
- [MEDIUM] Testes atuais usam nomes pouco específicos em alguns casos e não verificam a mudança real de estado do componente.

## Resumo de ações recomendadas
- Remover o componente duplicado `src/components/dashboard/DateRangeFilter.tsx` e seu teste legado.
- Fortalecer testes de UI do filtro e adicionar cobertura de integração para `DashboardWithFilters`.
- Evoluir o componente `DateRangeFilter` para dividir a validação em hooks/utilitários menores, reduzindo a complexidade do componente.
- Ajustar mensagens de erro para explicitar `início = fim` vs `início > fim`, conforme regra de negócio.
- Documentar claramente a decisão de validação client-side e o comportamento esperado quando filtros inválidos chegarem à API.
