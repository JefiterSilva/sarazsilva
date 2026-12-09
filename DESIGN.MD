# DESIGN.MD - Sara Silva: "Cabine de Projeção"

Fonte de verdade do design do site `v2-redesign/`. Substitui a versão anterior (Dovetail). Qualquer mudança visual começa aqui.

## 1. Leitura do briefing

> Landing de infoprodutos para voluntários e líderes de mídia de igreja, com linguagem de palco escuro e luz de projetor, usando Tailwind v4 + Geist + `motion/react`.

- **Modo:** redesign overhaul. Conteúdo e IA preservados, visual novo do zero.
- **Dials:** `DESIGN_VARIANCE 8`, `MOTION_INTENSITY 6`, `VISUAL_DENSITY 4`.
- **Tema:** escuro fixo (decisão explícita do cliente). Sem alternância de seções.
- **Conceito:** o site é uma cabine de projeção. Fundo de sala escura, um único feixe de luz âmbar vindo do projetor, tipografia grande como título de culto, cards que lembram ingresso e prateleira de equipamentos.

## 2. O que não muda (contrato)

Rotas e slugs, anchors (`#combo-projecao`, `#materiais`, `#mapa-produtos`), JSON-LD e metadata, links Hotmart e Mercado Livre, preços, texto de garantia, `AffiliateLinkButton` com `label` e `placement`, GA, Vercel Analytics e Speed Insights.

## 3. Tokens

### Cores (um único acento: `lamp`)

| Token | Hex | Uso |
|---|---|---|
| `ink` | `#0a0a0b` | fundo da página |
| `coal` | `#111113` | superfícies (cards, faixas, rodapé) |
| `iron` | `#18181b` | superfície elevada, ícones, hover |
| `seam` | `#27272a` | bordas e divisores |
| `fog` | `#71717a` | apenas decoração (não usar em texto de leitura). O wordmark do rodapé usa `fog` sobre `coal` |
| `mist` | `#a1a1aa` | texto secundário |
| `paper` | `#f4f4f2` | texto principal |
| `lamp` | `#eaa23e` | acento: CTA, números-chave, linha de progresso |
| `lamp-hover` | `#f2b457` | hover do CTA |
| `lamp-ink` | `#17110a` | texto sobre `lamp` |

Sem preto ou branco puro. O `lamp` aparece como: CTA, eyebrows, tags de preço, ícones de benefício, linha de progresso, card destaque do bento e faixa do banner. Nada de segundo acento.

### Contraste (WCAG AA verificado)

| Par | Razão | Resultado |
|---|---|---|
| `paper` / `ink` | ~18:1 | AAA |
| `mist` / `ink` | ~7.9:1 | AAA |
| `mist` / `iron` | ~7.1:1 | AAA |
| `lamp` / `ink` | ~9:1 | AAA |
| `lamp-ink` / `lamp` | ~8.7:1 | AAA |
| `fog` / `coal` | ~3.9:1 | AA para texto grande (wordmark) |

### Tipografia

- **Sans:** Geist (`--font-geist`), via `next/font/google`. Pesos 400 a 600.
- **Mono:** Geist Mono (`--font-geist-mono`), só para eyebrows, preços em tag e numerais de aula.
- Títulos: `font-semibold`, `tracking-[-0.04em]`, `leading-[1.02-1.05]`.
- Hero: `clamp(2.75rem, 6.4vw, 5.5rem)`, `leading-[0.94]`, `tracking-[-0.045em]`, medida máxima de `12em`.
- H2 de seção: `text-4xl md:text-5xl`.
- Corpo: `text-base leading-relaxed text-mist`, máx. `46ch` a `52ch`.
- Ênfase de palavra: nunca troca de família.

### Forma (uma regra, sem exceção)

| Elemento | Raio |
|---|---|
| Botões, tags, nav, chips | pill (`rounded-full`) |
| Cards, ticket, imagens de seção | 20px (`rounded-card`) |
| Tiles de ícone, tiles de aula | 12px (`rounded-md` / `rounded-xl` de tile) |

### Cabine e luz

- `bg-beam`: cone de luz âmbar suave em camada dedicada (`absolute inset-0 -z-10`), usado nos heros. Não é glow neon, é o feixe do projetor.
- Sem grade, sem crosshair, sem pontos decorativos.

## 4. Estrutura da home (famílias de layout)

