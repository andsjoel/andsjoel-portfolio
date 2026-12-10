# Hybrid 2.5D Scene Engine

## Fase 01

A engine fornece contratos de cena, projeção e relógio de câmera. O ANDSJOEL continua com um único mundo espacial, apresentado em quatro paradas. A biblioteca é o primeiro ambiente visto e a praia é o destino.

## Diagnóstico do ponto de partida

- A projeção estava centralizada, mas seus tipos e sua implementação pertenciam ao módulo de composição do portfólio.
- O mesmo hook controlava a temporização, a suspensão em aba inativa, a fila de navegação e o reconhecimento de gestos.
- A hierarquia espacial era implícita na árvore JSX do SVG. As transformações afetavam grupos, e animações ambientais já eram independentes do deslocamento da câmera.
- Pisos, soleiras, escada e trilha usam coordenadas de outros planos para preservar as junções. As fórmulas e os enquadramentos são mantidos nesta fase.

## Domínios

| Domínio | Local | Responsabilidade |
|---|---|---|
| Engine | `src/engine/` | Tipos espaciais, projeção, relógio de câmera, visibilidade e adaptadores de renderização. |
| World | `src/features/world/` e `src/features/landscape/` | Geometria, assets, profundidades, parâmetros por plano, parallax e composição artística do ANDSJOEL. |
| Experience | `src/features/experience/` | Paradas, gestos, teclado, controles de navegação e fila de comandos. |

A direção das dependências é da aplicação para a engine. A engine usa APIs do navegador e React nos adaptadores, e seus tipos e funções de projeção independem das cenas do portfólio.

## Coordenadas e câmera

O mundo atual usa um viewBox de 1920 × 1080, eixo X para a direita e Y para baixo, e ponto de fuga em (960, 526). O SVG raiz aplica `xMidYMid slice` à viewport. `Scene` declara a identidade, o viewBox e a configuração da câmera.

`projection` calcula a escala e o deslocamento de um plano a partir da sua profundidade, origem, posição inicial e curso. `projectPoint` e `unprojectPoint` aplicam e invertem a mesma transformação. `positionWithinLayer` permite passar um ponto de um plano a outro. A ordem do SVG continua seguindo a composição declarada, do fundo para frente.

`createCameraTimeline` interpola um intervalo de progresso com `requestAnimationFrame` e exclui o tempo que a aba passa inativa. A definição das paradas, sua curva de aproximação e as regras do último gesto continuam na experiência. A geometria dinâmica ainda recebe o progresso por React. As fronteiras memoizadas evitam reconstruir ambientes que permanecem estáveis.

## Nós e renderizadores

- `GroupNode` agrega filhos com translação e escala locais.
- `LayerNode` agrega filhos em um plano cuja profundidade participa da projeção da câmera.
- `RenderableNode` ancora uma representação visual em uma transformação local.
- Identidade e visibilidade fazem parte dos nós. A hierarquia é definida pelos filhos, e a ocultação mantém os elementos montados.
- `SvgRenderable` reutiliza conteúdo SVG. `ImageRenderable` coloca uma imagem com dimensões locais e preservação de proporção no fluxo de pintura SVG.
- `HtmlRenderable` projeta a origem do nó para coordenadas de tela com `getScreenCTM`. Seu conteúdo vive em um portal HTML com tamanho em pixels de tela, e o adaptador aceita ativar interação quando necessário.
- `ProjectedLayer` permite que componentes SVG existentes usem o mesmo pipeline sem converter sua geometria em descritores. A composição legado permanece escrita em JSX. O subgrafo híbrido demonstra a API recursiva.

A ocultação usa `data-culled` e a regra de visibilidade da superfície SVG. O controlador pausa animações de grupos ocultos e sincroniza a fase quando eles voltam a aparecer. As políticas de quais planos estão fora da área visível continuam no World.

## Prova de conceito

Abra a aplicação com `?hybrid=1`. Na biblioteca, o PNG transparente em `public/engine-demo/temporary-book-stacks.png` substitui as pilhas de livros. A sombra segue em SVG e a etiqueta «Âncora HTML · Livro raster» acompanha o objeto em coordenadas de tela. Os três elementos são filhos do mesmo grupo no plano de mobiliário. A etiqueta tem ponteiro desativado e desaparece ao sair do quadro. A URL padrão carrega as pilhas originais e dispensa a requisição do PNG.

O navegador carrega e gerencia o recurso local quando o nó de imagem existe. Carregamento por manifesto, pré-carga e cache compartilhado ficam para uma fase posterior, quando houver volume suficiente de assets para medir.

## Limitações e evolução

1. Perfilar o custo de projeção e desenho com mais ambientes antes de mover o restante da geometria para atualizações imperativas.
2. Evoluir o controle de visibilidade por plano conforme surgirem nós em regiões desconectadas. A etiqueta HTML usa o viewport e a visibilidade de ancestrais; recortes arbitrários e oclusão entre renderizadores ficam para a próxima fase.
3. Usar as medidas da prova de conceito para decidir se vale agendar âncoras HTML por invalidação em vez de amostrar sua matriz enquanto o modo está ligado.
4. Consolidar manifests e políticas de recursos a partir de um segundo caso real de imagem ou sprite. Contratos para Canvas, WebGL e 3D serão considerados quando houver um caso concreto.

As medições de produção com o checkpoint anterior e o build desta fase estão em [measurements.json](./measurements.json). A comparação visual usa as quatro paradas em desktop e em formato vertical com movimento reduzido.
