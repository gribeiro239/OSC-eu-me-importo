# 03 — Participação e contato demonstrativos

Status: Concluído e validado localmente em 01/11/2026.
Fonte: [SPEC](../../../SPEC.md), especialmente Participação e formulários demonstrativos e AC01, AC05–AC09.

## Resultado

Faça Parte e Contato com caminhos completos de demonstração para empresas, voluntários, clube, doação e interesse no futuro Centro Dia, sem envio de dados ou movimentação financeira.

## Escopo

- Empresas: explicar que apoio financeiro, materiais, serviços e estrutura são bem-vindos e oferecer formulário curto para aproximação. Não presumir uma prioridade imediata de captação de item específico.
- Voluntariado: apresentar convite com contato, interesses e disponibilidade na demonstração.
- Clube: apresentar piloto de apoio mensal à OSC como um todo, valor fixo a confirmar, acompanhamento por notícias/prestação de contas e manifestação de interesse. Não implantar envio dessas comunicações.
- Doação avulsa: explicar contribuição livre e canal de recebimento ainda não definido. Sem chave PIX, QR Code, checkout, valores inventados ou botão que simule pagamento.
- Contato: assuntos identificáveis de empresa/parceria, voluntariado, clube, doação e interesse no futuro Centro Dia. Convites específicos devem conduzir ao assunto correspondente, evitando obrigar a pessoa a repetir a escolha.
- Tratar e-mail e telefone como dados ainda a fornecer, sem inventar contatos ou criar links mailto/WhatsApp para valores fictícios.
- Implementar campos mínimos e validação acessível; não pedir informações de saúde, documentos pessoais ou dados de famílias para triagem.
- Exibir aviso de demonstração antes do formulário e resultado inequívoco de que nada foi enviado. Valores digitados permanecem somente no estado transitório da página, sem persistência local ou serviço externo.
- O interesse no Centro Dia não é matrícula, reserva ou lista operacional de espera; deixar isso claro no caminho correspondente.

## Critérios observáveis

1. Empresas e voluntários encontram seus caminhos e as modalidades/campos pertinentes (AC05).
2. Clube é piloto mensal para a OSC, com valor fixo pendente, sem cobrança ou benefícios comerciais prometidos (AC06).
3. Doação avulsa comunica valor livre e recebimento pendente, sem pagamento fictício (AC07).
4. O contato direciona o interesse no Centro Dia sem garantir vaga ou data; não apresenta contatos inventados (AC08).
5. Campos obrigatórios/inválidos geram feedback compreensível e associado aos campos; o resultado válido informa que nenhum dado foi enviado (AC09).
6. Não há requisição com dados do formulário nem armazenamento em banco, cookies, localStorage ou sessionStorage. Recarregar a página não recupera o conteúdo digitado pela aplicação (AC09).
7. Convites da Home e dos projetos alcançam o destino pertinente sem link quebrado (parte de AC01).

## Dependências por etapa

- Conteúdo e contrato de interação: podem ser definidos a partir da SPEC sem aguardar páginas institucionais.
- Implementação integrada: depende dos estilos/navegação comuns do 01.
- Fechamento dos links do Centro Dia: depende do destino estabelecido no 02, sem necessidade de aguardar seu encerramento administrativo.
- Recebimento, contatos reais e valor do clube: não bloqueiam demonstração; bloqueiam apenas sua ativação operacional futura, fora desta fila.

## Verificação focal

- Exercitar entrada por cada convite, formulário vazio/inválido, correção e resultado válido usando dados sintéticos.
- Verificar aviso prévio e mensagem final; observar requisições e armazenamento para comprovar ausência de envio/persistência de valores. Não confundir assets da aplicação com transmissão de cadastro.
- Conferir rótulos, foco e apresentação de erro por teclado e no celular.
- Testar o comportamento externo de validação com a ferramenta já escolhida para o projeto, sem criar backend de teste ou duplicar cenários por componente idêntico.

## Fora do escopo

Envio real, integrações, banco, newsletter, cadastro de apoiadores, gateway, PIX, mensalidade automática e captação operacional.

## Registro de execução

Implementado no frontend estático existente, sem dependência nova. Faça Parte oferece empresas, voluntariado, clube e doação; empresas e voluntários têm formulários próprios. Clube e doação conduzem ao contato com assunto preenchido. O convite do Centro Dia também seleciona seu assunto e apresenta o aviso de projeto futuro, sem matrícula/reserva/lista de espera. Assuntos desconhecidos deixam o seletor vazio. E-mail e telefone permanecem honestamente pendentes.

Formulários têm aviso antes da interação, campos mínimos, erros em PT-BR associados por `aria-describedby`/`aria-invalid`, foco no primeiro erro, conclusão com região de status e opção de limpar rascunho. Espaços em branco e e-mail inválido impedem conclusão. Dados ficam somente nos controles transitórios; não existe envio, persistência ou pagamento.

### Verificação e resultado

- TDD: `node --test tests/participation.test.mjs`. RED real: três casos falharam por páginas provisórias/ausência de formulários; uma verificação visual inicial não discriminava placeholders e foi reforçada para recusá-los. A primeira tentativa não iniciou Edge na sandbox; repetição com execução local liberada demonstrou o RED do produto.
- GREEN: `$env:EVIDENCE_ROUND = 'round-02'; node --test tests/participation.test.mjs` — **4/4 PASS**, Node 24.22.1 e Edge headless. Personas/casos: empresa, voluntário, apoiador mensal, doador e familiar interessado; convites, assuntos, entrada vazia/espaços/e-mail inválido, correção, conclusão, teclado, descarte e recarga.
- Fronteira real: monitor de requests durante as interações dos três formulários registrou **zero requisições**. Cookies, localStorage, sessionStorage e IndexedDB vazios. Recarregar não recuperou nome/e-mail. Sem mocks de envio ou armazenamento.
- Regressões: `$env:EVIDENCE_ROUND = 'ticket-03-regression'; node --test tests/home.test.mjs tests/institutional.test.mjs` — **10/10 PASS**. Atualizada somente a expectativa obsoleta de página empresarial em construção no teste Home.
- Build: `node scripts/build.mjs` — **PASS**, quatro arquivos públicos atualizados em `dist/`.
- Visual/teclado: seis destinos novos em 1440×1000 e 390×844, incluindo formulários com erros e foco visível. Geometria sem overflow/corte nos alvos verificados. Inspeção de pixels por `view_image` de empresas desktop, contato/Centro Dia móvel e clube móvel: hierarquia coerente com DESIGN.md, campos/ações/avisos legíveis, sem sobreposição observada.
- Evidências: `evidence/ticket-03/round-02/` contém 12 capturas e `verification.json` com navegador, ambiente e hashes. Rodada inicial preservada; regressões dos tickets anteriores nos respectivos diretórios `ticket-03-regression/`.

Revisão focal pelo próprio executor, proporcional ao frontend demonstrativo sem auth/backend; não foi declarada revisão independente. Serena/Lad indisponíveis. Requisitos e plano: `.requirements/20261101T223000Z_ticket_03_participacao/REQUIREMENTS.md`.

Limites: envio, contatos reais, recebimento e valor do clube continuam pendentes de definição operacional e fora deste ticket. Não houve publicação nem execução do ticket 04; a revisão integrada final da prévia continua nessa etapa.
