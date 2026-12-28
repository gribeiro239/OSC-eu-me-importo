# Landing page

## As Is
Home e páginas separadas institucionais, de participação e contato.
## To Be
Landing contínua com Contato separado, conforme pedido autorizado do usuário.
## Requirements
1. Reunir apresentação, Quem Somos, Projetos, Centro Dia, Faça Parte e Transparência.
2. Menu leva às seções sem substituir a landing.
3. Manter formulários demonstrativos em Contato, preservando intenção.
4. Conservar links antigos, histórico, teclado e responsividade.
## Acceptance Criteria
1. Conteúdo presente na Home com um h1.
2. Menu conserva o DOM e posiciona/foca a seção.
3. Apenas Contato apresenta formulários; validação e descarte preservados.
4. Destinos resolvem, menu fecha, sem overflow entre 320 e 1440 px.
## Principal Regression Test
node --test tests/landing.test.mjs: navegador real verifica conteúdo contínuo e identidade do DOM entre âncoras. Antes falha por ausência de Quem Somos na Home.
## Testing Plan
Regressão principal, formulários, histórico, links, teclado, geometria e capturas desktop/mobile. Build.
## Implementation Plan
1. Executar regressão RED.
2. Compor landing e adaptar navegação e contato.
3. Atualizar testes à nova arquitetura, executar suíte e inspecionar capturas.

Serena/Lad indisponíveis. Referência tdd-decente.md da skill não encontrada. Usar runners e testes reais existentes; sem nova API ou dependência.

## Resultado
RED: teste principal falhou por ausência de quem-somos na Home. GREEN: suíte final com 17/17 PASS em Edge headless. Build e igualdade dos quatro arquivos públicos conferidos. Navegação contínua, contato separado, links antigos, teclado, formulários sem rede/armazenamento e geometria de 320 a 1440 px demonstrados. Capturas desktop/mobile inspecionadas em evidence/ticket-04/landing-page-final/. Sem publicação.
