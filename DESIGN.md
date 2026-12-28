---
name: EU ME IMPORTO
description: Prévia institucional e humana de uma OSC em Campinas.
colors:
  paper: "#faf8f5"
  ink: "#303030"
  rose: "#f3dde2"
  rose-accent: "#be6982"
  rose-dark: "#853f55"
  sage: "#a8b8aa"
  sage-light: "#e7ece6"
  champagne: "#d8bd8a"
  line: "#d7d1cb"
  muted: "#625b57"
typography:
  display:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontWeight: 400
  body:
    fontFamily: "'Segoe UI', Arial, sans-serif"
    fontSize: "17px"
    lineHeight: 1.65
rounded:
  sm: "4px"
spacing:
  header-inset: "56px"
  content-gutter: "56px"
components:
  button-primary:
    backgroundColor: "{colors.rose-dark}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "17px 22px"
    height: "56px"
---

# Design System: EU ME IMPORTO

## Overview

A prévia expressa uma presença institucional próxima e humana, com assinatura tipográfica provisória e espaço editorial reservado para fotografia autorizada. A Home prioriza o convite a empresas parceiras e mantém visíveis os caminhos para voluntariado e doação. O Centro Dia aparece como projeto futuro, com seu estado explicitado.

**Key Characteristics:**
- Base clara, texto grafite e acentos suaves.
- Tipografia serifada em títulos e sans-serif em leitura corrente.
- Composições arejadas, organizadas por seções e filetes.

## Colors

A paleta combina off-white e grafite com rosa provisório e sálvia; champagne aparece como apoio discreto.

### Primary
- **Rosa escuro** (`#853f55`): links em destaque, navegação ativa, foco e CTA principal.
- **Rosa acento** (`#be6982`): token disponível para acentuação; use com parcimônia e confira contraste.

### Neutral
- **Papel off-white** (`#faf8f5`): fundo principal e botão claro.
- **Grafite** (`#303030`): texto principal e rodapé.
- **Texto secundário** (`#625b57`): conteúdo auxiliar.
- **Linha** (`#d7d1cb`): divisores e contorno do menu móvel.
- **Rosa claro** (`#f3dde2`): áreas editoriais e estados suaves.
- **Sálvia** (`#a8b8aa`) e **sálvia clara** (`#e7ece6`): marcadores e superfícies de contexto.
- **Champagne** (`#d8bd8a`): cor de apoio disponível na paleta.

## Typography

**Display Font:** Georgia, com Times New Roman e serif como fallback.
**Body Font:** Segoe UI, com Arial e sans-serif como fallback.

**Character:** Os títulos serifados dão calor editorial à apresentação; o texto sans-serif mantém a leitura direta e institucional.

### Hierarchy
- **Display** (400, `clamp(54px, 5.3vw, 78px)` na Home): título principal, com ajuste em telas menores.
- **Headline** (400, `clamp(34px, 3.3vw, 46px)`): títulos de seção.
- **Title** (600, `20px`): títulos dos blocos de ação.
- **Body** (400, `17px`, line-height `1.65`): texto geral; parágrafos limitados a `67ch`.
- **Label** (400, `12px`): estado e notas curtas; o aviso da prévia usa `12px`.

## Layout

O conteúdo usa largura máxima de `1240px` com gutters laterais de `56px` em desktop; o cabeçalho tem máximo de `1440px`. A Home alterna grids editoriais de duas e três colunas, reduzindo para uma coluna até `650px`. A navegação recolhe abaixo de `1000px`; os gutters passam a `32px` em tablet e `24px` em celular. O ritmo usa espaçamentos explícitos por seção, com respiro maior entre áreas institucionais.

## Elevation & Depth

A interface é predominantemente plana: não há sombras declaradas. A profundidade vem de fundos tonais, filetes, mudanças de cor e da silhueta arqueada do espaço editorial.

## Shapes

Controles e etiquetas usam cantos discretos de `4px`; a área editorial combina topo arqueado (`160px` desktop, `120px` em celular) e base quase quadrada. Filetes finos organizam as seções. A linguagem evita cartões elevados como padrão.

## Components

### Buttons
Links de ação têm aparência de botão, com peso tipográfico médio e área clicável confortável.
- **Shape:** raio de `4px`.
- **Primary:** rosa escuro com texto branco; padding `17px 22px`, altura mínima `56px`.
- **Light:** papel off-white com texto grafite; hover usa rosa claro.
- **Hover / Focus:** transição de cor de `0.18s`; foco visível em rosa escuro, contorno de `3px` e offset de `5px`.

### Navigation
Cabeçalho arejado com assinatura provisória, links sem sublinhado e estado atual indicado por cor e filete inferior. Em telas abaixo de `1000px`, a navegação abre verticalmente; o botão usa contorno de linha e raio de `4px`.

O cabeçalho permanece no topo durante a rolagem, com fundo papel opaco e divisor inferior. O destaque acompanha a seção em leitura, incluindo Centro Dia sob Projetos. No celular, uma linha mostra o tópico atual e o menu abre sobre o conteúdo, com rolagem própria quando necessário. A altura medida do cabeçalho compensa os destinos dos links e o foco para evitar obstrução.

### Cards / Containers
Os blocos de ação usam filete superior em sálvia, sem caixa ou sombra. Áreas de destaque usam superfícies rosa claro ou sálvia clara. O rodapé grafite ancora a página.

## Do's and Don'ts

### Do:
- **Do** manter o convite para empresas como ação principal da Home.
- **Do** preservar contraste e foco visível em links e controles.
- **Do** manter claramente provisórias a assinatura tipográfica, as cores pendentes de validação e as reservas para fotos autorizadas.
- **Do** usar a sálvia clara e o rosa claro como superfícies suaves, verificando contraste antes de aplicar texto.

### Don't:
- **Don't** tratar a assinatura tipográfica como logo oficial.
- **Don't** preencher a reserva editorial com fotos de banco ou imagens que pareçam comprovar atividades reais.
- **Don't** apresentar o Centro Dia como serviço em funcionamento.