| # | Seção | Família | Componente |
|---|---|---|---|
| 1 | Banner Identidade Visual | faixa fina de acento | `top-banner.tsx` |
| 2 | Navegação | ilha flutuante pill (`sticky top-3`, 56px) | `site-nav.tsx` |
| 3 | Hero | título em medida larga acima do split 1.35fr / 0.65fr; foto com moldura deslocada, alinhada à base | `hero.tsx` |
| 4 | Temas do curso | marquee (único da página) | `topics-marquee.tsx` |
| 5 | Números | `+2100` em escala de cartaz; avaliação, acesso e garantia numa coluna quieta, sem cards | `stats.tsx` |
| 6 | Trilha do curso | coluna sticky + linha do tempo com progresso | `course-trail.tsx` |
| 7 | Oferta do combo | ingresso: corpo com lista e fio `lamp`, canhoto separado por picote de furos | `offer-ticket.tsx` |
| 8 | Materiais | bento de 8 células (A 2x2, D largo, demais 1x1) | `materials-bento.tsx` |
| 9 | Kit Mídia Igreja | faixa com 3 produtos flutuantes em parallax | `kit-band.tsx` |
| 10 | Rodapé | colunas + marca em escala de cartaz | `footer.tsx` |

Eyebrows: hero, trilha e Kit Mídia (3 em 10 seções). Zigzag: nenhum. Cards: ticket e bento, o resto é layout aberto.

Páginas internas usam a mesma `SiteNav`, o mesmo feixe e a mesma escala de título da home (`clamp(2.75rem, 6.4vw, 5.5rem)`, entrelinha 0.94), sem a entrada do hero. O `OfferTicket` é o mesmo:

- `/combo-projecao`: Parte 1 e Parte 2, cada uma com card sticky (preço e compra separada) e grade de aulas em tiles numerados.
- `/kit-midia-igreja`: hero editorial, grade de produtos com imagem em painel claro (exceção abaixo).

## 4b. Responsivo (320px a 2560px)

Breakpoints Tailwind padrão: `sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`. Verificado sem scroll horizontal em 320, 360, 375, 390, 430, 600, 768, 820, 1024, 1280, 1366, 1920 e 2560.

| Elemento | < 640 (celular) | 640-1023 (tablet) | >= 1024 (desktop) | >= 1536 |
|---|---|---|---|---|
| Container | `max-w-7xl`, `px-4` | `px-6` | `max-w-7xl` | `max-w-[1440px]` |
| Nav | pílula, marca + menu + CTA. O menu lista Cursos, Kit, Materiais e as duas comparações | links na pílula a partir de `md`; o menu some | igual | `max-w-6xl` |
| Hero | título `clamp(2.75rem, 6.4vw, 5.5rem)`, entrelinha 0.94, no máximo 12em; subtítulo e CTAs já legíveis | 2 colunas abaixo do título, foto 4:5 alinhada à base | igual | título 5.5rem |
| Números | cartaz + três linhas | cartaz + três colunas | cartaz à esquerda, coluna quieta à direita | igual |
| Trilha | 1 coluna, numeral 60px | 1 coluna | coluna sticky + linha do tempo | igual |
| Ticket | empilhado, picote horizontal, entalhes | canhoto em 2 colunas (preço / compra) | 2 colunas, picote vertical | igual |
| Bento | 1 coluna | 2 colunas; destaque horizontal (imagem + texto) | 4 colunas (A 2x2, D largo) | igual |
| Kit Mídia | empilhado, palco 320px | empilhado, palco 384px | 2 colunas | igual |
| `/combo-projecao` | card de parte e aulas em 1 coluna | card full e aulas em 2 colunas | card sticky + aulas em 2 colunas | igual |
| `/kit-midia-igreja` | 1 coluna; CTA do nav vira "Ver lista" | 2 colunas | 3 colunas (`xl`) | igual |

Regras adicionais:

- Notch e barra home: `viewport-fit=cover` e `env(safe-area-inset-*)` no `body`; a nav sticky respeita o topo seguro. O salto de âncora usa `scroll-padding-top` na altura da ilha (topo seguro + 12px + 56px + 16px de ar), para o selo do ingresso e o título do bento não entrarem debaixo da pílula.
- Celular em paisagem (altura menor que 480px): a nav deixa de ser sticky para não ocupar a tela.
- Toque: botões `sm` com 40px de altura, `default` 44px, `lg` 48px. O link “Assinar agora” do banner, os links da pílula, o botão do menu e cada item do menu têm no mínimo 44px. Efeitos de hover só rodam com ponteiro que suporta hover; o brilho do ticket e a inclinação da foto só respondem a `pointerType: mouse`.
- Comparações: abaixo de `md` a tabela vira uma lista por critério (Holyrics, depois o outro software). A partir de `md` volta a ser tabela.
- Marca e rótulos de CTA nunca quebram linha (`whitespace-nowrap`); rótulos longos têm versão curta no celular.
- Altura de hero com `min-h-[100dvh]` (nunca `h-screen`).

