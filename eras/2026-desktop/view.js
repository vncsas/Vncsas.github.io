/**
 * Marcação da época 2026 · MAC.
 * Fica num módulo JS (e não num .html buscado com fetch) porque servidores de
 * desenvolvimento como o Live Server alteram arquivos .html servidos e cortam
 * o final deles. O comentário "html" antes da crase ativa o realce de HTML no VS Code
 * com a extensão "es6-string-html".
 */
export default /* html */ `
<section class="era" id="contato" data-era="8" data-year="2026" data-name="desktop atual">
  <div class="stage" id="s5">
    <svg class="wall" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1446"/><stop offset=".45" stop-color="#4b2a8a"/><stop offset=".75" stop-color="#d0607a"/><stop offset="1" stop-color="#ffb070"/></linearGradient>
        <linearGradient id="wa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a5c"/><stop offset="1" stop-color="#c2407a"/></linearGradient>
        <linearGradient id="wb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5b3bc4"/><stop offset="1" stop-color="#2b2a8f"/></linearGradient>
        <linearGradient id="wc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1d6b"/><stop offset="1" stop-color="#120b33"/></linearGradient>
        <filter id="wblur"><feGaussianBlur stdDeviation="18"/></filter>
      </defs>
      <rect width="1600" height="1000" fill="url(#wsky)"/>
      <g filter="url(#wblur)">
        <path d="M-100 620 C 260 480 520 760 860 600 S 1420 420 1720 560 V1100 H-100Z" fill="url(#wa)" opacity=".9"/>
        <path d="M-100 720 C 300 600 600 860 980 720 S 1500 600 1720 700 V1100 H-100Z" fill="url(#wb)" opacity=".95"/>
        <path d="M-100 840 C 360 760 760 960 1120 860 S 1560 800 1720 860 V1100 H-100Z" fill="url(#wc)"/>
      </g>
    </svg>
    <div class="mbar">
      <span class="logo" aria-hidden="true">V</span><b id="appName">Finder</b><span class="mi">Arquivo</span><span class="mi">Editar</span><span class="mi">Visualizar</span><span class="mi">Ir</span><span class="mi">Janela</span><span class="mi">Ajuda</span>
      <span class="r"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="7" width="18" height="10" rx="3"/><path d="M22 10v4"/><rect x="4" y="9" width="11" height="6" rx="1" fill="#fff" stroke="none"/></svg><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1" fill="#fff"/></svg><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="M15 15l5 5"/></svg><span id="macClock">qua 9 de dez 22:50</span></span>
    </div>
    <div class="wdg" id="wdg" aria-hidden="true">
      <div class="wd clockw"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#fff"/><g id="ticks"></g><line id="hh" x1="50" y1="50" x2="50" y2="28" stroke="#1d1d1f" stroke-width="4" stroke-linecap="round"/><line id="mm" x1="50" y1="50" x2="50" y2="16" stroke="#1d1d1f" stroke-width="3" stroke-linecap="round"/><line id="ss" x1="50" y1="56" x2="50" y2="12" stroke="#ff9500" stroke-width="1.4" stroke-linecap="round"/><circle cx="50" cy="50" r="2.6" fill="#ff9500"/></svg></div>
      <div class="wd calw"><div class="mo" id="calMo">dezembro</div><table id="cal"></table></div>
      <div class="wd wide favw"><small>Favoritos do Vini</small><ul><li><span>Jogo</span>Horizon</li><li><span>Filme</span>Django Livre</li><li><span>Editor</span>VS Code</li><li><span>Combustível</span>Café sem açúcar</li></ul></div>
    </div>
    <div class="dicons" id="dicons">
      <button class="dic" data-open="mProj"><svg viewBox="0 0 56 48"><path d="M2 8a4 4 0 0 1 4-4h14l5 5h25a4 4 0 0 1 4 4v29a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z" fill="#3a8ef6"/><path d="M2 15h52v27a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z" fill="#6cb2ff"/></svg><span>Projetos</span></button>
      <button class="dic" data-open="mFotos"><svg viewBox="0 0 56 48"><path d="M2 8a4 4 0 0 1 4-4h14l5 5h25a4 4 0 0 1 4 4v29a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z" fill="#3a8ef6"/><path d="M2 15h52v27a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z" fill="#6cb2ff"/><path d="M18 38l8-10 6 7 4-4 6 7z" fill="#fff" opacity=".8"/></svg><span>Fotos</span></button>
      <button class="dic" data-open="mNotas"><svg viewBox="0 0 56 48"><rect x="12" y="2" width="32" height="44" rx="3" fill="#fff"/><rect x="12" y="2" width="32" height="10" rx="3" fill="#fbd84b"/><path d="M18 20h20M18 26h20M18 32h14" stroke="#c7c7cc" stroke-width="2"/></svg><span>Sobre mim</span></button>
      <button class="dic" data-open="mContato"><svg viewBox="0 0 56 48"><rect x="10" y="2" width="36" height="44" rx="4" fill="#d9d9de"/><circle cx="28" cy="20" r="8" fill="#8e8e93"/><path d="M15 40c2-8 24-8 26 0" fill="#8e8e93"/></svg><span>Contato.vcf</span></button>
      <button class="dic" data-open="mEpocas"><svg viewBox="0 0 56 48"><path d="M2 8a4 4 0 0 1 4-4h14l5 5h25a4 4 0 0 1 4 4v29a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z" fill="#3a8ef6"/><path d="M2 15h52v27a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z" fill="#6cb2ff"/><circle cx="28" cy="30" r="8" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M28 25v5l3 2" stroke="#fff" stroke-width="2.5" fill="none"/></svg><span>Épocas</span></button>
    </div>

    <!-- Contatos -->
    <article class="mw wm" id="mContato" data-app="Contatos" style="left:50%;top:52px;margin-left:max(-280px,-47vw)">
      <div class="mtb" data-drag><div class="tl"><button data-close aria-label="Fechar"></button><i></i><i></i></div><span class="ttl">Contatos</span></div>
      <div class="card">
        <img alt="Foto do Vinícius" src="assets/img/vini-selfie.webp">
        <h2>Vinícius Alves de Santana</h2>
        <div class="sub">Desenvolvedor back-end · Marília, SP</div>
        <div class="acts">
          <a href="mailto:viniciusalvesdesantana05@gmail.com"><i><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg></i>e-mail</a>
          <a href="https://github.com/Vncsas" target="_blank" rel="noopener"><i><svg viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/></svg></i>GitHub</a>
          <a href="https://www.linkedin.com/in/vinicius-alves" target="_blank" rel="noopener"><i><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 11v5M8 8v.01M12 16v-5M12 13c0-2 4-2 4 0v3"/></svg></i>LinkedIn</a>
        </div>
        <div class="fields">
          <div><span>e-mail</span><a href="mailto:viniciusalvesdesantana05@gmail.com">viniciusalvesdesantana05@gmail.com</a></div>
          <div><span>GitHub</span><a href="https://github.com/Vncsas" target="_blank" rel="noopener">github.com/Vncsas</a></div>
          <div><span>LinkedIn</span><a href="https://www.linkedin.com/in/vinicius-alves" target="_blank" rel="noopener">linkedin.com/in/vinicius-alves</a></div>
          <div><span>trabalho</span><span style="color:#1d1d1f;text-align:left">Trainee back-end, Payment Engine — DirecTV/Sky</span></div>
          <div><span>observação</span><span style="color:#1d1d1f;text-align:left">Aberto a conversar sobre back-end, arquitetura de software e ensino.</span></div>
        </div>
      </div>
    </article>

    <!-- Finder: projetos -->
    <article class="mw wm" id="mProj" data-app="Finder" hidden style="left:8%;top:70px">
      <div class="mtb" data-drag><div class="tl"><button data-close aria-label="Fechar"></button><i></i><i></i></div><span class="nav">‹ ›</span><span style="margin-left:6px">Projetos</span></div>
      <div class="mbody">
        <nav class="mside" aria-hidden="true"><h5>Favoritos</h5><div>Recentes</div><div class="on">Projetos</div><div>Documentos</div><div>Downloads</div><h5>Locais</h5><div>Disco do Vini</div></nav>
        <div class="mmain" style="display:flex;flex-direction:column"><div class="fgrid" id="fgrid" style="flex:1"></div><div class="fstat" id="fstat">Clique em um projeto para ver os detalhes</div></div>
      </div>
    </article>

    <!-- Quick Look -->
    <article class="mw wm" id="mQL" data-app="Finder" hidden style="left:calc(50% - 160px);top:110px">
      <div class="mtb" data-drag><div class="tl"><button data-close aria-label="Fechar"></button><i></i><i></i></div><span class="ttl" id="qlT">Projeto</span></div>
      <div class="ql" id="ql"></div>
    </article>

    <!-- Notas -->
    <article class="mw wm" id="mNotas" data-app="Notas" hidden style="left:14%;top:96px">
      <div class="mtb yt" data-drag><div class="tl"><button data-close aria-label="Fechar"></button><i></i><i></i></div><span class="ttl">Notas</span></div>
      <div class="mbody"><div class="nlist" id="nlist"></div><div class="mmain ntext" id="ntext"></div></div>
    </article>

    <!-- Fotos -->
    <article class="mw wm" id="mFotos" data-app="Fotos" hidden style="left:22%;top:84px">
      <div class="mtb" data-drag><div class="tl"><button data-close aria-label="Fechar"></button><i></i><i></i></div><span class="ttl">Fotos — Biblioteca</span></div>
      <div class="pbig" id="pbig"><button id="pback">‹ Biblioteca</button><img id="pimg" alt=""></div>
      <div class="pgrid" id="pgrid">
        <button data-cap="Hoje"><img alt="Selfie do Vinícius" src="assets/img/vini-selfie.webp"></button>
        <button data-cap="Foto no espelho"><img alt="Vinícius tirando foto no espelho" src="assets/img/vini-espelho.webp"></button>
        <button data-cap="Versão 1.0"><img alt="Vinícius criança" src="assets/img/vini-crianca.webp"></button>
      </div>
      <div class="pcap" id="pcap">3 fotos</div>
    </article>

    <!-- Épocas -->
    <article class="mw wm" id="mEpocas" data-app="Finder" hidden style="left:30%;top:120px">
      <div class="mtb" data-drag><div class="tl"><button data-close aria-label="Fechar"></button><i></i><i></i></div><span class="nav">‹ ›</span><span style="margin-left:6px">Épocas</span></div>
      <div class="mmain"><div class="eg">
        <a href="#terminal"><i class="m0">&gt;_</i>1977</a><a href="#educacao"><i class="mD"></i>1981</a><a href="#sobre"><i class="m1"></i>1984</a><a href="#experiencia"><i class="m2"></i>1995</a>
        <a href="#academy"><i class="mW"></i>1998</a><a href="#stack"><i class="m3"></i>2001</a><a href="#startup"><i class="mT"></i>2007</a><a href="#projetos"><i class="m4"><b></b><b></b><b></b><b></b></i>2013</a>
      </div></div>
    </article>

    <!-- Lixeira -->
    <article class="mw wm" id="mLixo" data-app="Finder" hidden style="left:40%;top:150px;width:min(380px,90vw)">
      <div class="mtb" data-drag><div class="tl"><button data-close aria-label="Fechar"></button><i></i><i></i></div><span class="ttl">Lixeira</span></div>
      <div class="mmain" style="padding:40px 20px;text-align:center;color:#8e8e93;font-size:14px">A Lixeira está vazia.<br>Nenhum bug por aqui, por enquanto.</div>
    </article>

    <div class="spot" id="spot" aria-hidden="true">
      <div class="q"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><span class="typed" id="typed">contato vinícius</span></div>
      <div class="res" id="res"><div data-on="1"><i><img alt="" src="assets/img/vini-selfie.webp"></i>Vinícius Alves de Santana<small>Contatos</small></div><div><i style="background:#3a8ef6"></i>Projetos<small>Pasta</small></div><div><i style="background:#fbd84b"></i>Sobre mim<small>Notas</small></div></div>
    </div>

    <nav class="dock2" id="dock" aria-label="Dock">
      <button class="dk" data-open="mProj" style="background:linear-gradient(#5fb1ff,#1e6fe0)"><svg viewBox="0 0 30 30"><path d="M4 8a2 2 0 0 1 2-2h7l2 2h9a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#fff" opacity=".95"/></svg><span class="lbl">Arquivos</span></button>
      <a class="dk" href="https://github.com/Vncsas" target="_blank" rel="noopener" style="background:linear-gradient(#fff,#e6e9f0)"><svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="11" fill="none" stroke="#2f6fe4" stroke-width="2"/><path d="M15 4v22M4 15h22M8 8c4 3 10 3 14 0M8 22c4-3 10-3 14 0" stroke="#2f6fe4" stroke-width="1.4" fill="none"/></svg><span class="lbl">Navegador — GitHub</span></a>
      <a class="dk" href="mailto:viniciusalvesdesantana05@gmail.com" style="background:linear-gradient(#6ec3ff,#1c7ff0)"><svg viewBox="0 0 30 30"><rect x="5" y="8" width="20" height="14" rx="2" fill="#fff"/><path d="M5 9l10 7 10-7" stroke="#1c7ff0" stroke-width="1.6" fill="none"/></svg><span class="lbl">Mail</span></a>
      <button class="dk" data-open="mNotas" style="background:linear-gradient(#fff,#f3f3f3)"><svg viewBox="0 0 30 30"><rect x="5" y="4" width="20" height="22" rx="3" fill="#fff" stroke="#ddd"/><rect x="5" y="4" width="20" height="6" rx="3" fill="#fbd84b"/><path d="M9 15h12M9 19h12M9 23h7" stroke="#c7c7cc" stroke-width="1.5"/></svg><span class="lbl">Notas</span></button>
      <button class="dk opt" data-open="mFotos" style="background:linear-gradient(#ffd38a,#ff7a59)"><svg viewBox="0 0 30 30"><path d="M5 23l7-9 5 6 3-3 5 6z" fill="#fff"/><circle cx="20" cy="9" r="3" fill="#fff"/></svg><span class="lbl">Fotos</span></button>
      <button class="dk" data-open="mContato" style="background:linear-gradient(#c9a77a,#8a6a44)"><svg viewBox="0 0 30 30"><rect x="6" y="4" width="18" height="22" rx="2" fill="#f5efe4"/><circle cx="15" cy="13" r="4" fill="#8a6a44"/><path d="M9 23c1-5 11-5 12 0" fill="#8a6a44"/></svg><span class="lbl">Contatos</span></button>
      <a class="dk opt" href="#terminal" style="background:linear-gradient(#2b2b2e,#0c0c0d)"><svg viewBox="0 0 30 30"><path d="M8 10l5 5-5 5M15 21h8" stroke="#5dff8a" stroke-width="2" fill="none" stroke-linecap="round"/></svg><span class="lbl">Terminal — voltar ao início</span></a>
      <span class="dsep" aria-hidden="true"></span>
      <button class="dk" data-open="mLixo" style="background:rgba(255,255,255,.25)"><svg viewBox="0 0 30 30"><path d="M9 9h12l-1 16H10z" fill="rgba(255,255,255,.85)"/><path d="M8 8h14" stroke="#fff" stroke-width="2"/><path d="M12 12v10M15 12v10M18 12v10" stroke="#9a9aa0" stroke-width="1"/></svg><span class="lbl">Lixeira</span></button>
    </nav>
  </div>
</section>
`;
