/**
 * Marcação da época 1981 · MODO TEXTO.
 * Fica num módulo JS (e não num .html buscado com fetch) porque servidores de
 * desenvolvimento como o Live Server alteram arquivos .html servidos e cortam
 * o final deles. O comentário "html" antes da crase ativa o realce de HTML no VS Code
 * com a extensão "es6-string-html".
 */
export default /* html */ `
<section class="era" id="educacao" data-era="1" data-year="1981" data-name="modo texto">
  <div class="stage" id="s1b">
    <div class="dos">
      <div class="dos-top" aria-hidden="true"><b>Esquerdo</b><span>Arquivo</span><span>Comandos</span><span>Opções</span><span>Direito</span></div>
      <div class="panels">
        <div class="pan"><h3>C:\\EDUCACAO</h3>
          <div class="cols"><span>Nome</span><span>Período</span></div>
          <div class="row" data-on="0"><span>ETEC.TXT</span><span>2021–2023</span></div>
          <div class="row" data-on="0"><span>UNIVEM.TXT</span><span>2022–2023</span></div>
          <div class="row" data-on="1"><span>UNIMAR.TXT</span><span>2024–hoje</span></div>
          <div class="row" data-on="0"><span>CURSOS.TXT</span><span>2022–2023</span></div>
          <div class="free">4 arquivo(s) · aprendendo sempre</div>
        </div>
        <div class="pan"><h3>Visualizar</h3>
          <div class="det" data-on="0"><h4>Técnico em Desenvolvimento de Sistemas</h4><div><span class="k">Onde:</span> ETEC Antônio Devisate, integrado ao médio</div><div><span class="k">Quando:</span> jan/2021 – dez/2023</div><p>Onde tudo começou: primeiro contato com PHP, SQL, lógica web e design básico, despertando a vocação que guia minha carreira até hoje.</p></div>
          <div class="det" data-on="0"><h4>Imersão Dev Full Stack</h4><div><span class="k">Onde:</span> Projeto DEVMenthors UNIVEM</div><div><span class="k">Quando:</span> mar/2022 – dez/2023</div><p>Dois anos de imersão prática em desenvolvimento, contato direto com profissionais do mercado e projetos reais que moldaram a base da minha carreira.</p></div>
          <div class="det" data-on="1"><h4>Bacharelado em Ciência da Computação</h4><div><span class="k">Onde:</span> UNIMAR, 6º termo</div><div><span class="k">Quando:</span> jan/2024 – hoje</div><p>Aprofundando a base científica em algoritmos, arquitetura de sistemas e performance computacional necessária para grandes infraestruturas distribuídas.</p></div>
          <div class="det" data-on="0"><h4>Cursos e eventos</h4><div><span class="k">Workshop de Docker:</span> UNIVEM, abr/2023</div><div><span class="k">Bootcamp Jovem Programador:</span> UNIMAR, set/2023</div><div><span class="k">Hackathon Humanas Connect:</span> UNIMAR, set/2022</div></div>
        </div>
      </div>
      <div class="fkeys" aria-hidden="true"><b>1</b><span>Ajuda</span><b>2</b><span>Menu</span><b>3</b><span>Ver</span><b>4</b><span>Editar</span><b>5</b><span>Copiar</span><b>10</b><span>Sair</span></div>
    </div>
    <div class="ov dosboot" id="dosboot" aria-hidden="true"><div><span class="ln">C:\\&gt; cd \\EDUCACAO</span><span class="ln">C:\\EDUCACAO&gt; dir /w</span><span class="ln">C:\\EDUCACAO&gt; gerente</span></div></div>
  </div>
</section>
`;
