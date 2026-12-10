/**
 * Marcação da época 2001 · JANELAS AZUIS.
 * Fica num módulo JS (e não num .html buscado com fetch) porque servidores de
 * desenvolvimento como o Live Server alteram arquivos .html servidos e cortam
 * o final deles. O comentário "html" antes da crase ativa o realce de HTML no VS Code
 * com a extensão "es6-string-html".
 */
export default /* html */ `
<section class="era" id="stack" data-era="5" data-year="2001" data-name="janelas brilhantes">
  <div class="stage" id="s3">
    <svg class="xpwall" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="xs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f5fcf"/><stop offset=".35" stop-color="#3f86e8"/><stop offset=".62" stop-color="#8cc0f5"/><stop offset=".75" stop-color="#d4ebff"/></linearGradient>
        <linearGradient id="xh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd14f"/><stop offset=".25" stop-color="#5fb52c"/><stop offset=".7" stop-color="#3a8a17"/><stop offset="1" stop-color="#2a6e0e"/></linearGradient>
        <linearGradient id="xh2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4f9e22"/><stop offset="1" stop-color="#6cbc35"/></linearGradient>
        <radialGradient id="xsh" cx=".35" cy=".1" r=".7"><stop offset="0" stop-color="#c6f08a" stop-opacity=".75"/><stop offset="1" stop-color="#c6f08a" stop-opacity="0"/></radialGradient>
        <filter id="xcb"><feGaussianBlur stdDeviation="9"/></filter>
        <filter id="xgr"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="n"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .07"/></feComponentTransfer><feComposite in2="SourceGraphic" operator="in"/></filter>
      </defs>
      <rect width="1600" height="1000" fill="url(#xs)"/>
      <g id="xpclouds" filter="url(#xcb)" fill="#fff">
        <ellipse cx="260" cy="170" rx="170" ry="38" opacity=".9"/><ellipse cx="360" cy="150" rx="110" ry="40" opacity=".85"/><ellipse cx="190" cy="190" rx="120" ry="26" opacity=".8"/>
        <ellipse cx="1180" cy="250" rx="220" ry="44" opacity=".85"/><ellipse cx="1300" cy="225" rx="130" ry="44" opacity=".9"/><ellipse cx="1080" cy="270" rx="140" ry="28" opacity=".75"/>
        <ellipse cx="760" cy="110" rx="140" ry="22" opacity=".6"/><ellipse cx="1480" cy="420" rx="120" ry="24" opacity=".6"/><ellipse cx="520" cy="420" rx="160" ry="22" opacity=".55"/>
      </g>
      <path d="M1600 560 C 1400 520 1250 560 1100 600 L1600 700Z" fill="url(#xh2)" opacity=".9"/>
      <path d="M-50 640 C 240 520 560 470 860 520 C 1120 560 1350 640 1650 610 V1000 H-50Z" fill="url(#xh)"/>
      <path d="M-50 640 C 240 520 560 470 860 520 C 1120 560 1350 640 1650 610 V1000 H-50Z" fill="url(#xsh)"/>
      <path d="M-50 640 C 240 520 560 470 860 520 C 1120 560 1350 640 1650 610 V1000 H-50Z" filter="url(#xgr)" fill="#000"/>
    </svg>
    <div class="xpicons">
      <div class="xpi" role="button" tabindex="0" data-open="p3docs"><svg viewBox="0 0 32 32"><path d="M3 8a2 2 0 0 1 2-2h8l3 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="#f4c94a"/><path d="M3 12h26v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="#ffe28a"/><rect x="9" y="4" width="12" height="10" fill="#fff" stroke="#999"/></svg><span>Meus documentos</span></div>
      <div class="xpi" role="button" tabindex="0" data-open="p3pc"><svg viewBox="0 0 32 32"><rect x="4" y="5" width="24" height="17" rx="2" fill="#d8dde6" stroke="#6a7a90"/><rect x="6" y="7" width="20" height="13" fill="#3a7fd8"/><path d="M6 20l8-7 5 4 7-6v9z" fill="#5fb52c"/><rect x="11" y="23" width="10" height="3" fill="#9aa6b8"/><rect x="8" y="26" width="16" height="2" rx="1" fill="#6a7a90"/></svg><span>Meu computador</span></div>
      <a class="xpi" href="https://github.com/Vncsas" target="_blank" rel="noopener"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="12" fill="#3a8ee8"/><path d="M6 13c4 2 6-3 10-1s3 6 8 4M9 23c3-2 5 0 8-2s5-4 8-2" stroke="#7fd94a" stroke-width="3" fill="none"/><circle cx="16" cy="16" r="12" fill="none" stroke="#1a5fb8"/></svg><span>Internet (GitHub)</span></a>
      <div class="xpi" role="button" tabindex="0" data-open="p3trash"><svg viewBox="0 0 32 32"><path d="M8 9h16l-2 19H10z" fill="#c9e3f5" stroke="#5a7fa0"/><ellipse cx="16" cy="9" rx="9" ry="2.5" fill="#e6f3fc" stroke="#5a7fa0"/><path d="M12 13l1 12M16 13v12M20 13l-1 12" stroke="#5a7fa0"/></svg><span>Lixeira</span></div>
    </div>
    <div class="center"><div class="winwrap">
      <article class="xpwin wm" id="w3">
        <div class="xp-t" data-drag><span>Painel de habilidades</span><div><i>_</i><i>□</i><i data-close role="button" aria-label="Fechar">×</i></div></div>
        <div class="xp-b">
          <aside class="xp-side"><div><b>Tarefas</b><p>Ver o que uso no trabalho<br>Ver o que estou estudando</p></div></aside>
          <div class="xp-main">
            <h2>Ferramentas do dia a dia</h2>
            <p style="margin:0;color:#444;font-size:15px">O que está aberto no meu editor quase todo dia, e o que vem a seguir.</p>
            <h3>Linguagens e frameworks</h3>
            <div class="chips"><span>TypeScript</span><span>JavaScript</span><span>Node.js</span><span>React Native</span></div>
            <h3>AWS e infraestrutura</h3>
            <div class="chips g"><span>Lambda</span><span>API Gateway</span><span>DynamoDB</span><span>Cognito</span><span>RDS / Aurora</span><span>QuickSight</span><span>AWS CDK</span><span>Kong</span><span>Docker</span><span>Datadog</span></div>
            <h3>Bancos e arquitetura</h3>
            <div class="chips"><span>PostgreSQL</span><span>MongoDB</span><span>Serverless</span><span>Arquitetura hexagonal</span><span>Clean Architecture</span><span>DDD</span></div>
            <h3>Estudando agora</h3>
            <div class="chips o"><span>Go</span><span>Python</span><span>System design</span><span>Estruturas de dados</span></div>
          </div>
        </div>
      </article>
    </div></div>
    <div class="xpwin copy" id="copy" aria-hidden="true">
      <div class="xp-t"><span>Copiando habilidades...</span><div><i>×</i></div></div>
      <div class="xp-b">
        <div class="fly"><i class="fold" style="left:0"></i><i class="paper"></i><i class="fold" style="right:0"></i></div>
        <div class="fname"><span>TypeScript.dll</span><span>Node.exe</span><span>Lambda.sys</span><span>CDK.ini</span><span>Hexagonal.cpl</span></div>
        <div>De "Trabalho" para "Vinícius"</div>
        <div class="xpprog"><div id="xpbar"></div></div>
      </div>
    </div>
    <div class="xpm" id="xpmenu">
      <div class="xpm-h"><img alt="" src="assets/img/vini-selfie-48.webp"><b>Vinícius</b></div>
      <div class="xpm-b">
        <ul>
          <li role="button" tabindex="0" data-href="https://github.com/Vncsas"><i style="background:radial-gradient(#7fd94a,#3a8ee8)"></i><div><b>Internet</b><small>GitHub do Vini</small></div></li>
          <li role="button" tabindex="0" data-href="mailto:viniciusalvesdesantana05@gmail.com"><i style="background:linear-gradient(#fff,#cfe0ff);border:1px solid #6a8ec0"></i><div><b>E-mail</b><small>Fale comigo</small></div></li>
          <li role="button" tabindex="0" data-open="w3"><i style="background:linear-gradient(#7dc1ff,#1f7be8)"></i>Painel de habilidades</li>
          <li role="button" tabindex="0" data-go="experiencia"><i style="background:#c0c0c0"></i>Experiência</li>
          <li role="button" tabindex="0" data-go="projetos"><i style="background:#0078d7"></i>Projetos</li>
        </ul>
        <ul>
          <li role="button" tabindex="0" data-open="p3docs"><i style="background:linear-gradient(#ffe28a,#f4c94a)"></i><b>Meus documentos</b></li>
          <li role="button" tabindex="0" data-open="p3pc"><i style="background:linear-gradient(#d8dde6,#6a7a90)"></i><b>Meu computador</b></li>
          <li role="button" tabindex="0" data-go="educacao"><i style="background:#0000aa"></i>Educação</li>
          <li role="button" tabindex="0" data-go="contato"><i style="background:linear-gradient(#ff8a5c,#5b3bc4)"></i>Contato</li>
        </ul>
      </div>
      <div class="xpm-f"><span data-go="sobre" role="button" tabindex="0"><i></i>Fazer logoff</span><span data-go="startup" role="button" tabindex="0"><i></i>Desligar</span></div>
    </div>
    <article class="xpwin wm pop xpdlg" id="p3docs" hidden style="left:120px;top:40px"><div class="xp-t" data-drag><span>Meus documentos</span><div><i data-close role="button" aria-label="Fechar">×</i></div></div>
      <div class="xp-b"><b>Cursos e eventos</b><ul><li>Workshop de Docker — UNIVEM, abr/2023</li><li>Bootcamp Jovem Programador — UNIMAR, set/2023</li><li>Hackathon Humanas Connect — UNIMAR, set/2022</li></ul><p style="margin:10px 0 0"><b>Formação:</b> Ciência da Computação (UNIMAR, 6º termo) e Técnico em Desenvolvimento de Sistemas (ETEC Antônio Devisate).</p></div></article>
    <article class="xpwin wm pop xpdlg" id="p3pc" hidden style="left:160px;top:120px"><div class="xp-t" data-drag><span>Propriedades do sistema</span><div><i data-close role="button" aria-label="Fechar">×</i></div></div>
      <div class="xp-b"><b>Sistema:</b> Vinícius, edição 2001<br><b>Usuário:</b> Vini, Marília (SP)<br><b>Processador:</b> café sem açúcar<br><b>Rodando agora:</b> AWS Lambda, TypeScript e muita vontade de aprender Go</div></article>
    <article class="xpwin wm pop xpdlg" id="p3trash" hidden style="left:200px;top:200px"><div class="xp-t" data-drag><span>Lixeira</span><div><i data-close role="button" aria-label="Fechar">×</i></div></div>
      <div class="xp-b">A Lixeira está vazia.</div></article>
    <div class="balloon" id="balloon" aria-hidden="true"><b>Novas habilidades encontradas</b>Clique aqui para ver o que foi instalado.</div>
    <div class="xpbar"><span class="xpstart" role="button" tabindex="0" data-menu="xpmenu">iniciar</span><span class="tray"><i></i><span id="clock2">22:18</span></span></div>
    <svg class="cursor" id="c3" viewBox="0 0 12 19"><path d="M.5.5v15.5l4-3.8 2.8 6.3 2.4-1-2.8-6.2h5.6z" fill="#fff" stroke="#000" stroke-width="1" stroke-linejoin="round"/></svg>
    <div class="ov boot" id="boot01" aria-hidden="true"><div><h4>Vinícius<small>edição 2001</small></h4><div class="loader"><i></i><i></i><i></i></div></div></div>
  </div>
</section>
`;
