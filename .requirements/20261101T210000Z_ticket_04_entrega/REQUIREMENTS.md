# Ticket 04 — Revisão integrada e entrega local

## As Is
Tickets 01–03 completos em frontend estático, com 14 testes Node/Playwright. A revisão integrada e as instruções finais continuam pendentes. Serena, Lad e a referência tdd-decente.md não estão disponíveis nesta sessão/computador. O primeiro lote não iniciou Edge na sandbox; isso é falha de infraestrutura, sem veredito sobre o produto.

## To Be
Entregar o ticket 04 já autorizado, conforme SPEC e seu registro canônico, preservando as entregas anteriores e sem publicação externa.

## Requirements
1. Percorrer as seis áreas, Centro Dia e os cinco interesses; nenhum link interno quebrado.
2. Revisar desktop e celular, menu, texto longo, erros, teclado e foco; corrigir somente defeitos concretos.
3. Preservar verdade editorial, formulários sem envio/persistência e pendências honestas.
4. Consolidar execução reproduzível, evidências reais e limites no ticket e README.

## Acceptance Criteria
1. Grafo de links internos alcança os destinos existentes e cada destino renderiza corretamente.
2. Conteúdo e controles permanecem dentro do viewport em 320, 390, 768, 1000 e 1440 px; menu e formulário com erro operáveis por teclado. Inspeção de pixels em estados representativos.
3. Os 14 testes anteriores passam; cobertura real dos formulários e editorial reutilizada.
4. Comandos documentados de início/build funcionam, evidências ficam em OSC, sem alegação de hospedagem/publicação.

## Principal Regression Test
`node --test tests/delivery.test.mjs`: navegador real percorre os links e mede o conteúdo renderizado em diferentes larguras. Se houver corte, registra rota/elemento; teste deve falhar antes da correção e passar depois. Sem alteração de comportamento necessária, não se exige RED artificial para revisão de entrega.

## Testing Plan
Reutilizar casos por visitante, empresa, voluntário, apoiador mensal, doador e familiar. Acrescentar percurso integrado e geometria nas larguras limítrofes. Rodar suíte afetada, build e conferir a saída estática; inspecionar capturas reais de menu, texto longo e formulário com erro. Não criar backend/framework.

## Implementation Plan
1. Adicionar testes integrados e executar; identificar defeitos concretos.
2. Corrigir deltas mínimos, se necessários, e repetir provas afetadas.
3. Conferir build/início, capturas e regressões; atualizar registros existentes com resultados/limites.

## Investigação e documentação técnica
O lote final revelou uma corrida no teste institucional: `count()` era chamado imediatamente após o clique, antes da renderização via hashchange. Acrescentada espera pelo h1 de Projetos antes de contar as ações; nenhuma mudança no produto. Referência oficial consultada em 01/11/2026: [Playwright Locator](https://playwright.dev/docs/api/class-locator), métodos `count` e `waitFor`. A primeira prova do foco no teste novo também foi corrigida para usar Tab real antes de conferir `:focus-visible`, em vez de foco programático após clique.
