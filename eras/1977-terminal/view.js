/**
 * Marcação da época 1977 · TERMINAL.
 * Fica num módulo JS (e não num .html buscado com fetch) porque servidores de
 * desenvolvimento como o Live Server alteram arquivos .html servidos e cortam
 * o final deles. O comentário "html" antes da crase ativa o realce de HTML no VS Code
 * com a extensão "es6-string-html".
 */
export default /* html */ `
<section class="era" id="terminal" data-era="0" data-year="1977" data-name="terminal">
  <div class="stage">
    <div class="crt" id="crt">
      <div class="term" aria-label="Vinícius, desenvolvedor back-end"><div id="tOut"></div></div>
      <div class="hint" id="hint">role para baixo ↓ para ligar o próximo computador</div>
    </div>
    <div class="crt-line" id="crtLine"></div>
  </div>
</section>
`;
