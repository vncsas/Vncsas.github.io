/**
 * Marcação da época 1989 · MODO TEXTO (educação).
 * Fica num módulo JS (e não num .html buscado com fetch) porque servidores de
 * desenvolvimento como o Live Server alteram arquivos .html servidos e cortam
 * o final deles. O comentário "html" antes da crase ativa o realce de HTML no VS Code
 * com a extensão "es6-string-html".
 *
 * Cada .row da esquerda corresponde ao .det de mesmo índice na direita.
 */
export default /* html */ `
<section class="era" id="educacao" data-era="1" data-year="1989" data-name="modo texto">
  <div class="stage" id="s1b">
    <div class="dos">
      <div class="dos-top" aria-hidden="true"><b>Esquerdo</b><span>Arquivo</span><span>Comandos</span><span>Opções</span><span>Direito</span></div>

      <div class="panels">
        <div class="pan">
          <h3>C:\\EDUCACAO</h3>
          <div class="cols" aria-hidden="true"><span>Nome</span><span>Período</span></div>
          <div class="files" role="listbox" aria-label="Arquivos de educação">
            <button class="row" role="option" data-on="0"><span>ETEC.TXT</span><span>2021–2023</span></button>
            <button class="row" role="option" data-on="0"><span>UNIVEM.TXT</span><span>2022–2023</span></button>
            <button class="row" role="option" data-on="1"><span>UNIMAR.TXT</span><span>2024–hoje</span></button>
            <button class="row" role="option" data-on="0"><span>PESQUISA.TXT</span><span>2026–hoje</span></button>
            <button class="row" role="option" data-on="0"><span>CURSOS.TXT</span><span>2022–2023</span></button>
            <button class="row" role="option" data-on="0"><span>IDIOMAS.TXT</span><span>em curso</span></button>
            <button class="row" role="option" data-on="0"><span>PROXIMOS.BAT</span><span>2027+</span></button>
          </div>
          <div class="free">7 arquivo(s) · aprendendo sempre</div>
          <div class="tip">↑ ↓ ou clique para abrir um arquivo</div>
        </div>

        <div class="pan">
          <h3>Visualizar</h3>
          <div class="view" id="dosView">

            <article class="det" data-on="0">
              <h4>Técnico em Desenvolvimento de Sistemas</h4>
              <dl><dt>Onde</dt><dd>ETEC Antônio Devisate, integrado ao ensino médio</dd><dt>Quando</dt><dd>jan/2021 – dez/2023</dd></dl>
              <p>Onde tudo começou: primeiro contato com PHP, SQL, lógica web e design básico, despertando a vocação que guia minha carreira até hoje.</p>
              <h5>O que ficou</h5>
              <ul><li>Lógica de programação e primeiros sistemas web</li><li>Banco de dados relacional e SQL</li><li>Base para entrar direto na faculdade de Computação</li></ul>
            </article>

            <article class="det" data-on="0">
              <h4>Imersão Dev Full Stack</h4>
              <dl><dt>Onde</dt><dd>Projeto DEVMenthors UNIVEM</dd><dt>Quando</dt><dd>mar/2022 – dez/2023</dd></dl>
              <p>Dois anos de imersão prática em desenvolvimento, com contato direto com profissionais do mercado e projetos reais que moldaram a base da minha carreira.</p>
              <p class="note">Foi aqui que eu entrei como aluno. Hoje, no DEVMenthors da UNIMAR, sou coordenador pedagógico.</p>
            </article>

            <article class="det" data-on="1">
              <h4>Bacharelado em Ciência da Computação</h4>
              <dl><dt>Onde</dt><dd>UNIMAR, Marília (SP)</dd><dt>Quando</dt><dd>jan/2024 – 2027</dd><dt>Andamento</dt><dd><span class="bar" aria-label="6º de 8 termos">████████████████████████░░░░░░░░</span> 6º de 8 termos</dd></dl>
              <p>Aprofundando a base científica em algoritmos, arquitetura de sistemas e performance computacional necessária para grandes infraestruturas distribuídas.</p>
              <h5>Disciplinas e projetos em destaque</h5>
              <ul>
                <li><b>Fábrica de Projetos:</b> PinguPharma, gestão de estoque de medicamentos para UBS. Migramos um monolito Laravel para uma API em TypeScript (Fastify + Prisma) com portas e adaptadores e front em React, num grupo de 6 pessoas.</li>
                <li><b>Compiladores e Linguagens Formais:</b> autômatos finitos, determinização e minimização.</li>
                <li><b>Sistemas Operacionais:</b> seminário sobre entrada e saída no MINIX 3.</li>
                <li><b>Desenvolvimento de jogos:</b> RPG de fantasia em 3D na Unity, onde cuido da animação dos personagens.</li>
              </ul>
            </article>

            <article class="det" data-on="0">
              <h4>Iniciação científica</h4>
              <dl><dt>Tema</dt><dd>Machine learning com biópsia líquida para detecção precoce de vários tipos de câncer (MCED)</dd><dt>Base</dt><dd>dados públicos do CancerSEEK</dd><dt>Status</dt><dd>em andamento, com orientação de um professor</dd></dl>
              <p>A ideia é usar ML sobre dados de exames de sangue para identificar sinais de câncer cedo, antes dos sintomas. A pesquisa deve virar meu TCC.</p>
              <p class="note">Quero fazer mestrado em IA, e essa pesquisa é o primeiro passo nesse caminho.</p>
            </article>

            <article class="det" data-on="0">
              <h4>Cursos e eventos</h4>
              <ul class="list">
                <li><b>Workshop de Docker</b><span>UNIVEM · abr/2023</span></li>
                <li><b>Bootcamp Jovem Programador</b><span>UNIMAR · set/2023</span></li>
                <li><b>Hackathon Humanas Connect</b><span>UNIMAR · set/2022</span></li>
              </ul>
            </article>

            <article class="det" data-on="0">
              <h4>Idiomas</h4>
              <dl><dt>Português</dt><dd>nativo</dd><dt>Espanhol</dt><dd>em estudo, uso no trabalho; curso Español Básico 1 pela Universidad Santo Tomás</dd><dt>Inglês</dt><dd>em estudo</dd></dl>
            </article>

            <article class="det" data-on="0">
              <h4>Próximos passos</h4>
              <pre class="bat">@ECHO OFF
REM planos de estudo</pre>
              <ul>
                <li><b>Pós-graduação</b> a partir de 2027</li>
                <li><b>Curso de inglês</b> em 2027</li>
                <li><b>Mestrado em IA</b> mais para frente, por isso já comecei a iniciação científica</li>
                <li><b>Agora nas férias:</b> estruturas de dados, system design, arquitetura e modelagem de banco de dados</li>
              </ul>
            </article>

          </div>
        </div>
      </div>

      <div class="prompt" aria-hidden="true">C:\\EDUCACAO&gt;<i class="caret"></i></div>
      <div class="fkeys"><b>1</b><button class="fk" data-fk="help">Ajuda</button><b>2</b><span>Menu</span><b>3</b><span>Ver</span><b>4</b><span>Editar</span><b>5</b><span>Copiar</span><b>10</b><button class="fk" data-go="sobre">Sair</button></div>
    </div>

    <div class="dos-help" id="dosHelp" hidden>
      <h4>Ajuda</h4>
      <p>Clique num arquivo ou use as setas ↑ ↓ para ver o conteúdo.</p>
      <p>Sair (F10) leva para a próxima época.</p>
      <button class="fk" data-fk="help">OK</button>
    </div>

    <div class="ov dosboot" id="dosboot" aria-hidden="true"><div><span class="ln">C:\\&gt; cd \\EDUCACAO</span><span class="ln">C:\\EDUCACAO&gt; dir /w</span><span class="ln">C:\\EDUCACAO&gt; gerente</span></div></div>
  </div>
</section>
`;
