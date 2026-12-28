# Ticket 02 — Conteúdo institucional, projetos e transparência

## As Is
Ticket 01 entregue: Home, shell responsivo, rotas hash e destinos provisórios. As quatro páginas de 02 exibem conteúdo em construção.

## To Be
Quatro páginas editoriais completas no sistema visual existente, conforme SPEC e ticket 02 já autorizados, sem ampliar requisitos.

## Requirements
1. Quem Somos: história sem datas, missão, Deus/Eu/O Outro/Meio Ambiente, inspiração cristã acolhedora e IBACAMP parceira.
2. Projetos: quatro ações recorrentes, atualizações honestas, Centro Dia futuro com detalhe próprio e oficinas propostas.
3. Transparência: informações/documentos pendentes sem dados ou downloads fictícios.
4. Integrar navegação, retorno e saídas para parceria/contato existentes de 03, preservando Home.

## Acceptance Criteria
1. Visitante lê os pilares, acolhimento e papel da IBACAMP sem vínculos inventados.
2. Visitante distingue recorrente de futuro; detalhe informa ausência de atendimento, inscrições/vagas/data e oficinas ainda não realizadas.
3. Estado vazio legível, sem links de download ou identificadores fabricados.
4. Percurso real Home → Projetos → Centro Dia → Projetos, acesso direto, teclado/menu, desktop/celular e todos os links válidos.

## Principal Regression Test
`node --test tests/institutional.test.mjs`: navegador real visita as páginas, verifica conteúdo editorial e navegação sem mocks. Antes falha por ausência de pilares, ações e estado documental completo; depois passa. Testes sem cópias integrais de parágrafos.

## Testing Plan
Playwright/Edge headless com servidor efêmero existente. Personas: visitante institucional, apoiador do projeto futuro, visitante de transparência e usuário móvel/teclado. Capturas de página longa e estado vazio em desktop/celular; checagem de links, geometria e erros JS/rede externa. Rodar regressão Home e build. APIs de locator/teclado/capturas conferidas em https://playwright.dev/docs/api/class-page e https://playwright.dev/docs/api/class-locator. Serena/Lad indisponíveis; referência tdd-decente ausente no caminho instalado. Sem runtime ERP: projeto independente.

## Implementation Plan
1. Escrever testes observáveis e executar red.
2. Centralizar textos e renderizar páginas usando shell/tokens atuais; executar green.
3. Inspecionar capturas, revisão independente focal, corrigir defeitos materiais e atualizar ticket/índice/README.
