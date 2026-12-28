# 04 — Revisão integrada e entrega da prévia local

Status: Concluído e validado localmente em 01/11/2026.
Fonte: [SPEC](../../../SPEC.md), Testing Decisions e AC01–AC14.

## Resultado

Uma versão integrada que o usuário consiga abrir localmente, navegar e avaliar, com ajustes materiais de apresentação resolvidos, instruções reproduzíveis e limites da demonstração explícitos.

## Escopo

- Completar os destinos e ligações entre as entregas de 01–03; eliminar links internos quebrados, convites sem ação e estados provisórios que impedem a avaliação.
- Revisar responsividade, legibilidade, hierarquia, foco e consistência das seis áreas e do detalhe do Centro Dia.
- Ajustar problemas concretos de layout, navegação e feedback encontrados na revisão, sem ampliar o produto ou acrescentar recursos futuros.
- Garantir que a ausência de logo, fotos, contatos e documentos tenha tratamento coerente; não esconder essas pendências com conteúdo fictício.
- Consolidar instruções de instalação/execução local, requisitos da stack, endereço de acesso e limites conhecidos. Manter instruções e evidências dentro de OSC.
- Entregar a prévia com referência à SPEC e à fila, indicando que painel, pagamentos e Lovable são evoluções futuras. Não publicar, contratar ou criar projeto externo.

## Critérios observáveis

1. As seis áreas, o detalhe do Centro Dia e os cinco caminhos de interesse podem ser percorridos sem links internos quebrados (AC01).
2. Em desktop e celular, conteúdo, menu aberto, formulário com erro e página com texto longo permanecem legíveis e operáveis, sem cortes ou sobreposição material; teclado, foco e rótulos funcionam (AC12).
3. A prévia mantém os comportamentos/editorial de AC02–AC11 e AC13; preservar verificações já válidas e reexecutar o que tiver sido afetado por ajustes.
4. A aplicação pode ser iniciada por instruções reproduzíveis, com arquivos e evidências dentro de OSC; o resultado é identificado como prévia local, sem alegação de publicação na Lovable (AC14).
5. A revisão registra evidências reais da aplicação, sem apresentar render de outra superfície como prova. Nenhuma checagem é declarada aprovada antes de executada.

## Dependências por etapa

- Revisão de uma superfície: pode começar assim que ela estiver implementada em 01, 02 ou 03.
- Verificação integrada final: requer os destinos e contratos dos três tickets implementados e disponíveis no mesmo runtime local.
- Publicação e dados reais pendentes: não são pré-requisitos desta entrega, pois estão fora do escopo.

## Verificação focal

- Iniciar pela instrução entregue e executar compilação/checagens pertinentes da stack.
- Fazer um percurso integrado: Home → Quem Somos → Projetos → Centro Dia → parceria; depois clube, doação, voluntariado, contato e Transparência.
- Conferir desktop e celular em dimensões registradas, usando estados que possam revelar problemas: menu móvel aberto, texto extenso e mensagem de erro. Capturar somente evidências representativas, após renderização estável.
- Consolidar navegação, formulários, ausência de transmissão/persistência e conteúdo fiel com as provas anteriores; repetir apenas o necessário após correções.
- Registrar resultado, limitações e caminho de execução no próprio ticket/instrução de entrega. Não abrir novo ciclo de testes por alteração puramente administrativa.

## Fora do escopo

Redesenho da marca, CMS, pagamentos, deploy, projeto Lovable, domínio, métricas de campanha ou qualquer ativação operacional.

## Registro de execução

Prévia integrada entregue no checkout existente, preservando código, textos e identidade dos tickets 01–03. A inspeção não encontrou defeito material do site que exigisse alteração no frontend. Acrescentados dois testes integrados em `tests/delivery.test.mjs`; corrigidas esperas de renderização em dois testes anteriores, que contavam elementos imediatamente após o clique antes de `hashchange` concluir. A correção espera pelo h1 do destino, sem sleeps ou mudança de expectativa. Referência técnica: [Playwright Locator](https://playwright.dev/docs/api/class-locator).

### Verificação e resultado

- Comando final: `$env:EVIDENCE_ROUND = 'ticket-04-final'; node --test tests/*.test.mjs` — **16/16 PASS**, Node 24.22.1, Microsoft Edge headless 156.0.4314.58. Inclui os 14 testes dos tickets 01–03 e dois integrados novos. As duas primeiras rodadas completas revelaram as corridas de sincronização dos testes institucional/participação; o lote final passou após corrigi-las. Não houve RED de defeito do produto nem alteração de comportamento para alegar TDD de nova funcionalidade.
- Navegação: 14 endereços alcançados pelo grafo real de links, incluindo seis áreas, Centro Dia, quatro páginas de participação e assuntos de clube/doação/Centro Dia. Nenhum destino desconhecido, resposta HTTP de erro, erro de JavaScript ou requisição externa no percurso. Resultado em `evidence/ticket-04/ticket-04-final/navigation.json`.
- Responsividade: 11 páginas em 320, 390, 768, 1000 e 1440 px, alturas 844/1000, DPR 1, tema claro, movimento reduzido. Conteúdo/controles sem cortes ou overflow; formulários com erro focam Nome; menu móvel percorrido por Tab até Contato, foco visível e retorno ao conteúdo após Enter. Resultado em `layout.json` no mesmo diretório.
- Personas preservadas: visitante institucional, empresa, voluntário, apoiador mensal, doador e familiar interessado. Regressões confirmam conteúdo/editorial de AC02–AC11/AC13, validação/correção/conclusão/descarte/recarga e ausência de requests durante os três formulários. Cookies, localStorage, sessionStorage e IndexedDB vazios.
- Inspeção real dos pixels por `view_image`: Home desktop, Quem Somos com texto longo em 320 px, empresa com erros em 320 px e menu aberto com foco no Contato em 320 px, em `evidence/ticket-04/round-01/`. Hierarquia, espaçamento, avisos, campos, erros e foco legíveis, sem sobreposição material. Conteúdo e CSS são idênticos à rodada final, conforme hashes. Capturas finais adicionais em `evidence/ticket-04/ticket-04-final/`; demais páginas em 390/1440 px nas regressões dos tickets 01–03.
- Build: `node scripts/build.mjs` — **PASS**. Os quatro arquivos de `dist/` foram comparados byte a byte com a aplicação validada; idênticos.
- Execução: `node scripts/serve.mjs` com `PORT=4175` iniciou e respondeu HTTP 200 em instância temporária, encerrada após a prova. Porta padrão 4173 já tinha uma prévia em execução: seus quatro arquivos públicos foram comparados com este projeto, com resultado idêntico. Acesso: **http://127.0.0.1:4173**. Instruções de instalação, execução e porta alternativa no README.
- Ambiente: Edge e conexão ao servidor do host exigiram execução fora da sandbox. Falhas iniciais de inicialização/EACCES eram de infraestrutura; nenhuma foi contabilizada como prova do produto. Serena/Lad e o arquivo compartilhado tdd-decente.md indisponíveis; execução direta com runner existente, sem framework adicional, subagentes, CI ou serviços externos.

### Entrega e limites

Critérios 1–5 deste ticket satisfeitos; revisão integrada de AC01–AC14 concluída no recorte da prévia local. Todos os arquivos e evidências permanecem em OSC. README, SPEC e índice atualizados. Pendências de logo/fotos autorizadas, contatos reais, documentos, valor do clube e recebimento continuam explícitas, sem bloquear a avaliação. Aprovação visual pelo responsável e futuras etapas de CMS, pagamento e Lovable permanecem posteriores. Nenhuma publicação/deploy foi feita.
