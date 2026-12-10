/**
 * Marcação da época 1995 · INSTALADOR.
 * Fica num módulo JS (e não num .html buscado com fetch) porque servidores de
 * desenvolvimento como o Live Server alteram arquivos .html servidos e cortam
 * o final deles. O comentário "html" antes da crase ativa o realce de HTML no VS Code
 * com a extensão "es6-string-html".
 */
export default /* html */ `
<section class="era" id="experiencia" data-era="3" data-year="1995" data-name="área de trabalho">
  <div class="stage" id="s2">
    <div class="icon2" style="top:16px" role="button" tabindex="0" data-open="p2pc"><svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="1" y="1" width="14" height="10" fill="#c0c0c0"/><rect x="2" y="2" width="12" height="8" fill="#000080"/><rect x="5" y="12" width="6" height="1" fill="#808080"/><rect x="3" y="13" width="10" height="2" fill="#c0c0c0"/></svg>Meu computador</div>
    <div class="icon2" style="top:96px" role="button" tabindex="0" data-open="p2trash"><svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="M3 4h10l-1 11H4z" fill="#c0c0c0"/><rect x="2" y="2" width="12" height="2" fill="#808080"/><rect x="6" y="6" width="1" height="7" fill="#808080"/><rect x="9" y="6" width="1" height="7" fill="#808080"/></svg>Lixeira</div>
    <div class="center"><div class="winwrap">
      <article class="w95 bev wm" id="w2">
        <div class="w95-t" data-drag><span>Instalar Vinícius — assistente</span><div><i class="bev">_</i><i class="bev">□</i><i class="bev" data-close role="button" aria-label="Fechar">×</i></div></div>
        <div class="inst">
          <div class="inst-side" aria-hidden="true"><svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="1" y="2" width="14" height="9" fill="#c0c0c0"/><rect x="2" y="3" width="12" height="7" fill="#008080"/><rect x="3" y="4" width="3" height="1" fill="#fff"/><rect x="3" y="6" width="6" height="1" fill="#fff"/><rect x="6" y="11" width="4" height="1" fill="#808080"/><rect x="3" y="12" width="10" height="3" fill="#c0c0c0"/><rect x="4" y="13" width="4" height="1" fill="#808080"/><rect x="11" y="13" width="1" height="1" fill="#0f0"/></svg></div>
          <div class="inst-main">
            <h2>Por onde passei</h2>
            <p>Cada etapa instalou uma peça nova: do app da faculdade aos pagamentos.</p>
            <div class="step" data-on="1"><i class="box sunk"></i><div><h3>Estagiário Full Stack — UNIMAR <small>mar/2025 – set/2025</small></h3><p>Back-end do app UniLife em Node.js + PostgreSQL e front-end em React Native. Responsável pelo sistema de eventos universitários que converte horas de participação em pontos trocáveis por produtos.</p></div></div>
            <div class="step" data-on="1"><i class="box sunk"></i><div><h3>Estagiário de Desenvolvimento — Sky <small>set/2025 – fev/2026</small></h3><p>Configuração de rotas no Kong (API Gateway) e integração entre microsserviços, bancos relacionais e não relacionais e primeira imersão em arquitetura hexagonal.</p></div></div>
            <div class="step" data-on="2"><i class="box sunk"></i><div><h3>Trainee Back-end — DirecTV/Sky <small>fev/2026 – hoje</small></h3><p>Payment Engine. Liderei a migração de 7 microsserviços do Serverless Framework para AWS CDK (Node 18 → 24), com 132 requisições no Postman e documentação técnica. Conduzi o piloto de arquitetura hexagonal para acelerar a integração de novos gateways e implementei o CRUD de regras de parcelamento em DynamoDB com 100% de cobertura de testes.</p></div></div>
            <div class="prog">Instalando: Trainee Back-end. Esta etapa ainda está em andamento.<div class="bar sunk"><div id="bar95"></div></div></div>
          </div>
        </div>
        <div class="btns" aria-hidden="true"><span class="bev">&lt; Voltar</span><span class="bev">Avançar &gt;</span><span class="bev">Cancelar</span></div>
      </article>
    </div></div>
    <article class="w95 bev wm pop" id="p2pc" hidden style="left:110px;top:30px;width:min(380px,92vw)"><div class="w95-t" data-drag><span>Propriedades do sistema</span><div><i class="bev" data-close role="button" aria-label="Fechar">×</i></div></div>
      <div style="padding:16px;font-size:14px;display:grid;grid-template-columns:80px 1fr;gap:14px;align-items:start"><svg viewBox="0 0 16 16" shape-rendering="crispEdges" style="width:70px"><rect x="1" y="1" width="14" height="10" fill="#c0c0c0"/><rect x="2" y="2" width="12" height="8" fill="#008080"/><rect x="3" y="13" width="10" height="2" fill="#c0c0c0"/></svg>
      <div><b>Sistema:</b><br>Vinícius 95, versão 21<br><br><b>Registrado para:</b><br>Payment Engine, DirecTV/Sky<br><br><b>Computador:</b><br>Processador movido a café<br>Memória: TypeScript, Node.js, AWS</div></div>
      <div class="btns"><span class="bev" data-close role="button">OK</span></div></article>
    <article class="w95 bev wm pop" id="p2trash" hidden style="left:140px;top:150px;width:min(320px,92vw)"><div class="w95-t" data-drag><span>Lixeira</span><div><i class="bev" data-close role="button" aria-label="Fechar">×</i></div></div>
      <div class="sunk" style="background:#fff;margin:4px;padding:30px 14px;font-size:14px;text-align:center">0 objeto(s)</div></article>
    <article class="w95 bev wm pop" id="p2doc" hidden style="left:22%;top:60px;width:min(420px,92vw)"><div class="w95-t" data-drag><span>leia-me.txt — Bloco de notas</span><div><i class="bev" data-close role="button" aria-label="Fechar">×</i></div></div>
      <div class="w95-menu" aria-hidden="true" style="display:flex;gap:14px;font-size:14px;padding:3px 6px"><span>Arquivo</span><span>Editar</span><span>Pesquisar</span><span>Ajuda</span></div>
      <pre class="sunk" style="background:#fff;margin:2px;padding:10px;font:14px/1.45 'Courier New',monospace;white-space:pre-wrap">Este site conta minha trajetória como a evolução do computador.

Role a página para avançar no tempo, clique nos ícones para abrir janelas e arraste as janelas pela barra de título.

— Vini</pre></article>
    <div class="smenu bev" id="smenu">
      <div class="band"><b>Vinícius</b>95</div>
      <ul>
        <li data-open="p2pc" role="button" tabindex="0"><svg viewBox="0 0 16 16"><rect x="1" y="3" width="14" height="10" fill="#808000"/><rect x="2" y="5" width="12" height="7" fill="#ffff80"/></svg>Programas<span>▸</span></li>
        <li data-open="p2doc" role="button" tabindex="0"><svg viewBox="0 0 16 16"><path d="M3 1h7l3 3v11H3z" fill="#fff" stroke="#000"/></svg>Documentos<span>▸</span></li>
        <li id="miInstall" data-open="w2" role="button" tabindex="0"><svg viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="9" fill="#c0c0c0" stroke="#000"/><rect x="3" y="3" width="10" height="6" fill="#008080"/><rect x="4" y="12" width="8" height="3" fill="#c0c0c0" stroke="#000"/></svg>Instalar carreira</li>
        <li data-open="p2pc" role="button" tabindex="0"><svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="#c0c0c0" stroke="#000"/><circle cx="8" cy="8" r="2" fill="#808080"/></svg>Configurações<span>▸</span></li>
        <hr>
        <li data-go="academy" role="button" tabindex="0"><svg viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" fill="#000080"/><rect x="7" y="4" width="2" height="6" fill="#fff"/></svg>Desligar...</li>
      </ul>
    </div>
    <div class="taskbar"><span class="start bev" id="startBtn" role="button" tabindex="0" data-menu="smenu"><i></i>Iniciar</span><span class="task sunk" id="task95" role="button" tabindex="0" data-open="w2">Instalar Vinícius</span><span class="clock sunk" id="clock">22:18</span></div>
    <svg class="cursor" id="c2" viewBox="0 0 12 19" shape-rendering="crispEdges"><path d="M0 0v16l4-4 3 7 2-1-3-6h6z" fill="#fff" stroke="#000" stroke-width="1"/></svg>
    <div class="ov shut" id="shut95">Agora você pode desligar o computador com segurança.</div>
  </div>
</section>
`;
