# Ticket 03 — Participação e contato

## As Is
Tickets 01 e 02 implementados em HTML/CSS/JS estático com rotas hash. Faça Parte e Contato são destinos provisórios. Há testes Node + Playwright/Edge e servidor local isolado por runner. Não há Git, Serena ou Lad disponíveis; a referência compartilhada tdd-decente.md não existe neste computador.

## To Be
Executar o ticket 03 autorizado, conforme SPEC AC01 parcial e AC05–AC09, preservando identidade, conteúdo institucional e limites da prévia. Ticket 04 permanece separado.

## Requirements
1. Oferecer caminhos completos de empresa, voluntariado, clube piloto e doação avulsa.
2. Formulários mínimos: empresa (nome, empresa, e-mail, modalidade, mensagem opcional); voluntário (nome, e-mail, interesses, disponibilidade); contato (nome, e-mail, assunto, mensagem).
3. Direcionar convites específicos ao assunto pertinente; Centro Dia continua futuro, sem matrícula, reserva ou garantia de vaga/data.
4. Avisar antes da interação que é demonstração, validar campos com erros associados e foco, concluir sem enviar/persistir dados. Permitir limpar o rascunho.
5. Comunicar contatos, valor do clube e recebimento pendentes, sem criar pagamentos ou dados institucionais.

## Acceptance Criteria
1. Quatro caminhos navegáveis; modalidades financeiras, materiais, serviços e estrutura; interesses/disponibilidade no voluntariado.
2. Clube mensal apoia a OSC como um todo, valor fixo a confirmar; doação avulsa livre com canal pendente; nenhum benefício comercial ou pagamento.
3. Links Home/Projetos e convites de participação resolvem e conservam intenção; seletor de contato inclui todos os assuntos.
4. Vazio, espaços em branco e e-mail inválido impedem conclusão; erros legíveis associados aos campos e primeiro erro recebe foco. Correção permite conclusão demonstrativa inequívoca.
5. Nenhuma requisição de cadastro, cookie, Web Storage ou IndexedDB durante interação; recarga não recupera valores; limpar descarta rascunho. Desktop e celular conservam campos, erro e ação acessíveis.

## Principal Regression Test
`node --test tests/participation.test.mjs`: navegador real acessa os caminhos e interage com formulários da aplicação. Antes deve falhar por ausência dos formulários/destinos completos; depois valida o comportamento, rede e armazenamento reais sem mocks de submissão.

## Testing Plan
Personas: representante de empresa, voluntário, apoiador do clube, doador e familiar interessado no futuro Centro Dia. Cobrir convites, conteúdo, formulário inválido/correção/conclusão, teclado, descarte/recarga, ausência de transmissão/persistência, layout desktop/celular e regressões 01–02. Capturas focais e inspeção de pixels dos estados novos. Build estático.

## Implementation Plan
1. Escrever testes reais e demonstrar RED.
2. Centralizar conteúdo de participação e assuntos; renderizar páginas/formulários e ligar rotas. Implementar validação com Constraint Validation API e mensagens acessíveis; testar GREEN.
3. Estender tokens e padrões existentes aos campos; capturar e inspecionar estados pertinentes.
4. Rodar regressões/build e registrar resultado no ticket/índice/SPEC/README existentes.

## API verificada
MDN: https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation e https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-invalid (consulta 01/11/2026). `validity` fornece estado nativo; `novalidate` permite mensagens próprias; `aria-invalid` e descrição associam erros aos controles. Nenhuma biblioteca ou serviço novo.
