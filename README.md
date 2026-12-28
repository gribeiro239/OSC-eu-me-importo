# EU ME IMPORTO — prévia local

Três estudos visuais (11/11/2026): execute `npm run prototype` e abra `http://127.0.0.1:4173/?variant=A` (ou B/C). Nesta sessão, a porta disponível é **4175**. A = editorial; B = imersiva; C = mosaico. Compare pela barra inferior ou setas do teclado. Mantêm a paleta, usam imagem ilustrativa de IA e reservas de vídeo. O site original continua em `/` e o build não inclui os protótipos. Registro: [.scratch/prototypes.md](.scratch/prototypes.md).

Prévia da [SPEC](SPEC.md), com os [tickets 01–04](.scratch/eu-me-importo/issues/README.md) concluídos e validados localmente. Uma landing page reúne apresentação, Quem Somos, Projetos, Centro Dia, Faça Parte e Transparência. O menu percorre as seções; apenas Contato abre separadamente, incluindo os formulários de parceria e voluntariado. Os formulários são demonstrativos, com validação e descarte de rascunho. Não há envio, persistência, pagamentos ou publicação.

## Abrir

Requer Node.js 22 ou superior. A aplicação não precisa de dependências instaladas para abrir ou gerar o build. No PowerShell:

```powershell
Set-Location 'C:\Users\gribe\OneDrive\Desktop\OSC'
node scripts/serve.mjs
```

Acesse [a prévia local](http://127.0.0.1:4173). Use Ctrl+C para encerrar. Se a porta estiver ocupada por outra instância, configure `$env:PORT = '4174'` antes do comando e acesse `http://127.0.0.1:4174`. O servidor escuta somente no computador local. Não abra `index.html` diretamente pelo protocolo file.

## Build e validação

```powershell
node scripts/build.mjs
node --test tests/*.test.mjs
```

O build gera apenas os quatro arquivos públicos em `dist/`; nenhuma ferramenta de compilação é necessária. O teste requer Playwright e Microsoft Edge instalado. Pode usar o Playwright já disponível no runtime Codex; em outro ambiente, instale as dependências com `npm install`. Use `$env:BROWSER_CHANNEL = 'chrome'` para testar com Chrome instalado. `npm start`, `npm test` e `npm run build` são atalhos equivalentes quando npm estiver disponível.

Resultado anterior à reorganização em landing page, em 01/11/2026: **16/16 testes PASS** no Node 24.22.1/Edge headless, build conferido byte a byte e início por CLI reproduzido. Navegação com 14 endereços, 11 páginas em 320/390/768/1000/1440 px, menu por teclado, erros e formulários sem transmissão/armazenamento. Dois testes antigos receberam espera pelo destino renderizado. Para conservar capturas anteriores ao repetir a suíte, use `$env:EVIDENCE_ROUND = 'minha-revisao'` antes do comando. Detalhes e limites no [ticket 04](.scratch/eu-me-importo/issues/04-entrega-previa-local.md).

## Organização

- `src/content.js`: navegação, textos da Home, páginas institucionais, projetos/oficinas, participação, contato e assuntos.
- `src/app.js`: landing contínua, navegação por seções, menu e Contato separado com formulários demonstrativos acessíveis. Endereços por hash anteriores continuam válidos e levam à seção correspondente; convites de contato selecionam a intenção.
- `src/styles.css`: paleta e estilos responsivos. Rosa é provisório; os tons mais escuros garantem leitura dos botões e links.
- `evidence/ticket-01/round-02/`: capturas finais do navegador real em desktop, celular e menu móvel aberto, com metadados/hashes da versão validada. Rodada 01 preservada como histórico.
- `evidence/ticket-02/round-01/`: quatro páginas em desktop e celular, com metadados/hashes. Regressão de Home/menu desta entrega em `evidence/ticket-01/ticket-02-regression/`.
- `evidence/ticket-03/round-02/`: seis destinos de participação/contato em desktop e celular, incluindo erros e foco nos formulários; metadados/hashes em `verification.json`. Quatro testes novos e dez regressões passando. Durante a interação, nenhuma requisição, cookie, Web Storage ou base IndexedDB; a recarga não recupera os valores. Capturas de regressão nos diretórios `ticket-03-regression/` dos tickets 01 e 02.
- `Base/`: materiais originais preservados, não expostos pelo servidor.
- `evidence/ticket-04/ticket-04-final/`: grafo de navegação, resultado da geometria, capturas desktop/celular e hashes do candidato integrado. Inspeção visual representativa em `evidence/ticket-04/round-01/`, equivalente nas fontes da aplicação. Regressões finais nas pastas `ticket-04-final/` dos tickets 01–03.

Assinatura tipográfica e espaço de foto são explicitamente provisórios. Conteúdo editorial segue a SPEC; nenhum indicador sem período foi publicado. A stack é estática, portável e sem dependência de produção; hospedagem ou importação na Lovable ainda não foram avaliadas.

Logo, fotos autorizadas, documentos, valor fixo do clube e meio de recebimento ainda dependem do responsável. Os contatos institucionais fornecidos em 11/11/2026 estão disponíveis na página Contato: (19) 98719-7652 e diretoria.eumeimporto@gmail.com, com links para telefone e e-mail. A prévia está pronta para sua avaliação; painel administrativo, pagamentos e publicação na Lovable são evoluções futuras.

Atualização de 01/11/2026 — landing page: regressão real comprovou ausência de seções antes (RED) e navegação contínua depois (GREEN). Provas em `evidence/ticket-04/landing-page-final/`, incluindo geometria de 320/390/768/1000/1440 px e capturas desktop/mobile inspecionadas. Os formulários continuam sem transmissão ou armazenamento.

Validação desta reorganização: **17/17 testes PASS**, build estático gerado e conferido byte a byte com as fontes.

Navegação fixa (01/11/2026): o cabeçalho acompanha a rolagem, destaca a seção em leitura e mantém Contato separado. No celular, o tópico atual permanece visível com o menu fechado. Links compensam a altura da barra para preservar títulos e foco. Evidências em `evidence/sticky-navigation/`; regressões e geometria em `evidence/ticket-04/sticky-navigation/`.
