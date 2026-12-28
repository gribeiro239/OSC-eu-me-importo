# Três versões — estudo descartável

Revisão solicitada em seguida: na versão B, as quatro fotos agora preenchem o fundo dos blocos permanentemente. Títulos e descrições ficam sobre a imagem, com degradê escuro para leitura. Mouse/foco eleva o texto, colore o título de rosa claro e aproxima levemente a foto, sem deslocar o grid. Clique/toque mantém o detalhamento. Prova atual: evidence/prototypes/project-background-01/verification.json (quatro blocos, teclado, toque, movimento reduzido, cinco larguras e A/C preservadas).

Atualização de 11/11/2026 — ações da versão B: as quatro imagens ilustrativas se desdobram suavemente ao passar o mouse ou focar o título com teclado. Toque/clique mantém imagem junto do texto expandido. Movimento reduzido remove a animação espacial. A/C preservadas. Folha de imagens local e origem em src/prototype-actions.provenance.md. Verificação real: evidence/prototypes/project-hover-02/verification.json, quatro hovers, teclado/Enter, toque, movimento reduzido e larguras 320/390/768/1440/1915. Sem erros. PDFs entregues anteriormente permanecem como registro anterior à interação.

Pedido de 11/11/2026: comparar três versões do site atual, manter a paleta proposta e reduzir textos; usar imagem ilustrativa e espaços para vídeos futuros.

Pergunta: qual composição comunica melhor a EU ME IMPORTO?

- A, Presença: editorial, fotografia arqueada, foco no convite para empresas.
- B, Encontro: imagem em largura total, convite imersivo, vídeo logo depois da abertura.
- C, Vínculos: mosaico assimétrico, imagem e voluntariado na composição principal.

Modo: Persuade. Paleta canônica de DESIGN.md: off-white #faf8f5, grafite #303030, rosa #f3dde2/#853f55, sálvia #a8b8aa/#e7ece6; champagne #d8bd8a disponível como apoio, sem obrigatoriedade de uso de todos os tokens. Georgia/Segoe UI preservadas. Composições são estudos, não uma substituição do sistema aprovado.

Prévia: `npm run prototype`. Nesta sessão, servidor em `http://127.0.0.1:4175/?variant=A`, B ou C. Alternar na barra inferior ou com setas do teclado. Valores de formulário apenas em memória; vídeo apresenta reserva explícita, sem mídia simulada em reprodução.

Arquivos descartáveis: src/prototype.js, src/prototype.css, src/prototype-care.png, src/prototype-care.provenance.md. scripts/serve.mjs troca o entry point apenas no servidor local e com variant=A/B/C. Build continua exportando os quatro arquivos originais; não exporta estudos nem seletor. Nenhuma publicação.

Verdade editorial: Centro Dia futuro; quatro ações recorrentes; empresas prioritárias; voluntariado, clube piloto e doação; documentos ainda indisponíveis; contatos institucionais existentes. Detalhes institucionais ficam em expansíveis. Imagem de IA explicitamente ilustrativa. Nenhum dado, pagamento ou envio real.

Aceite técnico: cinco larguras por variante (320/390/768/1000/1440), menus, teclado, troca/recarregamento, navegação, vídeo e demonstração de contato. Evidências finais em evidence/prototypes/round-02. Regressão do original: 18/18 testes aprovados; log .scratch/prototype-regression.log. Build original gerado e conferido byte a byte: quatro fontes idênticas; nenhum módulo de protótipo exportado.

Revisão visual independente: **ship**, no escopo de apresentação das três alternativas para escolha humana, sem defeitos materiais encontrados; evidence/prototypes/round-02/review.md. A barra de comparação sobrepõe uma pequena área do conteúdo no celular por ser fixa, como previsto no modo de protótipo. Nenhuma direção promovida.

Limites: launcher Impeccable indisponível por instalação/permissões; contexto e craft floor lidos diretamente, sem detector executável. Pasta não é repositório Git, portanto não há branch/commit de captura. Todos os estudos ficam nomeados como prototype, fora do build, aguardando escolha humana. Nenhuma direção foi declarada vencedora nem promovida para o site original.

Documentação de verificação (11/11/2026): conferidos DESIGN.md, .impeccable/design.json, src/prototype.css/js e reference/document.md. CSS dos estudos reutiliza os dez tokens cromáticos canônicos e stacks Georgia/Times + Segoe UI/Arial; hierarquia/tamanhos e composições variam deliberadamente por direção. Raio de controles aparece como 3px no estudo frente ao token canônico 4px (ajuste local provisório). Rotas permanecem no modo de prévia identificado por variant=A|B|C; launcher troca entry somente no servidor local e os estudos não entram no build de produção conforme verificação registrada acima. Imagem e assinatura tipográfica permanecem explicitamente provisórias. DESIGN.md e sidecar preservados: extensão ainda aguarda escolha, sem decisão de promoção. PRODUCT.md ausente; nenhuma regra de produto foi inferida.