## 5. Movimento (`motion/react`)

Toda animação tem motivo e respeita `prefers-reduced-motion` (`useReducedMotion` ou `motion-reduce:`).

| Onde | O que anima | Por quê |
|---|---|---|
| Hero | o bloco do título entra uma vez: opacidade e `translateY(8px)`, 280ms, `--ease-out`. Com redução de movimento, só a opacidade | hierarquia, sem esconder o resto da dobra |
| Hero foto | `clip-path` abre de baixo para cima (640ms, `--ease-in-out`) | o quadro se enche como um feixe |
| Nav | véu de `coal` de 0.55 para 0.92 com o scroll; menu do celular escala de 0.96 a partir do canto do botão (200ms) | estado de scroll; o painel sai do gatilho |
| Marquee | rolagem lenta, pausa no hover; estática com reduced motion | mostrar o tamanho do conteúdo |
| Trilha | linha lateral se preenche com `animation-timeline: view()`; nó entra de `scale(0.92)` + opacidade em 280ms `--ease-out`. Sem suporte à timeline, a linha já está cheia | storytelling, sem surgir do nada |
| Prateleira e kit | hover fino só muda a cor da borda, 160ms `--ease-out`. A prateleira ainda confirma o toque com `scale(0.985)` | o card não pula; a borda diz que é clicável |
| Botões | `active:scale-[0.97]` em 160ms `--ease-out`; seta anda 2px no hover fino | a interface confirma o toque |

Regras: só `transform`, `opacity` e `clip-path`; sem `window.addEventListener('scroll')`; sem `useState` para valor contínuo; componentes animados são folhas `'use client'` em `app/components/fx/` ou no próprio componente. Curvas: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`. Hover de movimento só em `@media (hover: hover) and (pointer: fine)`. `prefers-reduced-motion` tira deslocamento e mantém fade.

## 6. Componentes base

- `Button`: pill, `h-11` padrão, `h-10` sm, `h-12` lg. `default` é `lamp` com texto `lamp-ink`; `outline` borda `seam`. Pressão `scale(0.97)` em 160ms.
- `Badge`: pill mono uppercase. `lamp` para destaque, `outline` para secundário.
- `Card`: `rounded-card border-seam bg-coal`, sem sombra.
- Rótulos de CTA (uma intenção, um texto): compra do curso = "Quero ser aluno" (nav e hero) e "Comprar agora" (oferta); conteúdo = "Ver conteúdo completo" / "Ver grade do curso".

## 7. Exceções documentadas

| Exceção | Motivo |
|---|---|
| Painel claro (`bg-paper`) atrás das fotos de produto em `/kit-midia-igreja` e na faixa Kit Mídia | as fotos têm fundo branco |
| Card destaque do bento em `bg-lamp` (Identidade Visual Mensal) | produto de assinatura, ecoa o banner do topo |
| Ícones `lucide-react` (stroke 1.5) | já eram dependência do projeto |
| Componentes legados do v0 sem uso (`black-friday-*`, `promo-*`, `holyrics-updates-*`, etc.) | fora das rotas atuais, não redesenhados |

## 8. Proibido

- Segundo acento, roxo/azul de IA, gradiente em texto, glow neon, cursor custom.
- Em dash e en dash em qualquer texto visível.
- Fonte serifada, Inter como padrão.
- Três cards iguais lado a lado, bento com célula vazia, mais de um marquee.
- Eyebrows em todas as seções, selos sobre imagens, pontos decorativos, versões no rodapé.
- `h-screen` (usar `min-h-[100dvh]`), `transition: all`.

## 9. Tokens em código (`app/globals.css`)

```css
@theme {
  --color-ink: #0a0a0b;
  --color-coal: #111113;
  --color-iron: #18181b;
  --color-seam: #27272a;
  --color-fog: #71717a;
  --color-mist: #a1a1aa;
  --color-paper: #f4f4f2;
  --color-lamp: #eaa23e;
  --color-lamp-hover: #f2b457;
  --color-lamp-ink: #17110a;

  --font-sans: var(--font-geist), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, monospace;

  --radius-card: 20px;
}
```

Tokens semânticos do shadcn (`--background`, `--primary`, `--border`, etc.) apontam para esta paleta em `:root`.
