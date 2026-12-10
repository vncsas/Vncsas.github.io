# Portfólio — Vinícius

Portfólio contado como a evolução do computador: começa num terminal de 1977 e, conforme você rola a página, passa por modo texto, interface de 1 bit, área de trabalho dos anos 90, web discada, janelas azuis dos anos 2000, celular touch, design plano e termina numa área de trabalho atual.

Publicado em **https://vncsas.github.io**

## Estrutura

```
index.html              casca da página: <head>, HUD e <main id="eras-root">
css/
  base.css              reset, palco de cada época, gerenciador de janelas
  hud.css               contador de ano e trilho de navegação
js/
  main.js               ponto de entrada (ordem de inicialização)
  eras.config.js        lista e ordem das épocas
  core/
    dom.js              utilitários ($, $$, esc, rel, reduceMotion)
    loader.js           busca HTML + CSS + JS de cada época
    scene.js            createScene(): timeline do GSAP presa à rolagem
    hud.js              ano atual e estilo do HUD por época
    navigation.js       goTo(): pula para o ponto da cena com conteúdo
    windows.js          abrir, fechar, arrastar janelas e menus Iniciar
  data/
    projects.js         projetos (usado em 2013 e no Finder de 2026)
    notes.js            textos do app Notas
eras/
  <ano-nome>/
    view.js             marcação da época (HTML num template)
    style.css           visual da época
    era.js              init() = interações, scene() = animação de rolagem
  2026-desktop/apps/    Finder, Notas, Fotos, widgets e dock
assets/img/             fotos
```

### Como as peças conversam

1. `main.js` chama o `loader`, que monta cada época dentro de `#app`, na ordem do `eras.config.js`.
2. O núcleo é ligado: `windows.js` (janelas e menus) e `navigation.js` (links `#ancora`).
3. Cada época roda o próprio `init()`, que liga as interações dela.
4. Se o GSAP carregou e a pessoa não pediu menos animação, cada época roda o `scene()`, que cria a timeline com `createScene(id, duração)`.
5. O `hud.js` acompanha a rolagem e troca o ano e o estilo do contador.

As janelas funcionam por atributos no HTML (`data-open`, `data-close`, `data-drag`, `data-menu`, `data-go`), então uma época nova ganha janelas arrastáveis sem escrever JavaScript.

### Adicionar uma época

1. Crie `eras/<ano-nome>/` com `view.js`, `style.css` e `era.js`.
2. A `<section>` precisa de `class="era"`, `id`, `data-era` (número do estilo do HUD), `data-year` e `data-name`.
3. Adicione a pasta em `js/eras.config.js` e um ponto no `.rail` do `index.html`.
4. Se quiser um estilo de HUD próprio, adicione `body[data-era="N"] .hud` em `css/hud.css`.

## Rodando localmente

O site usa ES modules, então **não funciona abrindo o `index.html` direto** (dá erro de CORS). Use um servidor local:

- VS Code: extensão **Live Server** → botão "Go Live"
- ou no terminal: `npx serve .`

## Tecnologias

HTML, CSS e JavaScript (ES modules), sem build. Animações com [GSAP](https://gsap.com) + ScrollTrigger, carregados por CDN.
