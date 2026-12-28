# Fila de implementação — EU ME IMPORTO

Fonte canônica: [SPEC](../../../SPEC.md).

Modo: tickets diretos, sem controller. Fila criada em 01/11/2026. Tickets 01–04 concluídos e validados localmente. Esta fila cobre somente a primeira versão pública navegável local.

Todos os arquivos do projeto, inclusive código, assets, evidências e instruções de execução, devem permanecer em `C:\Users\gribe\OneDrive\Desktop\OSC`. Preservar os documentos originais em Base.

## Ordem e dependências

| Etapa | Ticket | Resultado | Dependência efetiva | Critérios principais |
|---|---|---|---|---|
| 1 | [01 — Base e Home](01-base-navegavel-home.md) | Primeira fatia executável com identidade e navegação | Nenhuma; escolher stack local simples | AC01 parcial, AC02, AC11, AC13 parcial, AC14 parcial |
| 2 | [02 — Institucional e projetos](02-institucional-projetos-transparencia.md) | Quem Somos, Projetos, Centro Dia e Transparência | Estrutura de navegação e conteúdo do 01 para integração | AC01 parcial, AC03, AC04, AC10, AC13 |
| 3 | [03 — Participação e contato](03-participacao-contato.md) | Faça Parte, Contato e demonstração completa dos formulários | Navegação/estilos do 01; ligação ao detalhe do Centro Dia do 02 para integração | AC01 parcial, AC05–AC09 |
| 4 | [04 — Entrega local](04-entrega-previa-local.md) | Prévia integrada, responsiva e instrução de execução | Superfícies dos 01–03 disponíveis para revisão conjunta | AC01, AC12, AC14; confirmação integrada dos demais |

A ordem sugerida é 01 → 02 → 03 → 04. Os textos e contratos de interação de 02 e 03 podem ser preparados antes da conclusão do predecessor; só a integração depende das superfícies citadas. Não exigir encerramento administrativo de ticket como dependência técnica.

## Limites preservados

Execução atual: tickets [01 — Base e Home](01-base-navegavel-home.md), [02 — Institucional e projetos](02-institucional-projetos-transparencia.md), [03 — Participação e contato](03-participacao-contato.md) e [04 — Entrega local](04-entrega-previa-local.md) concluídos. Revisão integrada: 16/16 testes passando, build idêntico às fontes validadas, início local reproduzido, 14 endereços navegáveis e 11 páginas conferidas entre 320 e 1440 px. Inspeção visual de desktop, texto longo, menu aberto e formulário com erros; nenhuma alteração do frontend necessária. Duas esperas de renderização corrigidas nos testes anteriores. Evidências e limites no ticket 04.

- Não implementar administração, persistência, envio, pagamentos ou publicação na Lovable.
- Não bloquear a prévia por ausência de logo, fotos, contatos completos, documentos ou valor do clube; aplicar os tratamentos da SPEC.
- Não tratar placeholders como fatos nem indicadores sem período como impacto atual.
- Validar cada entrega de forma proporcional. Consolidar o resultado e limitações no próprio ticket, sem criar um relatório por critério.
- Usar este índice para acompanhamento; atualizar o status real ao executar. Nenhuma etapa está concluída por ter sido planejada.

## Encerramento da fila

A fila está concluída no recorte da prévia local, com AC01–AC14 verificados e instruções reproduzíveis no README. A aprovação visual do usuário e as etapas futuras de gestão/publicação permanecem decisões posteriores; o site não está publicado.
