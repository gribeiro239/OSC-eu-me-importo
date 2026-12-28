# Navegação fixa e tópico atual

## As Is
Cabeçalho sai da tela durante a rolagem; destaque acompanha somente o endereço clicado.
## To Be
Cabeçalho acompanha a rolagem e indica a seção visível, conforme referência enviada, mantendo a identidade atual.
## Requirements
1. Manter navegação visível ao rolar em desktop e celular.
2. Atualizar tópico ativo ao rolar manualmente, incluindo Centro Dia como parte de Projetos.
3. Links posicionam títulos abaixo da barra; Contato segue separado.
4. No celular, mostrar tópico atual mesmo com menu fechado, preservando teclado e Escape.
## Acceptance Criteria
Barra no topo após rolagem; um link ativo por navegação; tópico correto ao subir/descer; URL e foco preservados na rolagem; títulos desobstruídos; sem overflow.
## Principal Regression Test
node --test tests/sticky-navigation.test.mjs: Edge real, rolagem e cliques em desktop/mobile. RED esperado: barra fora do viewport e tópico desatualizado.
## Testing Plan
Teste principal, regressões existentes de navegação, formulários e layout; capturas desktop/mobile inspecionadas.
## Implementation Plan
1. Criar e executar teste RED.
2. Aplicar sticky e compensação de altura; sincronizar tópico na rolagem.
3. Executar testes, build e inspeção visual.

Sem novas dependências. Serena/Lad não disponíveis nesta sessão. Escopo autorizado diretamente no pedido; sem publicação.

## Resultado
RED real: tópico não acompanhou rolagem (timeout esperando Quem Somos). GREEN: teste real e suíte completa com 18/18 PASS em Edge headless. Rolagem para cima/baixo, menu móvel/Escape, foco e URL preservados, Contato separado, títulos desobstruídos, geometria entre 320 e 1440 px. Capturas de barra em desktop/mobile e menu de 320 px inspecionadas: hierarquia legível, item atual destacado, conteúdo sem cortes. Build estático conferido com as fontes. Sem publicação.

API consultada: [ResizeObserver — MDN](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver). Medição da altura do cabeçalho por observe; escuta passiva de scroll com atualização agrupada no próximo frame, sem reescrever URL/foco.
