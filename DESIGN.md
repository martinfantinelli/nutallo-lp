# Design

## Theme
Cinematografica escura. Canvas quase-preto, profundidade por camadas (bg / surface / linhas finas), fotografia automotiva full-bleed como protagonista. Vermelho de heritage (#ED3137) como acento afiado e escasso. Premium, tecnica, com motion suave (Lenis + Motion) e um shader WebGL de heat-haze no hero (three/r3f).

## Color (OKLCH)
- `--bg`        oklch(0.165 0.006 30)  fundo principal quase-preto, leve calor
- `--bg-deep`   oklch(0.115 0.005 30)  secoes mais profundas / hero
- `--surface`   oklch(0.215 0.008 35)  paineis, cards de prova
- `--line`      oklch(1 0 0 / 0.10)    hairlines
- `--ink`       oklch(0.97 0.004 60)   texto principal (branco quente)
- `--muted`     oklch(0.74 0.012 40)   texto secundario (>=4.5:1 sobre bg)
- `--faint`     oklch(0.56 0.01 40)    labels apagados
- `--red`       oklch(0.63 0.225 22)   acento heritage (#ED3137)
- `--red-soft`  rgba red 0.14          glows / wash escasso
- `--wpp`       #25D366                cor funcional do WhatsApp (so no CTA/float)

Estrategia: Committed-dark. Fotografia drena, vermelho pontua.

## Typography
- Display + corpo: **Archivo** (familia unica, deliberada). Display em 800-900, wdth expandido (~115-125), caixa-alta, tracking apertado. Mecanica, automotiva, sem ser Bebas.
- Numericos / labels tecnicos: **Geist Mono** (eixo de contraste com Archivo). So onde ganha o lugar: stats, %, specs, coordenadas.
- Escala fluida clamp(), razao >=1.25. Display hero ate ~clamp(3rem, 9vw, 6rem). line-height +0.05 em texto claro sobre escuro.

## Motion
- **Lenis**: scroll suave global (base cinematografica). Desligado em reduced-motion.
- **Motion (motion/react)**: reveals com stagger, parallax de imagem ligado ao scroll, contadores, marquee de credenciais. Ease-out exponencial, sem bounce.
- **three + @react-three/fiber**: shader de heat-haze/fluxo escuro atras do hero, parallax de ponteiro. Fallback gradiente estatico em reduced-motion / sem WebGL.
- Conteudo visivel por padrao; reveals so realcam. Nada de gate de visibilidade por classe sem fallback.

## Layout
- Nav fina e transparente sobre hero, solidifica no scroll.
- Hero full-bleed (foto + shader), titulo grande, sub curta, CTA WhatsApp + cue de scroll, strip de credenciais.
- Servicos como lista cinematografica: linhas grandes com foto revelando no hover/scroll, link para /servicos/:slug. Sem faixa lateral, sem numero-eyebrow.
- Secao de prova (dyno/laudo) com numeros mono e curva.
- Sobre: foto + texto, historia 2014 / FuelTech.
- CTA forte de WhatsApp. Contato com mapa. Footer enxuto.
- Spacing fluido clamp(), ritmo variado. Flex 1D / Grid 2D.

## Components
Navbar, HeroBackground (R3F shader), Hero, CredStrip (marquee), Manifesto, Services (lista cinematografica), Proof (dyno), About, Stats, CTA, Contact, Footer, WhatsAppFloat. SmoothScroll (Lenis) + Reveal (Motion) como wrappers.
