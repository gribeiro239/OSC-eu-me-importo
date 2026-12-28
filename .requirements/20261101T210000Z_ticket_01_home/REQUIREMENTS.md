# Ticket 01 — Base navegável e Home

## As Is
Somente SPEC.md, Base e fila local; nenhuma aplicação ou runner. Escopo aprovado pelo pedido de execução do ticket 01, sem alteração dos requisitos da SPEC.

## To Be
Home local executável, identidade provisória e navegação das seis áreas. Páginas dos tickets 02/03 explicitamente incompletas.

## Requirements
1. Home explica OSC/Campinas, ações recorrentes, Centro Dia futuro e prioriza empresas; mantém voluntariado e doação.
2. Cabeçalho/rodapé com seis destinos, menu móvel e teclado utilizáveis; detalhe do Centro Dia e participação preparados.
3. Paleta aprovada, assinatura provisória e espaço para fotos futuras, sem fatos/indicadores inventados.
4. Execução local sem backend, credenciais, envio, persistência ou pagamentos.

## Acceptance Criteria
1. Conteúdo e convites visíveis; links chegam ao assunto correspondente.
2. Navegação por clique e teclado, menu abre/fecha/Escape/seleção; acesso direto aos destinos.
3. Desktop e celular renderizados e capturados; conteúdo revisado contra SPEC.
4. `node scripts/serve.mjs` e `node scripts/build.mjs` documentados e verificados.

## Principal Regression Test
`node --test tests/home.test.mjs`: browser real percorre Home, destinos e menu móvel. Red esperado: falta de index/Home antes da implementação. Green: percurso completo passa no HTML/JS reais, sem mocks.

## Testing Plan
Playwright já disponível no runtime para Chromium/Edge headless. Visitante desktop, visitante móvel e visitante de teclado. Verificar CTAs, histórico, rotas diretas, foco, menu, largura e ausência de requisições externas. Inspeção visual das capturas desktop e móvel/menu aberto. Sem runtime ERP: este projeto é independente do Jetta. Serena/Lad indisponíveis; referência tdd-decente não localizada no caminho instalado.

## Implementation Plan
1. Servidor estático restrito aos assets públicos e testes reais; executar red.
2. Conteúdo centralizado, shell, Home e estilos; executar green.
3. Build estático e instruções; revisar capturas e registrar resultados no ticket.

Stack: HTML semântico, CSS, JavaScript ES modules e Node.js nativo; sem dependência de produção. Escolha delegada pela SPEC/ticket. Referências técnicas: https://nodejs.org/api/http.html e https://playwright.dev/docs/library (consultadas em 01/11/2026).
