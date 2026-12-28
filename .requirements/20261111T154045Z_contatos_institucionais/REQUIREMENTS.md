# Contatos institucionais

## As Is
Contato apresenta canais ainda não fornecidos, sem links.

## To Be
Exibir os dados enviados pelo responsável na imagem de 11/11/2026.

## Requirements
1. Exibir diretoria.eumeimporto@gmail.com com mailto e (19) 98719-7652 com tel:+5519987197652.
2. Retirar avisos de canais ausentes; preservar o formulário demonstrativo sem envio.

## Acceptance Criteria
1. Links visíveis na tela Contato e nos assuntos de participação, com destinos exatos.
2. Nenhum aviso de contato ausente; formulário mantém aviso de demonstração.

## Principal Regression Test
node --test --test-name-pattern='convites da Home' tests/participation.test.mjs
Teste existente percorre Home/Centro Dia até Contato e verifica links renderizados. Deve falhar antes por ausência dos links e passar após a alteração.

## Testing Plan
Executar teste principal, suíte existente e build estático. Nenhum contato será enviado. Serena e Lad indisponíveis nesta sessão.

## Implementation Plan
Atualizar os dados centralizados, renderizar links diretos, retirar aviso desatualizado e atualizar documentação. Validar o fluxo com a suíte existente.

## Validation Results
Red: teste principal falhou pela ausência do link de e-mail (timeout do locator). Green: node --test tests/*.test.mjs — 18 testes aprovados, incluindo contatos renderizados e formulários. Build: node scripts/build.mjs concluído. Sintaxe: node --check para app.js e content.js aprovada. npm indisponível no PATH; comandos Node equivalentes utilizados. Evidências em evidence/ticket-03/contatos-institucionais/.
