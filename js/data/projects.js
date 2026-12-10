/**
 * Projetos exibidos em duas épocas:
 * - 2013 (blocos planos): tela de detalhes ao clicar
 * - 2026 (Finder): ícones e pré-visualização
 *
 * Campos: t = título, k = contexto, c = cor, ic = sigla do ícone,
 *         d = descrição, s = tecnologias
 */
export const PROJECTS = {
  unilife:{t:'UniLife', k:'Mobile, gamificação · estágio na UNIMAR', c:'#0078d7', ic:'U', d:'App oficial de eventos da universidade com sistema de check-in e recompensas reais vinculadas ao desempenho acadêmico. Desenvolvi o back-end em Node.js com PostgreSQL e o front-end em React Native, e fui responsável pelo sistema de eventos que converte horas de participação em pontos trocáveis por produtos.', s:['React Native','Node.js','PostgreSQL']},
  filme:{t:'Filme API', k:'Back-end', c:'#ff8c00', ic:'F', d:'Arquitetura de microsserviços de alto desempenho, com cache distribuído em Redis e gestão de filas assíncronas.', s:['NestJS','Redis','Docker']},
  cdk:{t:'Migração para AWS CDK', k:'Trabalho · Payment Engine, DirecTV/Sky', c:'#00a300', ic:'C', d:'Liderei a migração de 7 microsserviços do Serverless Framework para AWS CDK, subindo de Node.js 18 para 24, com validação em DEV e STG, uma coleção de 132 requisições no Postman e documentação técnica.', s:['AWS CDK','Node.js 24','AWS Lambda','Postman']},
  parc:{t:'Regras de parcelamento', k:'Trabalho · Payment Engine, DirecTV/Sky', c:'#008299', ic:'R', d:'Implementei o CRUD de regras de parcelamento com DynamoDB, incluindo modelagem de vigência com chave composta e escrita condicional, mantendo 100% de cobertura de testes.', s:['TypeScript','DynamoDB','AWS Lambda','Testes']},
  ia:{t:'IA e biópsia líquida', k:'Pesquisa acadêmica', c:'#e81123', ic:'IA', d:'Pesquisa sobre inteligência artificial aplicada à biópsia líquida para a detecção precoce de múltiplos tipos de câncer (MCED).', s:['Inteligência artificial','Pesquisa']},
  pingu:{t:'PinguPharma', k:'Faculdade, em grupo · Fábrica de Projetos', c:'#5c2d91', ic:'P', d:'Sistema de gestão de estoque de medicamentos para Unidades Básicas de Saúde, desenvolvido em grupo na disciplina Fábrica de Projetos da UNIMAR.', s:['Gestão de estoque','Saúde pública']},
  hex:{t:'Piloto de arquitetura hexagonal', k:'Trabalho · Payment Engine, DirecTV/Sky', c:'#00a300', ic:'H', d:'Propus e conduzi a migração de um serviço de pagamentos recorrentes para Arquitetura Hexagonal (Ports & Adapters), como piloto para acelerar a integração de novos gateways de pagamento.', s:['TypeScript','Node.js','Ports & Adapters','AWS Lambda']},
  sexta:{t:'Sexta-Feira', k:'Projeto pessoal · app desktop', c:'#ff8c00', ic:'S', d:'App desktop pessoal no estilo Notion + Obsidian, para notas, estudos, rotina, kanban e fluxogramas. A ideia é que ele vire uma assistente com IA.', s:['Desktop','Produtividade']},
  fin:{t:'Finanças do Vini', k:'Projeto pessoal · Electron', c:'#008299', ic:'$', d:'App de controle financeiro pessoal para Windows, feito em Electron a partir da planilha de gastos mensais que eu já usava.', s:['Electron','JavaScript']},
  site:{t:'Este portfólio', k:'Projeto pessoal', c:'#2d89ef', ic:'</>', d:'Cada época é uma cena animada pela rolagem, do terminal à área de trabalho atual, com janelas que dá para abrir e arrastar.', s:['HTML','CSS','JavaScript','GSAP']}
}
