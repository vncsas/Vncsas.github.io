/**
 * Marcação da época 2007 · TELA TOUCH.
 * Fica num módulo JS (e não num .html buscado com fetch) porque servidores de
 * desenvolvimento como o Live Server alteram arquivos .html servidos e cortam
 * o final deles. O comentário "html" antes da crase ativa o realce de HTML no VS Code
 * com a extensão "es6-string-html".
 */
export default /* html */ `
<section class="era" id="startup" data-era="6" data-year="2007" data-name="tela touch">
  <div class="stage" id="s6b">
    <div class="scene07">
      <div class="phone" id="phone">
        <i class="spk"></i>
        <div class="scr" id="scr">
          <div class="lock" id="lock"><div class="tm"><b id="ptime">22:18</b><small>quarta-feira</small></div><div class="slide"><i id="knob"></i><span>deslize para abrir</span></div></div>
          <div class="homes" id="homes">
            <div class="ico"><i style="background:linear-gradient(#7ad0ff,#1a73e8)"></i>Mensagens</div>
            <div class="ico"><i style="background:linear-gradient(#fff,#ddd)"></i>Calendário</div>
            <div class="ico"><i style="background:linear-gradient(#ffd36a,#f28c00)"></i>Fotos</div>
            <div class="ico"><i style="background:linear-gradient(#9aa,#456)"></i>Ajustes</div>
            <div class="ico tree" id="treeIcon"><i></i>Treenity</div>
            <div class="ico"><i style="background:linear-gradient(#ff8a8a,#d00)"></i>Música</div>
          </div>
          <div class="app" id="phoneApp">
            <div class="nb">Treenity</div>
            <div class="ab">
              <h4>Gestão hospitalar inteligente</h4>
              <div class="grp"><p>Startup focada em resolver a fragmentação de dados na saúde através da persistência unificada de históricos médicos, para salvar vidas com informação rápida.</p></div>
              <h4>Recursos</h4>
              <div class="grp"><div>Histórico unificado</div><div>Controle de acesso médico</div><div>Agilidade operacional</div><div>Persistência de dados</div></div>
            </div>
          </div>
          <i class="tap" id="tap"></i>
        </div>
        <i class="home"></i>
      </div>
      <div class="web2">
        <div class="burst" aria-hidden="true">saúde<br>+ dados</div>
        <h2>Treenity</h2><div class="refl" aria-hidden="true">Treenity</div>
        <span class="tag">Startup</span>
        <p>Gestão hospitalar inteligente: históricos médicos unificados, para que a informação certa chegue rápido a quem está cuidando do paciente.</p>
      </div>
    </div>
  </div>
</section>
`;
