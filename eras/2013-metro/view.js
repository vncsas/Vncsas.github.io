/**
 * Marcação da época 2013 · PLANO.
 * Fica num módulo JS (e não num .html buscado com fetch) porque servidores de
 * desenvolvimento como o Live Server alteram arquivos .html servidos e cortam
 * o final deles. O comentário "html" antes da crase ativa o realce de HTML no VS Code
 * com a extensão "es6-string-html".
 */
export default /* html */ `
<section class="era" id="projetos" data-era="7" data-year="2013" data-name="design plano">
  <div class="stage" id="s4">
    <div class="m-head"><div><h2>Início</h2><p>Projetos que construí ou em que estou envolvido. Clique em um bloco para ver os detalhes.</p></div><div class="me"><span>Vinícius</span><i>V</i></div></div>
    <div class="viewport"><div class="track" id="track">
      <div class="tile w2 h2 live" role="button" tabindex="0" data-proj="unilife"><div class="flip">
        <div class="f c1"><small>Mobile, gamificação</small><svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2M10 8l2-2 2 2M12 6v6"/></svg><h3>UniLife</h3></div>
        <div class="f back c1"><small>React Native · Node.js · PostgreSQL</small><p style="margin-top:auto">App oficial de eventos da universidade com sistema de check-in e recompensas reais vinculadas ao desempenho acadêmico.</p></div>
      </div></div>
      <div class="tile w2 live" role="button" tabindex="0" data-proj="filme"><div class="flip">
        <div class="f c4"><small>Back-end</small><h3>Filme API</h3></div>
        <div class="f back c4"><p>Microsserviços com cache distribuído em Redis e filas assíncronas. NestJS, Redis e Docker.</p></div>
      </div></div>
      <div class="tile w2" role="button" tabindex="0" data-proj="cdk"><div class="flip">
        <div class="f c3"><small>Trabalho, infraestrutura</small><h3>7 microsserviços para AWS CDK</h3><p>Do Serverless Framework para CDK, Node 18 → 24, validado em DEV e STG.</p></div>
      </div></div>
      <div class="tile live" role="button" tabindex="0" data-proj="parc"><div class="flip">
        <div class="f c6"><svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/></svg><h3>Regras de parcelamento</h3></div>
        <div class="f back c6"><p>CRUD em DynamoDB com 100% de cobertura de testes.</p></div>
      </div></div>
      <div class="tile live" role="button" tabindex="0" data-proj="ia"><div class="flip">
        <div class="f c2"><svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="8"/></svg><h3>IA e biópsia líquida</h3></div>
        <div class="f back c2"><p>Pesquisa sobre IA na detecção precoce de múltiplos cânceres (MCED).</p></div>
      </div></div>
      <div class="tile w2 h2 live" role="button" tabindex="0" data-proj="pingu"><div class="flip">
        <div class="f c5"><small>Faculdade, em grupo</small><svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13"/><path d="M9 7V4h6v3M12 10v7M8.5 13.5h7"/></svg><h3>PinguPharma</h3></div>
        <div class="f back c5"><small>PinguPharma</small><p style="margin-top:auto">Gestão de estoque de medicamentos para Unidades Básicas de Saúde, feito em grupo na disciplina Fábrica de Projetos.</p></div>
      </div></div>
      <div class="tile w2" role="button" tabindex="0" data-proj="hex"><div class="flip">
        <div class="f c3"><small>Arquitetura, trabalho</small><h3>Piloto de arquitetura hexagonal</h3><p>Serviço de pagamentos recorrentes migrado para Ports &amp; Adapters.</p></div>
      </div></div>
      <div class="tile live" role="button" tabindex="0" data-proj="sexta"><div class="flip">
        <div class="f c4"><svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 8h8M8 12h8M8 16h5"/></svg><h3>Sexta-Feira</h3></div>
        <div class="f back c4"><p>App desktop de notas, estudos, rotina e kanban, num lugar só.</p></div>
      </div></div>
      <div class="tile live" role="button" tabindex="0" data-proj="fin"><div class="flip">
        <div class="f c6"><svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg><h3>Finanças do Vini</h3></div>
        <div class="f back c6"><p>App Electron de controle financeiro nascido da minha planilha.</p></div>
      </div></div>
      <div class="tile w2" role="button" tabindex="0" data-proj="site"><div class="flip">
        <div class="f c7"><small>Este site</small><h3>Portfólio que evolui</h3><p>Do terminal ao vidro, animado com GSAP e ScrollTrigger.</p></div>
      </div></div>
    </div></div>
    <div class="mdet" id="mdet" role="dialog" aria-modal="true" aria-labelledby="mdT" hidden>
      <button class="mback" id="mback" aria-label="Voltar"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M13 8l-4 4 4 4M9 12h7"/></svg></button>
      <div class="mdin"><small id="mdK"></small><h2 id="mdT"></h2><p id="mdD"></p><div class="mdtags" id="mdS"></div></div>
    </div>
    <div class="ov hello" id="hello" aria-hidden="true"><div><h4>Olá.</h4><p>Estamos preparando seus projetos</p></div></div>
  </div>
</section>
`;
