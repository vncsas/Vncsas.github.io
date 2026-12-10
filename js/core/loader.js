/**
 * Carrega cada época: importa a marcação (view.js), o comportamento (era.js)
 * e injeta o CSS (style.css). Tudo em paralelo, montado na ordem do eras.config.js.
 *
 * Usa ES modules, então o site precisa ser aberto por um servidor
 * (GitHub Pages ou Live Server). Abrir o arquivo com dois cliques não funciona.
 */
const url = (path) => new URL(path, document.baseURI).href;

function loadStyle(href) {
  return new Promise((resolve, reject) => {
    const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href });
    link.onload = resolve;
    link.onerror = () => reject(new Error(`Não carregou ${href}`));
    document.head.appendChild(link);
  });
}

async function loadEra({ folder }) {
  const base = `eras/${folder}`;
  const [view, module] = await Promise.all([
    import(url(`${base}/view.js`)),
    import(url(`${base}/era.js`)),
    loadStyle(url(`${base}/style.css`)),
  ]);
  return { html: view.default, module };
}

/** Monta todas as épocas dentro de `root` e devolve os módulos, na ordem */
export async function loadEras(list, root) {
  const loaded = await Promise.all(list.map(loadEra));
  root.innerHTML = loaded.map((e) => e.html).join('\n');
  return loaded.map((e) => e.module);
}
