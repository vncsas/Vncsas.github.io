/**
 * Marcação da época 1984 · 1 BIT.
 * Fica num módulo JS (e não num .html buscado com fetch) porque servidores de
 * desenvolvimento como o Live Server alteram arquivos .html servidos e cortam
 * o final deles. O comentário "html" antes da crase ativa o realce de HTML no VS Code
 * com a extensão "es6-string-html".
 */
export default /* html */ `
<section class="era" id="sobre" data-era="2" data-year="1984" data-name="interface gráfica">
  <div class="stage" id="s1">
    <div class="menubar"><i></i><span>Arquivo</span><span>Editar</span><span>Ver</span><span>Especial</span></div>
    <div class="icon1" style="top:84px" role="button" tabindex="0" data-open="p1disk">
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="1" y="1" width="14" height="14" fill="#000"/><rect x="2" y="2" width="12" height="6" fill="#fff"/><rect x="4" y="10" width="8" height="5" fill="#fff"/><rect x="9" y="11" width="2" height="3" fill="#000"/></svg><b>Disco</b></div>
    <div class="icon1" id="docIcon" style="top:174px" role="button" tabindex="0" data-open="w1">
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="M3 1h7l3 3v11H3z" fill="#000"/><path d="M4 2h5v3h3v9H4z" fill="#fff"/><rect x="5" y="7" width="6" height="1" fill="#000"/><rect x="5" y="9" width="6" height="1" fill="#000"/><rect x="5" y="11" width="4" height="1" fill="#000"/></svg><b>Sobre mim</b></div>
    <div class="icon1" style="bottom:22px" role="button" tabindex="0" data-open="p1trash">
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="2" y="2" width="12" height="2" fill="#000"/><rect x="6" y="1" width="4" height="1" fill="#000"/><path d="M3 5h10l-1 10H4z" fill="#000"/><path d="M4 6h8l-1 8H5z" fill="#fff"/><rect x="6" y="7" width="1" height="6" fill="#000"/><rect x="9" y="7" width="1" height="6" fill="#000"/></svg><b>Lixeira</b></div>
    <div class="center"><div class="winwrap" id="w1wrap">
      <i class="zr"></i><i class="zr"></i><i class="zr"></i><i class="zr"></i>
      <article class="mac-win wm" id="w1">
        <div class="mac-title" data-drag><s data-close role="button" aria-label="Fechar"></s><b>Sobre mim</b></div>
        <div class="mac-body">
          <figure style="margin:0"><img class="pix" alt="Vinícius criança, em 1 bit" src="assets/img/vini-crianca-1bit.png"><figcaption style="font:12px Silkscreen,monospace;text-align:center;margin-top:4px">vini v1.0</figcaption></figure>
          <div>
            <h2>Oi, eu sou o Vinícius!</h2>
            <p>Sou o Vini. Trabalho com desenvolvimento há mais de 2 anos e, no momento, foco em back-end. Tenho base sólida em TypeScript e Node.js e interesse em ampliar meu repertório com Python e Go. Tenho grande apreço por arquitetura de software e inteligência artificial.</p>
            <p>Atuo no time de Pagamentos (Payment Engine) da DirecTV/Sky, mexendo com AWS Serverless e CDK, e curso o 6º termo de Ciência da Computação na UNIMAR.</p>
            <p>Quero evoluir para as decisões técnicas dos sistemas: desenho de arquitetura, escolha de tecnologias e soluções em cloud. Objetivo: Tech Lead.</p>
            <div class="facts"><span><b>2+</b> anos de código</span><span><b>7</b> microsserviços migrados</span><span><b>∞</b> cafés por dia</span></div>
          </div>
        </div>
      </article>
    </div></div>
    <article class="mac-win wm pop" id="p1disk" hidden style="left:12%;top:60px;width:min(330px,90vw)"><div class="mac-title" data-drag><s data-close role="button" aria-label="Fechar"></s><b>Disco</b></div>
      <div style="padding:10px 14px;font-size:15px;border-bottom:2px solid #000;display:flex;justify-content:space-between"><span>3 itens</span><span>400K livres</span></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding:16px;text-align:center;font-size:13px">
        <div role="button" tabindex="0" data-open="w1"><svg viewBox="0 0 16 16" shape-rendering="crispEdges" style="width:32px;height:32px"><path d="M3 1h7l3 3v11H3z" fill="#000"/><path d="M4 2h5v3h3v9H4z" fill="#fff"/></svg><br>Sobre mim</div><a href="#experiencia" style="text-decoration:none"><svg viewBox="0 0 16 16" shape-rendering="crispEdges" style="width:32px;height:32px"><path d="M1 3h5l1 2h8v9H1z" fill="#000"/><path d="M2 6h12v7H2z" fill="#fff"/></svg><br>Experiência</a><a href="#projetos" style="text-decoration:none"><svg viewBox="0 0 16 16" shape-rendering="crispEdges" style="width:32px;height:32px"><path d="M1 3h5l1 2h8v9H1z" fill="#000"/><path d="M2 6h12v7H2z" fill="#fff"/></svg><br>Projetos</a></div></article>
    <article class="mac-win wm pop" id="p1trash" hidden style="left:30%;top:120px;width:min(300px,90vw)"><div class="mac-title" data-drag><s data-close role="button" aria-label="Fechar"></s><b>Lixeira</b></div>
      <p style="padding:18px;margin:0;font-size:15px">A Lixeira está vazia. Ainda bem.</p></article>
    <svg class="cursor" id="c1" viewBox="0 0 12 19" shape-rendering="crispEdges"><path d="M0 0v16l4-4 3 7 2-1-3-6h6z" fill="#000" stroke="#fff" stroke-width="1"/></svg>
    <div class="ov" id="on1" style="background:#000"></div>
  </div>
</section>
`;
