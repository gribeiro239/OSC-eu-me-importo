# 01 — Base navegável, identidade e Home

Status: Concluído e validado localmente em 01/11/2026 (escopo do ticket 01).
Fonte: [SPEC](../../../SPEC.md), especialmente Solution, Implementation Decisions e AC01, AC02, AC11, AC13, AC14.

## Resultado

Uma primeira fatia local executável com Home completa, identidade provisória e navegação que sustentará as seis áreas. Deve permitir avaliar cedo a abertura do site em desktop e celular.

## Escopo

- Inspecionar o estado real do projeto antes de criar estrutura; na elaboração desta fila só existiam os documentos Base, a SPEC e o planejamento.
- Escolher e registrar uma stack frontend simples, com execução local e sem backend obrigatório. Não presumir que a Lovable importa qualquer projeto automaticamente.
- Manter todos os arquivos sob a pasta OSC e preservar a Base. Organizar conteúdo e componentes de forma simples, sem CMS antecipado.
- Implementar estrutura comum: assinatura tipográfica provisória, cabeçalho, menu desktop/móvel, rodapé e destinos das seis áreas. Destinos ainda incompletos não podem ser apresentados como páginas finalizadas; completá-los nos tickets seguintes.
- Construir a Home com mensagem central, Campinas, explicação da OSC, ações recorrentes, destaque futuro do Centro Dia e convite principal “Seja uma empresa parceira”. Manter acesso a voluntariado e doação.
- Aplicar paleta da SPEC, com rosa provisório, grafite e off-white; escolher tipografia legível. Usar composições e espaços identificados para fotos futuras, sem representar imagens fictícias como registros reais.
- Preparar links do destaque do Centro Dia e da participação para os destinos que serão completados em 02 e 03.

## Critérios observáveis

1. A Home explica causa, território e participação, com parceria empresarial visualmente prioritária (AC02).
2. A identidade segue a apresentação; assinatura e fotos provisórias não são apresentadas como materiais oficiais (AC11).
3. Cabeçalho e rodapé identificam os seis destinos; menu móvel abre, fecha e permite selecionar um destino, com foco utilizável (parte de AC01/AC12).
4. O Centro Dia e as oficinas não são descritos como serviços já disponíveis; nenhum número sem período é usado como resultado atual (partes de AC04/AC13).
5. A aplicação inicia localmente por comando documentado, sem exigir credenciais, backend ou serviço de pagamento (parte de AC14).

## Dependências por etapa

- Início: nenhuma dependência de outro ticket. Escolha da stack é uma decisão técnica desta etapa.
- Implementação visual: usa a paleta e regras editoriais da SPEC; logo e fotos reais não bloqueiam.
- Integração dos destinos: depende de 02 e 03 para fechar a navegação completa; registrar essa limitação ao entregar esta fatia.

## Verificação focal

- Executar a aplicação e a compilação/checagem pertinente da stack.
- Inspecionar Home em desktop e celular; testar menu por toque/clique e teclado e os convites principais.
- Conferir legibilidade, hierarquia e abertura da página com conteúdo real da prévia. Registrar uma captura representativa da fatia e limitações em evidência local dentro de OSC.
- Não criar testes que apenas repitam cores, classes ou estrutura de componentes.

## Fora do escopo

Administração, logo definitiva, produção de fotos, APIs, pagamentos e publicação.

## Registro de execução

### Entrega

- Stack escolhida: HTML semântico, CSS e JavaScript ES modules, com servidor/build em Node.js nativo. Sem dependências de produção, backend, credenciais ou integrações. Rotas por hash suportam acesso direto e histórico sem servidor de aplicação. A importação/publicação na Lovable não foi avaliada.
- Home completa desta fatia: mensagem central, Campinas, ações recorrentes, Centro Dia futuro, convite empresarial prioritário e acessos a voluntariado/doação. Conteúdo inicial centralizado em `src/content.js`.
- Cabeçalho/rodapé com seis destinos, menu móvel, link de pular conteúdo e foco por teclado. Destinos de 02/03 têm aviso inequívoco de conteúdo em construção e referência ao ticket responsável.
- Paleta da SPEC com rosa provisório, assinatura tipográfica explicitamente provisória e espaço identificado para fotos autorizadas. Nenhuma foto, logo, documento, contato, indicador ou pagamento fictício foi criado. Base preservada.
- Execução: `node scripts/serve.mjs`; abrir `http://127.0.0.1:4173`. Instruções em [README](../../../README.md). Servidor restrito a localhost e aos quatro arquivos públicos; não disponibiliza Base, SPEC ou testes.

### Verificação e evidência

| Prova | Resultado |
|---|---|
| `node scripts/build.mjs` | PASS; quatro arquivos estáticos em `dist/`. |
| `node --check src/app.js` e `node --check src/content.js` | PASS. |
| `$env:EVIDENCE_ROUND = 'round-02'; node --test tests/home.test.mjs` | PASS, 6 testes, 0 falhas. Edge headless, Node 24.22.1, Playwright 1.62.1 do runtime instalado. |
| Visitante desktop | Home, CTAs, seis destinos, links internos, Centro Dia futuro, histórico e acesso direto; sem erros JavaScript ou requisições externas no percurso testado. |
| Visitante móvel e de teclado | Menu abre/fecha, Escape devolve foco, Tab alcança links, seleção fecha e foca conteúdo; skip link conserva rota e foca conteúdo. |
| Inspeção visual real | Desktop 1440×1000 e celular 390×844, incluindo menu aberto. Legibilidade, hierarquia, conteúdo completo e ausência de cortes inspecionados; largura móvel também verificada automaticamente. |
| Revisão independente | GPT-6 Luna/high: encontrou falha do skip link, corrigida e retestada; pass focal final com disposição ship no escopo 01, sem regressão visual aparente. |

TDD: execução inicial no navegador falhou em quatro percursos pela ausência da Home/menu/destinos, com o teste de arquivos privados passando. A primeira tentativa de iniciar Edge dentro do sandbox foi uma falha de ambiente; a execução permitida fora dessa restrição produziu o red real. Após implementação, 5/5 passaram. A revisão revelou que o fragmento `#conteudo` do skip link era interpretado como rota; o novo teste reproduziu o red antes da correção (`#conteudo !== ''`). Handler corrigido para focar/rolar sem alterar a rota; lote final 6/6 verde.

Capturas finais: [desktop](../../../evidence/ticket-01/round-02/desktop.png), [celular](../../../evidence/ticket-01/round-02/mobile.png), [menu móvel aberto](../../../evidence/ticket-01/round-02/mobile-menu.png). [Metadados e hashes SHA256](../../../evidence/ticket-01/round-02/verification.json) identificam os arquivos e ambiente validados. Rodada 01 preservada como histórico. Sistema visual documentado em `DESIGN.md` e `.impeccable/design.json`.

### Limites e continuidade

Ticket 01 aceito no recorte acima. AC01/AC12/AC13/AC14 permanecem parciais para o conjunto do site. Ticket 02 completará Quem Somos, Projetos, Centro Dia e Transparência; 03 completará Faça Parte e Contato/formulários; 04 fará a validação integrada. Nenhum desses tickets foi executado ou aceito por esta entrega. Não houve testes de formulários (inexistentes nesta fatia), runtime ERP, publicação, push ou deploy. Logo, fotos e demais materiais reais continuam pendentes conforme SPEC.
