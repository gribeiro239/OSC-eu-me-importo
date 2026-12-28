# 02 — Conteúdo institucional, projetos e transparência

Status: Concluído e validado localmente em 01/11/2026 (escopo do ticket 02).
Fonte: [SPEC](../../../SPEC.md), especialmente Verdade editorial e AC01, AC03, AC04, AC10, AC13.

## Resultado

Quem Somos, Projetos, página própria do Centro Dia e Transparência completos para a prévia, com narrativa confiável sobre atuação atual e intenção futura.

## Escopo

- Redigir e implementar Quem Somos: história sem datas inventadas, missão, quatro pilares, inspiração cristã e acolhimento independentemente de religião.
- Descrever corretamente a IBACAMP como parceira que apoia ações e cede espaço para algumas atividades em Campinas.
- Implementar a visão dos projetos e ações recorrentes: crianças, apoio às famílias/cestas, visitas e coral. Não inventar frequência, beneficiários, acordos, resultados ou nomes de programas.
- Criar a página do Centro Dia com proposta, público, estágio futuro, oficinas previstas e convite para apoiar sua implantação. Não anunciar licenciamento, equipe, vagas, atendimento ou abertura confirmados.
- Tratar atualizações dentro dos projetos, sem criar notícias, datas ou eventos fictícios para preencher o layout.
- Implementar Transparência com explicação e estado vazio honesto para documentos ainda não fornecidos. Não gerar PDFs, CNPJ, atas, relatórios ou links de download fictícios.
- Integrar links da Home e da navegação. Preparar a saída para parceria e contato, a completar em 03.

## Critérios observáveis

1. Quem Somos apresenta os quatro pilares, origem cristã acolhedora e papel correto da IBACAMP (AC03).
2. O visitante distingue ações recorrentes de propostas futuras; Centro Dia tem destino próprio com indicação inequívoca de que ainda será implementado (AC04).
3. Oficinas para idosos aparecem como propostas, sem calendário, inscrição ou promessa de atendimento (AC04).
4. Transparência não contém dados ou documentos fabricados e comunica o material pendente sem links sem destino (AC10).
5. Textos estão em PT-BR, podem ser revisados de forma organizada e não transformam números históricos sem período em impacto atual (AC13).
6. As áreas deste ticket e o detalhe do Centro Dia são acessíveis pela navegação e têm retorno coerente; se houver rotas, testar acesso direto ao detalhe (parte de AC01).

## Dependências por etapa

- Preparação editorial: pode começar usando SPEC e Base, sem aplicação pronta.
- Implementação integrada: requer estrutura, componentes e destinos definidos em 01.
- Chamadas de participação: requer destinos de 03 somente para fechar os links finais; não bloqueia a redação ou a página do Centro Dia.
- Documentos, logo e fotos reais: pendências de evolução, sem bloqueio desta prévia.

## Verificação focal

- Navegar da Home aos projetos e ao detalhe; conferir acesso por teclado e retorno.
- Revisar texto contra as fontes e a SPEC, especialmente futuro versus recorrente, IBACAMP e ausência de indicadores sem período.
- Inspecionar uma página com texto longo em celular e desktop e o estado vazio de Transparência.
- Executar checagens da stack afetadas; evitar testes presos à redação integral de parágrafos.

## Fora do escopo

Obter documentos oficiais, publicar fotos não autorizadas, criar projetos ambientais fictícios, administrar atendimentos ou lançar blog.

## Registro de execução

### Entrega

- Quem Somos: história sem datas/indicadores, missão, quatro pilares, inspiração cristã acolhedora e IBACAMP como parceira que apoia ações e cede espaço.
- Projetos: crianças, apoio às famílias, visitas e coral como ações recorrentes. Atualizações sem registros fictícios; Centro Dia claramente separado como proposta futura.
- Centro Dia: rota própria, propósito/público, quatro oficinas propostas que ainda não acontecem, ausência explícita de atendimento, inscrições, vagas e data de abertura. Retorno aos projetos e saídas para parceria/contato preparadas.
- Transparência: identificação jurídica/governança pendentes, estado vazio de documentos e prestação de contas sem downloads fictícios.
- Textos centralizados em `src/content.js`; shell, Home e sistema visual preservados. Build atualizado em `dist/`. Requisitos de execução em `.requirements/20261101T220000Z_ticket_02_institucional/REQUIREMENTS.md`.

### Verificação e evidência

| Prova | Resultado |
|---|---|
| `node --test tests/institutional.test.mjs` | PASS, 4 testes reais Edge headless, sem mocks. Visitante institucional, apoiador do projeto futuro, visitante de transparência e usuário móvel/teclado. |
| `$env:EVIDENCE_ROUND = 'ticket-02-regression'; node --test tests/home.test.mjs` | PASS, 6 testes; Home, seis destinos, menu móvel/Escape, histórico, rota direta, skip link e privacidade dos arquivos preservados. |
| `node scripts/build.mjs`; `node --check src/app.js`; `node --check src/content.js` | PASS, quatro arquivos públicos atualizados no build e sintaxe válida. `npm test` passa a incluir ambas as suítes. |
| Navegação e conteúdo | Home → Projetos → Centro Dia → retorno, acesso direto/reload/histórico, todos os links das quatro páginas com destino válido; saídas de 03 chegam aos placeholders correspondentes. Sem erros JS ou requests externos no percurso instrumentado de apoio. |
| Visual | Quatro páginas capturadas em 1440×1000 e 390×844. Pixels de Quem Somos, Projetos, Centro Dia e Transparência inspecionados; leitura, aviso futuro, CTA e vazio legíveis, sem cortes; geometria do conteúdo verificada automaticamente em ambas as larguras. |
| Revisão independente | GPT-6 Luna/high: **ship**, nenhum achado material no escopo 02; hashes conferidos. Revisor não reexecutou testes. Documenter GPT-6 Luna/low confirmou herança do sistema; DESIGN e sidecar preservados. |

TDD: primeira execução dentro do sandbox falhou ao iniciar Edge (infraestrutura). Execução permitida fora dessa restrição produziu red real: 4 testes falharam por ausência de pilares, ações, documentos e link do Centro Dia. Após implementação, 4/4 passaram; regressão Home 6/6 passou. Node 24.22.1, Edge 156.0.4314.58. Serena/Lad indisponíveis; launcher Impeccable não executou por engine/cache ausentes, sem detector; contexto visual lido diretamente e revisado por capturas reais.

Capturas e metadados: [Quem Somos desktop](../../../evidence/ticket-02/round-01/quem-somos-1440.png), [Projetos desktop](../../../evidence/ticket-02/round-01/projetos-1440.png), [Centro Dia celular](../../../evidence/ticket-02/round-01/projetos-centro-dia-390.png), [Transparência celular](../../../evidence/ticket-02/round-01/transparencia-390.png), [ambiente e hashes](../../../evidence/ticket-02/round-01/verification.json). A pasta contém também as demais combinações desktop/celular. Regressão Home/menu em `evidence/ticket-01/ticket-02-regression/`, preservando rodadas históricas.

### Limites e continuidade

Aceito somente o recorte 02: AC03, AC04, AC10 e conteúdo AC13 pertinente; AC01 parcialmente coberto. Faça Parte, formulários e Contato permanecem no ticket 03; revisão integrada do site no 04. Logo, fotos autorizadas, contatos, identificação jurídica e documentos reais continuam pendentes conforme SPEC. Não houve persistência, envio, pagamentos, publicação ou runtime ERP. Nenhum conteúdo de Base foi alterado. Todos os arquivos permanecem em OSC.
