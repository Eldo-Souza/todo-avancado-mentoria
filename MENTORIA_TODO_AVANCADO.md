# MENTORIA TODO AVANÇADO
## Guia de Estudos Definitivo: Entendendo Linha por Linha o Projeto Construído em Aula

**Autor dos Estudos:** Eldo Souza  
**Escopo Técnico:** HTML5, CSS3, JavaScript ES6 (DOM, Eventos, Event Delegation, LocalStorage) e Transição para React  
**Data:** Junho de 2026  
**Status:** Material Didático Revisado e Formatado  

---

# ÍNDICE DO CURSO

- [Apresentação](#apresentacao)
- [Parte 1 — VISÃO GERAL DA APLICAÇÃO](#parte-1-visao-geral-da-aplicacao)
  - [O OBJETIVO DA APLICAÇÃO](#o-objetivo-da-aplicacao)
  - [O FLUXO COMPLETO DA APLICAÇÃO](#o-fluxo-completo-da-aplicacao)
  - [O QUE O USUÁRIO ENXERGA](#o-que-o-usuario-enxerga)
  - [O QUE O NAVEGADOR ENXERGA](#o-que-o-navegador-enxerga)
  - [OS 4 PILARES DA APLICAÇÃO](#os-4-pilares-da-aplicacao)
  - [COMO OS 4 PILARES SE CONECTAM](#como-os-4-pilares-se-conectam)
  - [O CICLO MAIS IMPORTANTE DO PROJETO](#o-ciclo-mais-importante-do-projeto)
  - [COMO UM DESENVOLVEDOR SÊNIOR ENXERGA O PROJETO](#como-um-desenvolvedor-senior-enxerga-o-projeto)
  - [O QUE APRENDEREMOS NA PRÓXIMA PARTE](#o-que-aprenderemos-na-proxima-parte)
- [Parte 2 — ANÁLISE COMPLETA DO HTML](#parte-2-analise-completa-do-html)
  - [O QUE É O HTML DESTE PROJETO?](#o-que-e-o-html-deste-projeto)
  - [A PRIMEIRA LINHA](#a-primeira-linha)
  - [O QUE ELA FAZ?](#o-que-ela-faz)
  - [SEM ESSA LINHA](#sem-essa-linha)
  - [A TAG HTML](#a-tag-html)
  - [O QUE ELA REPRESENTA?](#o-que-ela-representa)
  - [O ATRIBUTO LANG](#o-atributo-lang)
  - [POR QUE ISSO EXISTE?](#por-que-isso-existe)
  - [A ÁREA HEAD](#a-area-head)
  - [META CHARSET](#meta-charset)
  - [META VIEWPORT](#meta-viewport)
  - [TITLE](#title)
  - [IMPORTANDO O CSS](#importando-o-css)
  - [FONT AWESOME](#font-awesome)
  - [IMPORTANDO O JAVASCRIPT](#importando-o-javascript)
  - [O ATRIBUTO DEFER](#o-atributo-defer)
  - [COMEÇANDO O BODY](#comecando-o-body)
  - [O CONTAINER PRINCIPAL](#o-container-principal)
  - [O HEADER](#o-header)
  - [O PRIMEIRO FORMULÁRIO](#o-primeiro-formulario)
  - [O INPUT PRINCIPAL](#o-input-principal)
  - [O BOTÃO DE ADICIONAR](#o-botao-de-adicionar)
  - [O ÍCONE DE MAIS](#o-icone-de-mais)
  - [FORMULÁRIO DE EDIÇÃO](#formulario-de-edicao)
  - [POR QUE ELE COMEÇA ESCONDIDO?](#por-que-ele-comeca-escondido)
  - [O INPUT DE EDIÇÃO](#o-input-de-edicao)
  - [BOTÃO CANCELAR](#botao-cancelar)
  - [O QUE APRENDEREMOS NA PRÓXIMA PARTE](#o-que-aprenderemos-na-proxima-parte)
- [Parte 3 — HTML — TOOLBAR, PESQUISA, FILTRO E LISTA DE TAREFAS](#parte-3-html-toolbar-pesquisa-filtro-e-lista-de-tarefas)
  - [A TOOLBAR](#a-toolbar)
  - [O QUE É UMA TOOLBAR?](#o-que-e-uma-toolbar)
  - [POR QUE ISSO É IMPORTANTE?](#por-que-isso-e-importante)
  - [ÁREA DE PESQUISA](#area-de-pesquisa)
  - [O TÍTULO](#o-titulo)
  - [FORMULÁRIO DE PESQUISA](#formulario-de-pesquisa)
  - [O INPUT DE PESQUISA](#o-input-de-pesquisa)
  - [O PLACEHOLDER](#o-placeholder)
  - [O BOTÃO DE LIMPAR](#o-botao-de-limpar)
  - [O ÍCONE DE APAGAR](#o-icone-de-apagar)
  - [ÁREA DE FILTRO](#area-de-filtro)
  - [O TÍTULO](#o-titulo)
  - [O SELECT](#o-select)
  - [O ID](#o-id)
  - [PRIMEIRA OPÇÃO](#primeira-opcao)
  - [SEGUNDA OPÇÃO](#segunda-opcao)
  - [TERCEIRA OPÇÃO](#terceira-opcao)
  - [OBSERVAÇÃO IMPORTANTE](#observacao-importante)
  - [A ÁREA MAIS IMPORTANTE](#a-area-mais-importante)
  - [O BLOCO COMENTADO](#o-bloco-comentado)
  - [ESTRUTURA DE UMA TAREFA](#estrutura-de-uma-tarefa)
  - [O TEXTO DA TAREFA](#o-texto-da-tarefa)
  - [BOTÃO CONCLUIR](#botao-concluir)
  - [BOTÃO EDITAR](#botao-editar)
  - [BOTÃO REMOVER](#botao-remover)
  - [OBSERVE UM PADRÃO IMPORTANTE](#observe-um-padrao-importante)
  - [COMO O HTML E O JAVASCRIPT SE CONECTAM](#como-o-html-e-o-javascript-se-conectam)
  - [RESUMO DA PARTE 3](#resumo-da-parte-3)
  - [CHECKLIST](#checklist)
  - [O QUE APRENDEREMOS NA PRÓXIMA PARTE](#o-que-aprenderemos-na-proxima-parte)
- [Parte 4 — ANÁLISE COMPLETA DO CSS](#parte-4-analise-completa-do-css)
  - [COMO UM DESENVOLVEDOR ENXERGA O CSS](#como-um-desenvolvedor-enxerga-o-css)
  - [O RESET CSS](#o-reset-css)
  - [O QUE SIGNIFICA O *](#o-que-significa-o)
  - [PADDING: 0](#padding-0)
  - [MARGIN: 0](#margin-0)
  - [FONT-FAMILY](#font-family)
  - [COLOR](#color)
  - [333 significa:](#333-significa)
  - [333 é mais confortável visualmente.](#333-e-mais-confortavel-visualmente)
  - [BOX-SIZING](#box-sizing)
  - [SEM BORDER-BOX](#sem-border-box)
  - [COM BORDER-BOX](#com-border-box)
  - [O BODY](#o-body)
  - [BACKGROUND-IMAGE](#background-image)
  - [BACKGROUND-POSITION](#background-position)
  - [BACKGROUND-SIZE](#background-size)
  - [ESTILO DOS BOTÕES](#estilo-dos-botoes)
  - [BACKGROUND-COLOR](#background-color)
  - [BORDER](#border)
  - [CURSOR](#cursor)
  - [DISPLAY FLEX](#display-flex)
  - [SEM FLEX](#sem-flex)
  - [COM FLEX](#com-flex)
  - [JUSTIFY-CONTENT](#justify-content)
  - [ALIGN-ITEMS](#align-items)
  - [TRANSITION](#transition)
  - [EFEITO HOVER](#efeito-hover)
  - [O QUE MUDA?](#o-que-muda)
  - [A CLASSE MAIS IMPORTANTE DO PROJETO](#a-classe-mais-importante-do-projeto)
  - [O QUE DISPLAY NONE FAZ?](#o-que-display-none-faz)
  - [ONDE ELA É USADA?](#onde-ela-e-usada)
  - [O CONTAINER PRINCIPAL](#o-container-principal)
  - [MAX-WIDTH](#max-width)
  - [MARGIN](#margin)
  - [BACKGROUND-COLOR](#background-color)
  - [BORDER-RADIUS](#border-radius)
  - [COMO UM DESENVOLVEDOR SÊNIOR ENXERGA ESSA PARTE](#como-um-desenvolvedor-senior-enxerga-essa-parte)
  - [RESUMO DA PARTE 4](#resumo-da-parte-4)
  - [CHECKLIST](#checklist)
  - [O QUE APRENDEREMOS NA PRÓXIMA PARTE](#o-que-aprenderemos-na-proxima-parte)
- [Parte 5 — CSS — FORMULÁRIOS, TOOLBAR, TODO LIST E CLASSE .DONE](#parte-5-css-formularios-toolbar-todo-list-e-classe-done)
  - [FORMULÁRIOS](#formularios)
  - [O QUE ISSO SIGNIFICA?](#o-que-isso-significa)
  - [POR QUE AGRUPAR?](#por-que-agrupar)
  - [todo-form {](#todo-form)
  - [PADDING](#padding)
  - [BORDER-BOTTOM](#border-bottom)
  - [TÍTULOS DOS FORMULÁRIOS](#titulos-dos-formularios)
  - [FONT-WEIGHT](#font-weight)
  - [FORM-CONTROL](#form-control)
  - [SEM FLEX](#sem-flex)
  - [COM FLEX](#com-flex)
  - [INPUT DOS FORMULÁRIOS](#input-dos-formularios)
  - [BOTÃO CANCELAR](#botao-cancelar)
  - [TOOLBAR](#toolbar)
  - [O QUE A TOOLBAR CONTÉM?](#o-que-a-toolbar-contem)
  - [DISPLAY FLEX](#display-flex)
  - [ÁREA DE PESQUISA](#area-de-pesquisa)
  - [WIDTH](#width)
  - [FILTRO](#filtro)
  - [POR QUE PESQUISA É MAIOR?](#por-que-pesquisa-e-maior)
  - [O INPUT DE PESQUISA](#o-input-de-pesquisa)
  - [FILTRO](#filtro)
  - [FLEX-DIRECTION](#flex-direction)
  - [A LISTA DE TAREFAS](#a-lista-de-tarefas)
  - [DISPLAY FLEX](#display-flex)
  - [JUSTIFY-CONTENT](#justify-content)
  - [ALIGN-ITEMS](#align-items)
  - [PADDING](#padding)
  - [TRANSITION](#transition)
  - [O TÍTULO DA TAREFA](#o-titulo-da-tarefa)
  - [O QUE FLEX: 1 FAZ?](#o-que-flex-1-faz)
  - [ESPAÇO ENTRE BOTÕES](#espaco-entre-botoes)
  - [A CLASSE MAIS IMPORTANTE DO PROJETO](#a-classe-mais-importante-do-projeto)
  - [O FUNDO DA TAREFA CONCLUÍDA](#o-fundo-da-tarefa-concluida)
  - [O TEXTO DA TAREFA CONCLUÍDA](#o-texto-da-tarefa-concluida)
  - [COR BRANCA](#cor-branca)
  - [LINE-THROUGH](#line-through)
  - [FONT-STYLE](#font-style)
  - [O EXEMPLO MAIS IMPORTANTE DE CSS + JAVASCRIPT](#o-exemplo-mais-importante-de-css-javascript)
  - [RESUMO DA PARTE 5](#resumo-da-parte-5)
  - [CHECKLIST](#checklist)
  - [O QUE APRENDEREMOS NA PRÓXIMA PARTE](#o-que-aprenderemos-na-proxima-parte)
- [Parte 6 — JAVASCRIPT — SELEÇÃO DE ELEMENTOS E REFERÊNCIAS DOM](#parte-6-javascript-selecao-de-elementos-e-referencias-dom)
  - [O PRIMEIRO BLOCO DO ARQUIVO](#o-primeiro-bloco-do-arquivo)
  - [A PRIMEIRA LINHA](#a-primeira-linha)
  - [O QUE É CONST?](#o-que-e-const)
  - [POR QUE USAR CONST AQUI?](#por-que-usar-const-aqui)
  - [O QUE É DOCUMENT?](#o-que-e-document)
  - [O QUE É QUERYSELECTOR?](#o-que-e-queryselector)
  - [O QUE SIGNIFICA O #?](#o-que-significa-o)
  - [RESULTADO FINAL](#resultado-final)
  - [SEGUNDA LINHA](#segunda-linha)
  - [POR QUE ISSO É IMPORTANTE?](#por-que-isso-e-importante)
  - [TERCEIRA LINHA](#terceira-linha)
  - [QUARTA LINHA](#quarta-linha)
  - [QUINTA LINHA](#quinta-linha)
  - [SEXTA LINHA](#sexta-linha)
  - [SÉTIMA LINHA](#setima-linha)
  - [OITAVA LINHA](#oitava-linha)
  - [NONA LINHA](#nona-linha)
  - [A ÚNICA VARIÁVEL SEM QUERYSELECTOR](#a-unica-variavel-sem-queryselector)
  - [O QUE SIGNIFICA LET?](#o-que-significa-let)
  - [PARA QUE SERVE OLDINPUTVALUE?](#para-que-serve-oldinputvalue)
  - [VISÃO DE DESENVOLVEDOR SÊNIOR](#visao-de-desenvolvedor-senior)
  - [MAPA MENTAL](#mapa-mental)
  - [RESUMO DA PARTE 6](#resumo-da-parte-6)
  - [CHECKLIST](#checklist)
  - [O QUE APRENDEREMOS NA PRÓXIMA PARTE](#o-que-aprenderemos-na-proxima-parte)
- [Parte 7 — JAVASCRIPT — FUNÇÃO SAVETODO E CRIAÇÃO DINÂMICA DE TAREFAS](#parte-7-javascript-funcao-savetodo-e-criacao-dinamica-de-tarefas)
  - [POR QUE ESSA FUNÇÃO EXISTE?](#por-que-essa-funcao-existe)
  - [O QUE É UMA FUNÇÃO?](#o-que-e-uma-funcao)
  - [PARÂMETRO 1](#parametro-1)
  - [PARÂMETRO 2](#parametro-2)
  - [PARÂMETRO 3](#parametro-3)
  - [CRIAÇÃO DA TAREFA](#criacao-da-tarefa)
  - [O QUE É CREATEELEMENT?](#o-que-e-createelement)
  - [ADICIONANDO CLASSE](#adicionando-classe)
  - [CRIANDO O TÍTULO](#criando-o-titulo)
  - [INSERINDO TEXTO](#inserindo-texto)
  - [APPENDCHILD](#appendchild)
  - [CRIANDO O BOTÃO DE CONCLUSÃO](#criando-o-botao-de-conclusao)
  - [ADICIONANDO CLASSE](#adicionando-classe)
  - [INNERHTML](#innerhtml)
  - [POR QUE INNERHTML?](#por-que-innerhtml)
  - [APPENDCHILD NOVAMENTE](#appendchild-novamente)
  - [O MESMO PROCESSO ACONTECE COM](#o-mesmo-processo-acontece-com)
  - [RESULTADO FINAL DA ESTRUTURA](#resultado-final-da-estrutura)
  - [A PARTE MAIS INTERESSANTE](#a-parte-mais-interessante)
  - [395169;](#395169)
  - [SALVANDO NO LOCAL STORAGE](#salvando-no-local-storage)
  - [O MOMENTO EM QUE A TAREFA NASCE](#o-momento-em-que-a-tarefa-nasce)
  - [LIMPANDO O INPUT](#limpando-o-input)
  - [FOCUS](#focus)
  - [COMO UM DESENVOLVEDOR SÊNIOR ENXERGA ESSA FUNÇÃO](#como-um-desenvolvedor-senior-enxerga-essa-funcao)
  - [RESUMO DA PARTE 7](#resumo-da-parte-7)
  - [CHECKLIST](#checklist)
  - [O QUE APRENDEREMOS NA PRÓXIMA PARTE](#o-que-aprenderemos-na-proxima-parte)
- [Parte 8 — JAVASCRIPT — EDIÇÃO, PESQUISA E FILTROS](#parte-8-javascript-edicao-pesquisa-e-filtros)
  - [FUNÇÃO TOGGLEFORMS](#funcao-toggleforms)
  - [O QUE ESSA FUNÇÃO FAZ?](#o-que-essa-funcao-faz)
  - [O QUE SIGNIFICA TOGGLE?](#o-que-significa-toggle)
  - [ANALISANDO A PRIMEIRA LINHA](#analisando-a-primeira-linha)
  - [SEGUNDA LINHA](#segunda-linha)
  - [TERCEIRA LINHA](#terceira-linha)
  - [VISÃO DE DESENVOLVEDOR](#visao-de-desenvolvedor)
  - [FUNÇÃO UPDATETODO](#funcao-updatetodo)
  - [PRIMEIRA LINHA](#primeira-linha)
  - [DIFERENÇA](#diferenca)
  - [FOREACH](#foreach)
  - [BUSCANDO O TÍTULO](#buscando-o-titulo)
  - [COMPARAÇÃO](#comparacao)
  - [ATUALIZAÇÃO](#atualizacao)
  - [LOCAL STORAGE](#local-storage)
  - [FUNÇÃO GETSEARCHTODOS](#funcao-getsearchtodos)
  - [PRIMEIRA LINHA](#primeira-linha)
  - [FOREACH](#foreach)
  - [TEXTO DA TAREFA](#texto-da-tarefa)
  - [POR QUE TOLOWERCASE?](#por-que-tolowercase)
  - [NORMALIZANDO PESQUISA](#normalizando-pesquisa)
  - [EXIBIÇÃO PADRÃO](#exibicao-padrao)
  - [FILTRO](#filtro)
  - [ESCONDENDO](#escondendo)
  - [FUNÇÃO FILTERTODOS](#funcao-filtertodos)
  - [SWITCH](#switch)
  - [CASO ALL](#caso-all)
  - [CASO DONE](#caso-done)
  - [CASO TODO](#caso-todo)
  - [COMO UM DESENVOLVEDOR SÊNIOR ENXERGA ESSAS FUNÇÕES](#como-um-desenvolvedor-senior-enxerga-essas-funcoes)
  - [RESUMO DA PARTE 8](#resumo-da-parte-8)
  - [CHECKLIST](#checklist)
  - [O QUE APRENDEREMOS NA PRÓXIMA PARTE](#o-que-aprenderemos-na-proxima-parte)
- [Parte 9 — JAVASCRIPT — EVENTOS E EVENT DELEGATION](#parte-9-javascript-eventos-e-event-delegation)
  - [COMO O JAVASCRIPT SABE QUE O USUÁRIO CLICOU?](#como-o-javascript-sabe-que-o-usuario-clicou)
  - [O QUE É UM EVENTO?](#o-que-e-um-evento)
  - [COMO O JAVASCRIPT ESCUTA EVENTOS?](#como-o-javascript-escuta-eventos)
  - [PRIMEIRO EVENTO DO PROJETO](#primeiro-evento-do-projeto)
  - [QUEM ESTÁ ESCUTANDO?](#quem-esta-escutando)
  - [QUAL EVENTO?](#qual-evento)
  - [O PARÂMETRO E](#o-parametro-e)
  - [PREVENTDEFAULT](#preventdefault)
  - [O QUE ACONTECERIA SEM ELA?](#o-que-aconteceria-sem-ela)
  - [O QUE PREVENTDEFAULT FAZ?](#o-que-preventdefault-faz)
  - [LENDO O INPUT](#lendo-o-input)
  - [VALIDAÇÃO](#validacao)
  - [CHAMANDO SAVETODO](#chamando-savetodo)
  - [O EVENTO MAIS INTERESSANTE](#o-evento-mais-interessante)
  - [POR QUE NÃO FAZER ISSO?](#por-que-nao-fazer-isso)
  - [A SOLUÇÃO](#a-solucao)
  - [O QUE É EVENT DELEGATION?](#o-que-e-event-delegation)
  - [CAPTURANDO O ELEMENTO CLICADO](#capturando-o-elemento-clicado)
  - [ENCONTRANDO A TAREFA](#encontrando-a-tarefa)
  - [CAPTURANDO O TEXTO](#capturando-o-texto)
  - [CONCLUIR TAREFA](#concluir-tarefa)
  - [TOGGLE DA CLASSE DONE](#toggle-da-classe-done)
  - [LOCAL STORAGE](#local-storage)
  - [REMOVER TAREFA](#remover-tarefa)
  - [ATUALIZANDO STORAGE](#atualizando-storage)
  - [EDITAR TAREFA](#editar-tarefa)
  - [ALTERNANDO FORMULÁRIOS](#alternando-formularios)
  - [PREENCHENDO O INPUT](#preenchendo-o-input)
  - [GUARDANDO O TEXTO ORIGINAL](#guardando-o-texto-original)
  - [BOTÃO CANCELAR](#botao-cancelar)
  - [FORMULÁRIO DE EDIÇÃO](#formulario-de-edicao)
  - [EVENTO KEYUP](#evento-keyup)
  - [PESQUISA EM TEMPO REAL](#pesquisa-em-tempo-real)
  - [BOTÃO LIMPAR](#botao-limpar)
  - [EVENTO CHANGE](#evento-change)
  - [EXECUTANDO FILTRO](#executando-filtro)
  - [EVENT DELEGATION — O CONCEITO MAIS IMPORTANTE](#event-delegation-o-conceito-mais-importante)
  - [COMO UM DESENVOLVEDOR SÊNIOR ENXERGA ESSA PARTE](#como-um-desenvolvedor-senior-enxerga-essa-parte)
  - [RESUMO DA PARTE 9](#resumo-da-parte-9)
  - [CHECKLIST](#checklist)
  - [O QUE APRENDEREMOS NA PRÓXIMA PARTE](#o-que-aprenderemos-na-proxima-parte)
- [Parte 10 — JAVASCRIPT — LOCAL STORAGE E PERSISTÊNCIA DE DADOS](#parte-10-javascript-local-storage-e-persistencia-de-dados)
  - [O QUE ACONTECERIA SEM LOCAL STORAGE?](#o-que-aconteceria-sem-local-storage)
  - [O QUE O LOCAL STORAGE RESOLVE?](#o-que-o-local-storage-resolve)
  - [O QUE É LOCAL STORAGE?](#o-que-e-local-storage)
  - [COMO ABRIR O LOCAL STORAGE](#como-abrir-o-local-storage)
  - [PRIMEIRA FUNÇÃO](#primeira-funcao)
  - [LOCALSTORAGE.GETITEM](#localstoragegetitem)
  - [PROBLEMA](#problema)
  - [JSON.PARSE](#jsonparse)
  - [OPERADOR ||](#operador)
  - [LOADTODOS](#loadtodos)
  - [PRIMEIRA LINHA](#primeira-linha)
  - [FOREACH](#foreach)
  - [CHAMANDO SAVETODO](#chamando-savetodo)
  - [O TERCEIRO PARÂMETRO](#o-terceiro-parametro)
  - [SALVANDO UMA TAREFA](#salvando-uma-tarefa)
  - [BUSCANDO TAREFAS EXISTENTES](#buscando-tarefas-existentes)
  - [PUSH](#push)
  - [JSON.STRINGIFY](#jsonstringify)
  - [SETITEM](#setitem)
  - [REMOVENDO TAREFAS](#removendo-tarefas)
  - [FILTER](#filter)
  - [SALVANDO NOVAMENTE](#salvando-novamente)
  - [ATUALIZANDO STATUS](#atualizando-status)
  - [MAP](#map)
  - [COMPARAÇÃO](#comparacao)
  - [TOGGLE](#toggle)
  - [ATUALIZANDO TEXTO](#atualizando-texto)
  - [COMPARAÇÃO](#comparacao)
  - [ATUALIZAÇÃO](#atualizacao)
  - [A ÚLTIMA LINHA DO PROJETO](#a-ultima-linha-do-projeto)
  - [O QUE ACONTECE QUANDO A PÁGINA ABRE?](#o-que-acontece-quando-a-pagina-abre)
  - [FLUXO COMPLETO DA APLICAÇÃO](#fluxo-completo-da-aplicacao)
  - [COMO UM DESENVOLVEDOR SÊNIOR ENXERGA O LOCAL STORAGE](#como-um-desenvolvedor-senior-enxerga-o-local-storage)
  - [RESUMO DA PARTE 10](#resumo-da-parte-10)
  - [CHECKLIST](#checklist)
  - [O QUE APRENDEREMOS NA PRÓXIMA PARTE](#o-que-aprenderemos-na-proxima-parte)
- [Parte 11 — VISÃO DE DESENVOLVEDOR SÊNIOR](#parte-11-visao-de-desenvolvedor-senior)
  - [A PRIMEIRA COISA QUE UM SÊNIOR FAZ](#a-primeira-coisa-que-um-senior-faz)
  - [O QUE É CRUD?](#o-que-e-crud)
  - [O QUE ESTÁ MUITO BOM](#o-que-esta-muito-bom)
  - [1. RESPONSABILIDADES SEPARADAS](#1-responsabilidades-separadas)
  - [POR QUE ISSO É IMPORTANTE?](#por-que-isso-e-importante)
  - [2. EVENT DELEGATION](#2-event-delegation)
  - [3. USO DO LOCAL STORAGE](#3-uso-do-local-storage)
  - [4. REAPROVEITAMENTO DE CÓDIGO](#4-reaproveitamento-de-codigo)
  - [5. BOA UTILIZAÇÃO DO CSS](#5-boa-utilizacao-do-css)
  - [O QUE EU MELHORARIA?](#o-que-eu-melhoraria)
  - [MELHORIA 1](#melhoria-1)
  - [SOLUÇÃO PROFISSIONAL](#solucao-profissional)
  - [MELHORIA 2](#melhoria-2)
  - [MELHORIA 3](#melhoria-3)
  - [MELHORIA 4](#melhoria-4)
  - [MELHORIA 5](#melhoria-5)
  - [COMO EU ORGANIZARIA ESSE PROJETO?](#como-eu-organizaria-esse-projeto)
  - [O QUE ESSE PROJETO ENSINA?](#o-que-esse-projeto-ensina)
  - [COMO COLOCAR NO PORTFÓLIO](#como-colocar-no-portfolio)
  - [COMO EXPLICAR EM UMA ENTREVISTA](#como-explicar-em-uma-entrevista)
  - [O QUE UM RECRUTADOR ENXERGA?](#o-que-um-recrutador-enxerga)
  - [RESUMO DA PARTE 11](#resumo-da-parte-11)
  - [CHECKLIST](#checklist)
  - [O QUE APRENDEREMOS NA PRÓXIMA PARTE](#o-que-aprenderemos-na-proxima-parte)
- [Parte 12 — COMO ESTE PROJETO SERIA CONSTRUÍDO EM REACT](#parte-12-como-este-projeto-seria-construido-em-react)
  - [VOCÊ JÁ APRENDEU MUITO MAIS REACT DO QUE IMAGINA](#voce-ja-aprendeu-muito-mais-react-do-que-imagina)
  - [O PROBLEMA QUE O REACT TENTA RESOLVER](#o-problema-que-o-react-tenta-resolver)
  - [COMO VOCÊ FAZ HOJE](#como-voce-faz-hoje)
  - [COMO O REACT FAZ](#como-o-react-faz)
  - [A PRIMEIRA GRANDE DIFERENÇA](#a-primeira-grande-diferenca)
  - [EXEMPLO PRÁTICO](#exemplo-pratico)
  - [O CONCEITO MAIS IMPORTANTE](#o-conceito-mais-importante)
  - [O QUE É STATE?](#o-que-e-state)
  - [COMPARAÇÃO](#comparacao)
  - [COMO O INPUT SERIA FEITO](#como-o-input-seria-feito)
  - [HTML](#html)
  - [O EVENTO SUBMIT](#o-evento-submit)
  - [A FUNÇÃO SAVETODO](#a-funcao-savetodo)
  - [COMO A LISTA SERIA EXIBIDA](#como-a-lista-seria-exibida)
  - [O QUE É UM COMPONENTE?](#o-que-e-um-componente)
  - [COMPONENTE TODOITEM](#componente-todoitem)
  - [O QUE ACONTECE COM O CSS?](#o-que-acontece-com-o-css)
  - [COMO A CLASSE DONE FUNCIONARIA](#como-a-classe-done-funcionaria)
  - [O LOCAL STORAGE](#o-local-storage)
  - [O QUE DESAPARECE NO REACT?](#o-que-desaparece-no-react)
  - [O QUE CONTINUA EXISTINDO?](#o-que-continua-existindo)
  - [ALGO MUITO IMPORTANTE](#algo-muito-importante)
  - [O QUE O PROFESSOR DE REACT ESPERA QUE VOCÊ JÁ SAIBA](#o-que-o-professor-de-react-espera-que-voce-ja-saiba)
  - [COMO UM DESENVOLVEDOR SÊNIOR ENXERGA ESSA TRANSIÇÃO](#como-um-desenvolvedor-senior-enxerga-essa-transicao)
  - [O QUE VOCÊ GANHA POR TER FEITO ESSE PROJETO](#o-que-voce-ganha-por-ter-feito-esse-projeto)
  - [RESUMO DA PARTE 12](#resumo-da-parte-12)
  - [CHECKLIST](#checklist)
  - [CONCLUSÃO DA MENTORIA](#conclusao-da-mentoria)

---

<a id="apresentacao"></a>
# APRESENTAÇÃO

<a id="mentoria-todo-avancado"></a>
## MENTORIA TODO AVANÇADO

#### Entendendo Linha por Linha o Projeto Construído em Aula

Autor dos Estudos: Eldo Souza

Esta mentoria foi criada para analisar profundamente o projeto Todo Avançado desenvolvido durante as aulas. O objetivo não é apenas explicar HTML, CSS ou JavaScript de forma isolada. O objetivo é entender:

- O que foi escrito.
- Por que foi escrito.
- O que acontece no navegador.
- Como HTML, CSS e JavaScript trabalham juntos.
- Como um desenvolvedor experiente enxerga esse código.

Ao final desta mentoria você deverá ser capaz de:

- Entender o fluxo completo da aplicação.
- Explicar cada parte do HTML.
- Explicar cada parte do CSS.
- Explicar cada parte do JavaScript.
- Entender DOM.
- Entender Eventos.
- Entender Local Storage.
- Entender como esse projeto evolui para React.


---

<a id="parte-1-visao-geral-da-aplicacao"></a>
# Parte 1 — VISÃO GERAL DA APLICAÇÃO

<a id="o-objetivo-da-aplicacao"></a>
## O OBJETIVO DA APLICAÇÃO

O Todo Avançado é um sistema de gerenciamento de tarefas. O usuário pode:

- Adicionar tarefas
- Editar tarefas
- Excluir tarefas
- Concluir tarefas
- Pesquisar tarefas
- Filtrar tarefas
- Salvar tarefas mesmo após fechar o navegador

<a id="o-fluxo-completo-da-aplicacao"></a>
## O FLUXO COMPLETO DA APLICAÇÃO

Observe:

```mermaid
graph TD
    USUaRIO["USUÁRIO"] --> DIGITA_TAREFA["DIGITA TAREFA"]
    DIGITA_TAREFA["DIGITA TAREFA"] --> HTML_RECEBE_DADOS["HTML RECEBE DADOS"]
    HTML_RECEBE_DADOS["HTML RECEBE DADOS"] --> JAVASCRIPT_CAPTURA["JAVASCRIPT CAPTURA"]
    JAVASCRIPT_CAPTURA["JAVASCRIPT CAPTURA"] --> DOM_e_ATUALIZADO["DOM É ATUALIZADO"]
    DOM_e_ATUALIZADO["DOM É ATUALIZADO"] --> CSS_EXIBE_RESULTADO["CSS EXIBE RESULTADO"]
    CSS_EXIBE_RESULTADO["CSS EXIBE RESULTADO"] --> LOCAL_STORAGE_SALVA["LOCAL STORAGE SALVA"]
```

<a id="o-que-o-usuario-enxerga"></a>
## O QUE O USUÁRIO ENXERGA

```text
Visualmente o usuário vê apenas:
+----------------------------------+
| TODO AVANÇADO                    |
+----------------------------------+
[ Digite uma tarefa ]
[ Adicionar ]
------------------------------------
Pesquisar
Filtrar
------------------------------------
Lista de tarefas
------------------------------------
Mas internamente existe muito mais acontecendo.
```

<a id="o-que-o-navegador-enxerga"></a>
## O QUE O NAVEGADOR ENXERGA

O navegador não enxerga: "Uma lista de tarefas" Ele enxerga:

```mermaid
graph TD
    HTML["HTML"] --> DOM["DOM"]
    DOM["DOM"] --> Objetos_JavaScript["Objetos JavaScript"]
```

Por exemplo: Quando você escreve:

```html
<input id="todo-input">
```

O navegador transforma isso em algo parecido com:

```javascript
{
id: "todo-input",
value: "",
type: "text"
}
```

Esse objeto passa a existir na memória. Isso é o DOM.

<a id="os-4-pilares-da-aplicacao"></a>
## OS 4 PILARES DA APLICAÇÃO

Todo o projeto é construído sobre 4 pilares fundamentais, cada um com uma responsabilidade clara e bem definida:

> [!NOTE]
> ### 🌐 PILAR 1: HTML (Estrutura)
> Responsável pela estrutura e esqueleto do sistema.
> * **Elementos principais:** Formulários (`<form>`), botões (`<button>`), campos de entrada (`<input>`), e a lista de itens (`<div class="todo-list">`).

> [!TIP]
> ### 🎨 PILAR 2: CSS (Aparência)
> Responsável pela aparência física, posicionamento e efeitos visuais da interface.
> * **Elementos principais:** Paleta de cores, espaçamentos (margens/paddings), alinhamentos (Flexbox) e transições visuais (hover, hide).

> [!IMPORTANT]
> ### ⚡ PILAR 3: JavaScript (Comportamento)
> Responsável por dar vida e comportamento dinâmico à aplicação.
> * **Elementos principais:** Criação dinâmica de tarefas, eventos de clique, edição, exclusão, pesquisa e filtros de visualização.

> [!WARNING]
> ### 💾 PILAR 4: LocalStorage (Persistência)
> Responsável por salvar os dados das tarefas no navegador do usuário, garantindo que nada se perca ao recarregar a página.
> * **Elementos principais:** Funções de persistência, leitura e sincronização de dados JSON.

<a id="como-os-4-pilares-se-conectam"></a>
## COMO OS 4 PILARES SE CONECTAM

```mermaid
graph TD
    HTML["HTML"] --> Cria_estrutura["Cria estrutura"]
    CSS["CSS"] --> Estiliza_estrutura["Estiliza estrutura"]
    JavaScript["JavaScript"] --> Manipula_estrutura["Manipula estrutura"]
    Local_Storage["Local Storage"] --> Salva_dados_da_estrutura["Salva dados da estrutura"]
```

<a id="o-ciclo-mais-importante-do-projeto"></a>
## O CICLO MAIS IMPORTANTE DO PROJETO

Observe: Usuário digita:

```mermaid
graph TD
    _Estudar_React_[""Estudar React""] --> Evento_Submit["Evento Submit"]
    Evento_Submit["Evento Submit"] --> JavaScript_executa["JavaScript executa"]
    JavaScript_executa["JavaScript executa"] --> Nova_tarefa_criada["Nova tarefa criada"]
    Nova_tarefa_criada["Nova tarefa criada"] --> DOM_atualizado["DOM atualizado"]
    DOM_atualizado["DOM atualizado"] --> CSS_exibe_tarefa["CSS exibe tarefa"]
    CSS_exibe_tarefa["CSS exibe tarefa"] --> Local_Storage_salva_tarefa["Local Storage salva tarefa"]
```

<a id="como-um-desenvolvedor-senior-enxerga-o-projeto"></a>
## COMO UM DESENVOLVEDOR SÊNIOR ENXERGA O PROJETO

Ele não pensa: "Tem um botão." Ele pensa: "Existe um fluxo." Exemplo:

```mermaid
graph TD
    Botao_Adicionar["Botão Adicionar"] --> Dispara_Evento["Dispara Evento"]
    Dispara_Evento["Dispara Evento"] --> Executa_Funcao["Executa Função"]
    Executa_Funcao["Executa Função"] --> Atualiza_DOM["Atualiza DOM"]
    Atualiza_DOM["Atualiza DOM"] --> Atualiza_Local_Storage["Atualiza Local Storage"]
    Atualiza_Local_Storage["Atualiza Local Storage"] --> Atualiza_Interface["Atualiza Interface"]
```

Essa forma de pensar será muito importante quando você estudar React.

<a id="o-que-aprenderemos-na-proxima-parte"></a>
## O QUE APRENDEREMOS NA PRÓXIMA PARTE

Agora que entendemos o sistema completo vamos começar a analisar o HTML. Vamos estudar:

- Cada tag.
- Cada atributo.
- Cada id.
- Cada classe.
- O motivo de cada elemento existir.

Não apenas o que foi escrito. Mas por que foi escrito.


---

<a id="parte-2-analise-completa-do-html"></a>
# Parte 2 — ANÁLISE COMPLETA DO HTML

<a id="o-que-e-o-html-deste-projeto"></a>
## O QUE É O HTML DESTE PROJETO?

O HTML é o esqueleto do sistema. Sem ele:

- Não existe formulário.
- Não existe botão.
- Não existe lista.
- Não existe pesquisa.
- Não existe filtro.

O JavaScript não cria a aplicação. Ele apenas manipula algo que já existe. Esse algo é o HTML.

<a id="a-primeira-linha"></a>
## A PRIMEIRA LINHA

```javascript
<!doctype html>
```

<a id="o-que-ela-faz"></a>
## O QUE ELA FAZ?

Ela informa ao navegador: "Este documento utiliza HTML5."

Visualmente: Você não vê diferença. Mas internamente: O navegador ativa o modo moderno de renderização.

<a id="sem-essa-linha"></a>
## SEM ESSA LINHA

O navegador pode interpretar a página utilizando regras antigas. Isso pode causar:

- Layout quebrado
- CSS inconsistente
- Comportamentos inesperados

<a id="a-tag-html"></a>
## A TAG HTML

```html
<html lang="en">
```

<a id="o-que-ela-representa"></a>
## O QUE ELA REPRESENTA?

```mermaid
graph TD
    HTML["HTML"]
    HTML --> HEAD["HEAD (Configurações)"]
    HTML --> BODY["BODY (Conteúdo Visível)"]
```

<a id="o-atributo-lang"></a>
## O ATRIBUTO LANG

```javascript
lang="en"
```

Significa: Idioma principal da página. No projeto: en = inglês

<a id="por-que-isso-existe"></a>
## POR QUE ISSO EXISTE?

Ajuda:

- Navegadores
- Ferramentas de acessibilidade
- Motores de busca
- Tradutores automáticos

<a id="a-area-head"></a>
## A ÁREA HEAD

Observe:

```javascript
<head>
```

...

```javascript
</head>
```

O HEAD não aparece na tela. Ele contém configurações da página. Pense nele como: "Painel de controle do documento"

<a id="meta-charset"></a>
## META CHARSET

```javascript
<meta charset="UTF-8">
```

O QUE ISSO FAZ? Permite exibir caracteres especiais. Exemplos: á é ç ã

Sem UTF-8 você pode ver: Ã§ Ã¡ ou caracteres estranhos.

<a id="meta-viewport"></a>
## META VIEWPORT

<meta name="viewport" content="width=device-width, initial-scale=1.0">

Essa linha é extremamente importante. Ela faz o site funcionar corretamente em:

- Celulares
- Tablets
- Computadores

Sem ela: O navegador pode exibir a página como se estivesse em uma tela gigante.

<a id="title"></a>
## TITLE

```javascript
<title>Todo Avançado</title>
```

O QUE ELE FAZ? Define o texto da aba do navegador. Exemplo: [ Todo Avançado ]

Sem ele: A aba pode ficar vazia ou exibir algo genérico.

<a id="importando-o-css"></a>
## IMPORTANDO O CSS

<link rel="stylesheet"

```javascript
href="css/styles.css" />
```

O QUE ACONTECE AQUI? O navegador: 1. Lê o HTML. 2. Encontra o link. 3. Procura o arquivo CSS. 4. Carrega o CSS. 5. Aplica estilos.

Fluxo:

```mermaid
graph TD
    HTML["HTML"] --> LINK["LINK"]
    LINK["LINK"] --> styles_css["styles.css"]
    styles_css["styles.css"] --> Tela_estilizada["Tela estilizada"]
```

<a id="font-awesome"></a>
## FONT AWESOME

Observe: <link rel="stylesheet" href="https://cdnjs.cloudflare.com/...">

O QUE É ISSO? Uma biblioteca de ícones. Ela fornece:

- Check
- Lápis
- X
- Mais

Sem essa biblioteca: Os ícones não apareceriam.

<a id="importando-o-javascript"></a>
## IMPORTANDO O JAVASCRIPT

<script src="js/scripts.js" defer></script>

Essa linha é muito importante. Ela conecta:

```mermaid
graph TD
    HTML["HTML"] --> JavaScript["JavaScript"]
```

<a id="o-atributo-defer"></a>
## O ATRIBUTO DEFER

defer

O que ele faz? Sem defer:

```mermaid
graph TD
    HTML_para_de_carregar_["HTML para de carregar."] --> JavaScript_executa_["JavaScript executa."]
    JavaScript_executa_["JavaScript executa."] --> HTML_continua_["HTML continua."]
```

Com defer:

```mermaid
graph TD
    HTML_carrega_inteiro_["HTML carrega inteiro."] --> JavaScript_executa_depois_["JavaScript executa depois."]
```

Essa é uma excelente prática.

<a id="comecando-o-body"></a>
## COMEÇANDO O BODY

```html
<body>
```

Tudo que aparece visualmente está aqui.

Pense: HEAD = Configuração BODY = Conteúdo

<a id="o-container-principal"></a>
## O CONTAINER PRINCIPAL

```html
<div class="todo-container">
```

Essa é a caixa principal da aplicação. Tudo está dentro dela. Visualmente: TODO AVANÇADO │ ├── Formulário ├── Edição ├── Pesquisa ├── Filtro └── Lista

<a id="o-header"></a>
## O HEADER

```javascript
<header>
<h1>Todo Avançado</h1>
</header>
```

O QUE ELE FAZ? Exibe: TODO AVANÇADO

Mas existe algo mais importante. Ele comunica: "Qual é o assunto da página."

<a id="o-primeiro-formulario"></a>
## O PRIMEIRO FORMULÁRIO

```html
<form id="todo-form">
```

Pense: Esse formulário existe para: CRIAR TAREFAS

```javascript
O id:
```

todo-form é extremamente importante. Porque mais tarde o JavaScript faz:

```javascript
const todoForm =
document.querySelector("#todo-form");
```

Ou seja: O HTML cria. O JavaScript encontra.

<a id="o-input-principal"></a>
## O INPUT PRINCIPAL

<input type="text"

```javascript
id="todo-input"
```

placeholder="O que você vai fazer"

```javascript
/>
```

Esse campo é onde o usuário digita.

O type type="text" significa: Aceita texto.

O id todo-input é usado pelo JavaScript.

O placeholder "O que você vai fazer" é apenas uma dica visual.

<a id="o-botao-de-adicionar"></a>
## O BOTÃO DE ADICIONAR

```javascript
<button type="submit">
```

Muitos alunos ignoram: type="submit" Mas ele é essencial.

Quando clicamos: O formulário dispara: submit

Esse evento será capturado pelo JavaScript.

Fluxo:

```mermaid
graph TD
    Clique["Clique"] --> Submit["Submit"]
    Submit["Submit"] --> JavaScript["JavaScript"]
    JavaScript["JavaScript"] --> Nova_tarefa["Nova tarefa"]
```

<a id="o-icone-de-mais"></a>
## O ÍCONE DE MAIS

```javascript
<i class="fa-solid fa-plus"></i>
```

Não é funcionalidade. É apenas aparência. Quem fornece o ícone é: Font Awesome

<a id="formulario-de-edicao"></a>
## FORMULÁRIO DE EDIÇÃO

<form id="edit-form"

```javascript
class="hide">
```

Esse formulário começa escondido. Observe:

```javascript
class="hide"
```

Mais tarde o CSS faz:

```css
.hide {
```

display:none;

```javascript
}
```

Resultado: Não aparece na tela.

<a id="por-que-ele-comeca-escondido"></a>
## POR QUE ELE COMEÇA ESCONDIDO?

Porque o usuário normalmente está: Criando tarefas Não editando.

Quando clicar em editar: O JavaScript remove: hide e exibe esse formulário.

Esse é um dos melhores exemplos de: trabalhando juntos.

```mermaid
graph TD
    HTML["HTML"] --> CSS["CSS"]
    CSS["CSS"] --> JavaScript["JavaScript"]
```

<a id="o-input-de-edicao"></a>
## O INPUT DE EDIÇÃO

<input type="text"

```javascript
id="edit-input">
```

Muito parecido com o primeiro. Mas sua função é diferente.

Primeiro input: Criar tarefa.

Segundo input: Editar tarefa existente.

<a id="botao-cancelar"></a>
## BOTÃO CANCELAR

```javascript
<button id="cancel-edit-btn">
Cancelar
</button>
```

Esse botão possui um id. Por quê? Porque o JavaScript precisa localizá-lo.

Mais tarde:

```javascript
const cancelEditBtn =
document.querySelector(
```

"#cancel-edit-btn" );

Percebe o padrão? HTML cria. JavaScript encontra.

<a id="o-que-aprenderemos-na-proxima-parte"></a>
## O QUE APRENDEREMOS NA PRÓXIMA PARTE

Ainda falta analisar:

- Toolbar
- Pesquisa
- Filtro
- Lista de tarefas
- Como o JavaScript usa todos esses elementos


---

<a id="parte-3-html-toolbar-pesquisa-filtro-e-lista-de-tarefas"></a>
# Parte 3 — HTML — TOOLBAR, PESQUISA, FILTRO E LISTA DE TAREFAS

<a id="a-toolbar"></a>
## A TOOLBAR

Observe:

```html
<div id="toolbar">
```

...

```javascript
</div>
```

<a id="o-que-e-uma-toolbar"></a>
## O QUE É UMA TOOLBAR?

Toolbar significa: Barra de ferramentas.

Neste projeto ela agrupa:

- Pesquisa
- Filtro

```text
Visualmente:
+-------------------------+
| Pesquisar | Filtrar     |
+-------------------------+
```

<a id="por-que-isso-e-importante"></a>
## POR QUE ISSO É IMPORTANTE?

Porque organiza funcionalidades relacionadas.

Um desenvolvedor experiente pensa: "Essas duas funcionalidades ajudam a encontrar tarefas." Logo: Faz sentido colocá-las juntas.

<a id="area-de-pesquisa"></a>
## ÁREA DE PESQUISA

Observe:

```html
<div id="search">
```

...

```javascript
</div>
```

O objetivo dessa seção é permitir que o usuário encontre tarefas rapidamente.

<a id="o-titulo"></a>
## O TÍTULO

```javascript
<h4>Pesquisar</h4>
```

Ele existe apenas para orientar o usuário. Não possui nenhuma interação com JavaScript.

<a id="formulario-de-pesquisa"></a>
## FORMULÁRIO DE PESQUISA

```html
<form>
...
</form>
```

Observe algo interessante. Esse formulário não possui: id

Por quê? Porque o JavaScript não precisa capturá-lo.

Ele apenas captura: o input e o botão de limpar.

<a id="o-input-de-pesquisa"></a>
## O INPUT DE PESQUISA

<input type="text"

```javascript
id="search-input"
```

placeholder="Buscar"

```javascript
/>
```

Esse elemento é extremamente importante. Mais tarde o JavaScript faz:

```javascript
const searchInput =
document.querySelector(
```

"#search-input" );

Agora o JavaScript consegue:

- Ler o que o usuário digita
- Filtrar tarefas
- Atualizar a tela

<a id="o-placeholder"></a>
## O PLACEHOLDER

placeholder="Buscar"

Função: Mostrar uma dica visual.

Antes do usuário digitar: [ Buscar ]

Depois: [ Estudar React ]

O placeholder desaparece.

<a id="o-botao-de-limpar"></a>
## O BOTÃO DE LIMPAR

```javascript
<button id="erase-button">
```

Esse botão limpa a pesquisa.

Observe: Ele possui id.

Por quê? Porque o JavaScript precisa encontrá-lo.

Mais tarde:

```javascript
const eraseBtn =
document.querySelector(
```

"#erase-button" );

Quando o usuário clicar: O campo de pesquisa será limpo.

<a id="o-icone-de-apagar"></a>
## O ÍCONE DE APAGAR

```javascript
<i class="fa-solid fa-delete-left"></i>
```

Mais uma vez: Apenas aparência. Nenhuma lógica.

A lógica está: No botão. Não no ícone.

<a id="area-de-filtro"></a>
## ÁREA DE FILTRO

Observe:

```html
<div id="filter">
```

Essa seção permite mostrar apenas determinadas tarefas.

Exemplo: Mostrar:

- Todas

ou

- Apenas concluídas

ou

- Apenas pendentes

<a id="o-titulo"></a>
## O TÍTULO

```javascript
<h4>Filtrar:</h4>
```

Função: Comunicar ao usuário.

Nenhuma lógica.

<a id="o-select"></a>
## O SELECT

```javascript
<select id="filter-select">
```

Esse elemento é extremamente importante.

Ele cria uma lista suspensa.

Visualmente: Todos ▼

Ao clicar: Todos Feitos A Fazer

<a id="o-id"></a>
## O ID

filter-select

Mais tarde:

```javascript
const filterBtn =
document.querySelector(
```

"#filter-select" );

Agora o JavaScript consegue:

- Saber qual opção foi escolhida
- Aplicar filtro
- Atualizar a lista

<a id="primeira-opcao"></a>
## PRIMEIRA OPÇÃO

```javascript
<option value="all">
Todos
</option>
```

Valor: all

Significa: Mostrar tudo.

<a id="segunda-opcao"></a>
## SEGUNDA OPÇÃO

```javascript
<option value="done">
Feitos
</option>
```

Valor: done

Significa: Mostrar apenas tarefas concluídas.

<a id="terceira-opcao"></a>
## TERCEIRA OPÇÃO

```javascript
<option value="todo">
A fazer
</option>
```

Valor: todo

Significa: Mostrar apenas tarefas pendentes.

<a id="observacao-importante"></a>
## OBSERVAÇÃO IMPORTANTE

O usuário vê: Todos Feitos A Fazer

Mas o JavaScript recebe: all done todo

Isso é muito comum em aplicações.

<a id="a-area-mais-importante"></a>
## A ÁREA MAIS IMPORTANTE

#### TODO LIST

Observe:

```html
<div id="todo-list">
```

Esse elemento é o coração visual da aplicação.

Por quê? Porque todas as tarefas aparecerão aqui.

Pense nele como: Uma caixa vazia.

```html
No carregamento inicial:
<div id="todo-list">
</div>
```

Nenhuma tarefa.

Quando o usuário cria uma tarefa: O JavaScript insere elementos aqui.

Fluxo:

```mermaid
graph TD
    Usuario["Usuário"] --> Digita_tarefa["Digita tarefa"]
    Digita_tarefa["Digita tarefa"] --> JavaScript["JavaScript"]
    JavaScript["JavaScript"] --> todo_list["todo-list"]
    todo_list["todo-list"] --> Nova_tarefa_aparece["Nova tarefa aparece"]
```

<a id="o-bloco-comentado"></a>
## O BLOCO COMENTADO

Observe: <!--

```html
<div class="todo">
```

...

```javascript
</div>
```

- >

Muitos alunos ignoram isso. Mas é muito interessante.

Esse bloco funciona como: Modelo visual.

O professor utilizou para mostrar: Como cada tarefa será construída.

Mas o JavaScript será responsável por criar essas tarefas dinamicamente.

<a id="estrutura-de-uma-tarefa"></a>
## ESTRUTURA DE UMA TAREFA

Observe:

```html
<div class="todo">
```

Cada tarefa criada terá essa estrutura.

Visualmente: [Tarefa] [✓] [✎] [X]

<a id="o-texto-da-tarefa"></a>
## O TEXTO DA TAREFA

```javascript
<h3>
Estou fazendo alguma coisa...
</h3>
```

Esse elemento guarda: O nome da tarefa.

Exemplo: Estudar React

Exemplo: Terminar Projeto

Exemplo: Enviar Currículo

<a id="botao-concluir"></a>
## BOTÃO CONCLUIR

```javascript
<button class="finish-todo">
```

Classe: finish-todo

Essa classe é muito importante. Porque o JavaScript usa ela para identificar: "Esse clique significa concluir."

<a id="botao-editar"></a>
## BOTÃO EDITAR

```javascript
<button class="edit-todo">
```

Classe: edit-todo

O JavaScript interpreta: "Esse clique significa editar."

<a id="botao-remover"></a>
## BOTÃO REMOVER

```javascript
<button class="remove-todo">
```

Classe: remove-todo

O JavaScript interpreta: "Esse clique significa excluir."

<a id="observe-um-padrao-importante"></a>
## OBSERVE UM PADRÃO IMPORTANTE

HTML:

```mermaid
graph TD
    Cria_estrutura["Cria estrutura"] --> Classes_identificam_funcao["Classes identificam função"]
    Classes_identificam_funcao["Classes identificam função"] --> JavaScript_encontra_essas_classes["JavaScript encontra essas classes"]
    JavaScript_encontra_essas_classes["JavaScript encontra essas classes"] --> Eventos_acontecem["Eventos acontecem"]
```

<a id="como-o-html-e-o-javascript-se-conectam"></a>
## COMO O HTML E O JAVASCRIPT SE CONECTAM

Observe: HTML querySelector("#todo-form")

```mermaid
graph TD
    id__todo_form_["id="todo-form""] --> JavaScript["JavaScript"]
```

HTML querySelector("#todo-input")

```mermaid
graph TD
    id__todo_input_["id="todo-input""] --> JavaScript["JavaScript"]
```

HTML querySelector("#search-input")

```mermaid
graph TD
    id__search_input_["id="search-input""] --> JavaScript["JavaScript"]
```

HTML querySelector("#filter-select")

```mermaid
graph TD
    id__filter_select_["id="filter-select""] --> JavaScript["JavaScript"]
```

Esse é um dos conceitos mais importantes do projeto.

<a id="resumo-da-parte-3"></a>
## RESUMO DA PARTE 3

- Toolbar agrupa pesquisa e filtro
- search-input permite buscar tarefas
- erase-button limpa a pesquisa
- filter-select controla filtros
- todo-list recebe tarefas dinamicamente
- Classes identificam ações
- IDs conectam HTML e JavaScript

<a id="checklist"></a>
## CHECKLIST

□ Entendi o que é toolbar □ Entendi o search-input □ Entendi o erase-button □ Entendi o filter-select □ Entendi a função da todo-list □ Entendi como o JavaScript encontra elementos HTML

<a id="o-que-aprenderemos-na-proxima-parte"></a>
## O QUE APRENDEREMOS NA PRÓXIMA PARTE

Agora vamos começar a analisar o CSS. Vamos entender:

- Reset CSS
- Container principal
- Layout
- Flexbox
- Classes de estado
- Como o CSS conversa com o JavaScript
- Como a classe .done muda visualmente uma tarefa


---

<a id="parte-4-analise-completa-do-css"></a>
# Parte 4 — ANÁLISE COMPLETA DO CSS

<a id="como-um-desenvolvedor-enxerga-o-css"></a>
## COMO UM DESENVOLVEDOR ENXERGA O CSS

O CSS não serve apenas para aparência. Ele também serve para:

- Organização
- Hierarquia visual
- Experiência do usuário
- Comunicação de estados
- Layout

Neste projeto o CSS tem uma função extremamente importante: Mostrar visualmente o estado da aplicação.

Exemplo:

```mermaid
graph TD
    Tarefa_pendente["Tarefa pendente"] --> Aparencia_normal["Aparência normal"]
```

```mermaid
graph TD
    Tarefa_concluida["Tarefa concluída"] --> Aparencia_diferente["Aparência diferente"]
```

O CSS comunica ao usuário: "Essa tarefa foi concluída."

<a id="o-reset-css"></a>
## O RESET CSS

Observe:

```css
* {
  padding: 0;
  margin: 0;
  font-family: helvetica;
  color: #333;
  box-sizing: border-box;
}
```

<a id="o-que-significa-o"></a>
## O QUE SIGNIFICA O *

O símbolo:



significa: Todos os elementos da página.

Visualmente: HTML │ ├── h1 ├── p ├── button ├── input └── div

Todos receberão essas propriedades.

<a id="padding-0"></a>
## PADDING: 0

```css
padding: 0;
```

Remove espaçamentos internos padrão.

Sem isso: Cada navegador pode aplicar seus próprios valores.

Resultado: Layout inconsistente.

<a id="margin-0"></a>
## MARGIN: 0

```css
margin: 0;
```

Remove espaçamentos externos padrão.

Isso evita surpresas.

Boa prática muito comum.

<a id="font-family"></a>
## FONT-FAMILY

```css
font-family: helvetica;
```

Define a fonte padrão da aplicação.

Resultado: Toda a interface utiliza Helvetica.

<a id="color"></a>
## COLOR

```css
color: #333;
```

Define a cor padrão dos textos.

<a id="333-significa"></a>
## 333 significa:

Cinza escuro.

<a id="333-e-mais-confortavel-visualmente"></a>
## 333 é mais confortável visualmente.

Por que não usar preto puro? Porque:

<a id="box-sizing"></a>
## BOX-SIZING

```css
box-sizing: border-box;
```

Essa linha é extremamente importante.

<a id="sem-border-box"></a>
## SEM BORDER-BOX

Imagine:

```css
width: 100px;
padding: 20px;
```

Largura real: 140px

100 + 20 + 20

<a id="com-border-box"></a>
## COM BORDER-BOX

```css
width: 100px;
padding: 20px;
```

Largura real: 100px

Muito mais previsível.

Hoje praticamente todos os projetos utilizam:

```css
box-sizing: border-box;
```

<a id="o-body"></a>
## O BODY

Observe:

```css
body {
  background-image: url("../img/bg.jpg");
  background-position: center;
  background-size: cover;
}
```

<a id="background-image"></a>
## BACKGROUND-IMAGE

Define a imagem de fundo.

Visualmente:

```mermaid
graph TD
    Imagem["Imagem"] --> Atras_de_toda_aplicacao["Atrás de toda aplicação"]
```

<a id="background-position"></a>
## BACKGROUND-POSITION

```css
background-position: center;
```

Centraliza a imagem.

<a id="background-size"></a>
## BACKGROUND-SIZE

```css
background-size: cover;
```

Faz a imagem preencher toda a tela.

Muito utilizado em landing pages.

<a id="estilo-dos-botoes"></a>
## ESTILO DOS BOTÕES

Observe:

```css
button {
```

Todos os botões receberão:

- Cor
- Borda
- Cursor
- Layout
- Transição

<a id="background-color"></a>
## BACKGROUND-COLOR

```css
background-color: #fdfdfd;
```

Cor branca.

<a id="border"></a>
## BORDER

```css
border: 2px solid #102f5e;
```

Cria uma borda azul escura.

<a id="cursor"></a>
## CURSOR

```css
cursor: pointer;
```

```mermaid
graph TD
    Quando_passa_o_mouse_["Quando passa o mouse:"] --> Maozinha["Mãozinha"]
```

Comunica: "Isso é clicável."

<a id="display-flex"></a>
## DISPLAY FLEX

Observe:

```css
display: flex;
```

Essa propriedade aparece várias vezes no projeto.

Ela é uma das mais importantes do CSS moderno.

<a id="sem-flex"></a>
## SEM FLEX

Imagine:

```html
<button>✓</button>
<button>✎</button>
<button>X</button>
```

Resultado: Pode ficar desalinhado.

<a id="com-flex"></a>
## COM FLEX

O navegador organiza os elementos automaticamente.

<a id="justify-content"></a>
## JUSTIFY-CONTENT

```css
justify-content: center;
```

Centraliza horizontalmente.

<a id="align-items"></a>
## ALIGN-ITEMS

```css
align-items: center;
```

Centraliza verticalmente.

Resultado: Ícones perfeitamente alinhados.

<a id="transition"></a>
## TRANSITION

```css
transition: 0.4s;
```

Cria animação suave.

Sem transition: Mudança instantânea.

Com transition: Mudança gradual.

Muito mais agradável.

<a id="efeito-hover"></a>
## EFEITO HOVER

Observe:

```css
button:hover {
```

Hover significa: Mouse sobre elemento.

```mermaid
graph TD
    Quando_o_usuario_aproxima_o_mouse_["Quando o usuário aproxima o mouse:"] --> CSS_altera_aparencia_["CSS altera aparência."]
```

<a id="o-que-muda"></a>
## O QUE MUDA?

```css
background-color: #102f5e;
```

Botão fica azul.

```css
color: #fff;
```

Texto fica branco.

Visualmente: Botão responde ao usuário.

Isso melhora a experiência.

<a id="a-classe-mais-importante-do-projeto"></a>
## A CLASSE MAIS IMPORTANTE DO PROJETO

Observe:

```css
.hide {
  display: none;
}
```

Essa classe é fundamental.

<a id="o-que-display-none-faz"></a>
## O QUE DISPLAY NONE FAZ?

Remove completamente o elemento da tela.

Não ocupa espaço.

Não aparece.

É como se não existisse.

<a id="onde-ela-e-usada"></a>
## ONDE ELA É USADA?

No HTML:

```html
<form id="edit-form"
class="hide">
```

Resultado: O formulário de edição começa escondido.

Mais tarde: JavaScript remove:

```mermaid
graph TD
    hide["hide"] --> Formulario_aparece_["Formulário aparece."]
```

Esse é um dos melhores exemplos da integração:

```mermaid
graph TD
    HTML["HTML"] --> CSS["CSS"]
    CSS["CSS"] --> JavaScript["JavaScript"]
```

<a id="o-container-principal"></a>
## O CONTAINER PRINCIPAL

Observe:

```css
.todo-container {
```

Essa é a caixa principal da aplicação.

<a id="max-width"></a>
## MAX-WIDTH

```css
max-width: 450px;
```

Significa: Nunca ultrapassar 450 pixels.

Por quê? Porque listas de tarefas ficam melhores em áreas mais compactas.

<a id="margin"></a>
## MARGIN

```css
margin: 3rem auto;
```

```mermaid
graph TD
    auto["auto"] --> Centraliza_horizontalmente_["Centraliza horizontalmente."]
```

Resultado: Aplicação fica no centro da página.

<a id="background-color"></a>
## BACKGROUND-COLOR

```css
background-color: #fdfdfd;
```

Cria uma área branca sobre a imagem de fundo.

<a id="border-radius"></a>
## BORDER-RADIUS

```css
border-radius: 15px;
```

Arredonda os cantos.

Resultado: Visual moderno.

<a id="como-um-desenvolvedor-senior-enxerga-essa-parte"></a>
## COMO UM DESENVOLVEDOR SÊNIOR ENXERGA ESSA PARTE

Ele não pensa: "Caixa branca." Ele pensa: "Container central responsável por agrupar toda interface."

<a id="resumo-da-parte-4"></a>
## RESUMO DA PARTE 4

- Reset CSS
- Box Model
- border-box
- Imagem de fundo
- Botões
- Hover
- Flexbox
- Classe hide
- Container principal

<a id="checklist"></a>
## CHECKLIST

□ Entendi o reset CSS □ Entendi box-sizing □ Entendi hover □ Entendi display:flex □ Entendi a classe hide □ Entendi o container principal

<a id="o-que-aprenderemos-na-proxima-parte"></a>
## O QUE APRENDEREMOS NA PRÓXIMA PARTE

Vamos continuar o CSS analisando:

- Formulários
- Toolbar
- Pesquisa
- Filtro
- Lista de tarefas
- Classe .done
- Como o JavaScript altera visualmente as tarefas

Essa é a parte onde CSS e JavaScript começam a conversar diretamente.


---

<a id="parte-5-css-formularios-toolbar-todo-list-e-classe-done"></a>
# Parte 5 — CSS — FORMULÁRIOS, TOOLBAR, TODO LIST E CLASSE .DONE

<a id="formularios"></a>
## FORMULÁRIOS

Observe:

```css
#### todo-form,
#### edit-form {
  padding: 1rem;
  border-bottom: 1px solid #ccc;
}
```

<a id="o-que-isso-significa"></a>
## O QUE ISSO SIGNIFICA?

O CSS está aplicando os mesmos estilos em:

```html
<form id="todo-form">
```

e

```html
<form id="edit-form">
```

<a id="por-que-agrupar"></a>
## POR QUE AGRUPAR?

Porque ambos possuem aparência parecida.

<a id="todo-form"></a>
## todo-form {

Em vez de repetir:

```css
 ...
}
#### edit-form {
 ...
}
```

O professor agrupou.

Boa prática.

<a id="padding"></a>
## PADDING

```css
padding: 1rem;
```

Cria espaço interno.

```text
Visualmente:
ANTES
+-------------+
|Texto grudado|
+-------------+
```

```text
DEPOIS
+-------------+
|             |
| Texto       |
|             |
+-------------+
```

Muito mais agradável.

<a id="border-bottom"></a>
## BORDER-BOTTOM

```css
border-bottom: 1px solid #ccc;
```

Cria uma linha divisória.

Visualmente: FORMULÁRIO



TOOLBAR

Ajuda o usuário a entender: "Essas áreas são diferentes."

<a id="titulos-dos-formularios"></a>
## TÍTULOS DOS FORMULÁRIOS

Observe:

```css
#### todo-form p,
#### edit-form p {
  margin-bottom: 0.5rem;
  font-weight: bold;
}
```

<a id="font-weight"></a>
## FONT-WEIGHT

```css
font-weight: bold;
```

Transforma texto em negrito.

Resultado:

```mermaid
graph TD
    Adicione_a_sua_tarefa_["Adicione a sua tarefa:"] --> Destaque_visual_["Destaque visual."]
```

<a id="form-control"></a>
## FORM-CONTROL

Observe:

```css
.form-control {
  display: flex;
}
```

Essa classe aparece no HTML:

```html
<div class="form-control">
```

Ela contém: Input + Botão

Visualmente: [ Input ][ Botão ]

<a id="sem-flex"></a>
## SEM FLEX

Poderia ficar: Input Botão

Um abaixo do outro.

<a id="com-flex"></a>
## COM FLEX

Ficam lado a lado.

Esse é exatamente o efeito desejado.

<a id="input-dos-formularios"></a>
## INPUT DOS FORMULÁRIOS

Observe:

```css
.form-control input {
  margin-right: 0.3rem;
}
```

Cria um pequeno espaço.

Resultado: ANTES [Input][Botão]

DEPOIS [Input] [Botão]

Pequeno detalhe. Grande diferença visual.

<a id="botao-cancelar"></a>
## BOTÃO CANCELAR

Observe:

```css
#### cancel-edit-btn {
  margin-top: 1rem;
}
```

Esse botão fica abaixo do formulário.

Sem margem: Muito próximo.

Com margem: Visualmente separado.

Mais organizado.

<a id="toolbar"></a>
## TOOLBAR

Observe:

```css
#### toolbar {
  padding: 1rem;
  border-bottom: 1px solid #ccc;
  display: flex;
}
```

<a id="o-que-a-toolbar-contem"></a>
## O QUE A TOOLBAR CONTÉM?

Pesquisa + Filtro

```text
Visualmente:
+------------------------+
| Pesquisar | Filtrar    |
+------------------------+
```

<a id="display-flex"></a>
## DISPLAY FLEX

Mais uma vez:

```css
display: flex;
```

Permite colocar: Pesquisa e Filtro lado a lado.

Sem flex: Pesquisa Filtro

Um abaixo do outro.

<a id="area-de-pesquisa"></a>
## ÁREA DE PESQUISA

Observe:

```css
#### search {
```

Essa seção recebe:

- Borda
- Espaçamento
- Largura
- Flexbox

<a id="width"></a>
## WIDTH

```css
width: 65%;
```

Pesquisa ocupa: 65%

<a id="filtro"></a>
## FILTRO

Observe:

```css
width: 35%;
```

Filtro ocupa: 35%

```text
Resultado:
+--------------------------+
| Pesquisa | Filtro        |
|   65%    |   35%         |
+--------------------------+
```

Muito inteligente.

<a id="por-que-pesquisa-e-maior"></a>
## POR QUE PESQUISA É MAIOR?

Porque o usuário precisa digitar.

O filtro é apenas: Um select.

Logo: Precisa de menos espaço.

<a id="o-input-de-pesquisa"></a>
## O INPUT DE PESQUISA

Observe:

```css
#### search input {
  width: 100%;
}
```

O que isso faz?

O input ocupa toda largura disponível.

Resultado: Campo grande.

Mais confortável para digitar.

<a id="filtro"></a>
## FILTRO

Observe:

```css
#### filter {
  display: flex;
  flex-direction: column;
}
```

<a id="flex-direction"></a>
## FLEX-DIRECTION

```css
column
```

Organiza elementos: Verticalmente.

Resultado: Filtrar: [ Select ]

<a id="a-lista-de-tarefas"></a>
## A LISTA DE TAREFAS

Agora chegamos à parte mais importante. Observe:

```css
.todo {
```

Essa classe representa: Uma tarefa.

Visualmente: [Tarefa] [✓] [✎] [X]

Cada tarefa criada pelo JavaScript recebe:

```html
<div class="todo">
```

<a id="display-flex"></a>
## DISPLAY FLEX

Mais uma vez:

```css
display: flex;
```

Sem flex: Tarefa



✎ X

Com flex: [Tarefa] [✓] [✎] [X]

Exatamente o resultado desejado.

<a id="justify-content"></a>
## JUSTIFY-CONTENT

Observe:

```css
justify-content: space-around;
```

Distribui espaço entre os elementos.

Resultado: Layout equilibrado.

<a id="align-items"></a>
## ALIGN-ITEMS

```css
align-items: center;
```

Mantém tudo alinhado verticalmente.

Muito importante.

<a id="padding"></a>
## PADDING

```css
padding: 1rem;
```

Cria espaço interno.

Sem padding: Tudo apertado.

Com padding: Mais confortável.

<a id="transition"></a>
## TRANSITION

```css
transition: 0.3s;
```

Anima mudanças.

Principalmente quando a tarefa muda para: done

<a id="o-titulo-da-tarefa"></a>
## O TÍTULO DA TAREFA

Observe:

```css
.todo h3 {
  flex: 1;
}
```

Essa linha é fantástica.

<a id="o-que-flex-1-faz"></a>
## O QUE FLEX: 1 FAZ?

Permite que o texto ocupe o espaço disponível.

Resultado: [Tarefa muito longa........] [✓] [✎] [X]

Os botões permanecem alinhados.

Sem isso: O layout poderia quebrar.

<a id="espaco-entre-botoes"></a>
## ESPAÇO ENTRE BOTÕES

Observe:

```css
.todo button {
  margin-left: 0.4rem;
}
```

Resultado: ANTES

- ✎X

DEPOIS

- ✎ X

Muito mais organizado.

<a id="a-classe-mais-importante-do-projeto"></a>
## A CLASSE MAIS IMPORTANTE DO PROJETO

Observe:

```css
.done {
  background-color: #395169;
}
```

Essa classe representa: "Tarefa concluída"

Mas observe algo importante.

Ela não existe inicialmente.

Quem adiciona essa classe? JavaScript.

Fluxo:

```mermaid
graph TD
    Clique["Clique"] --> JavaScript["JavaScript"]
    JavaScript["JavaScript"] --> classList_toggle__done__["classList.toggle("done")"]
    classList_toggle__done__["classList.toggle("done")"] --> CSS_muda_aparencia["CSS muda aparência"]
```

Essa é a integração perfeita entre: JavaScript + CSS

<a id="o-fundo-da-tarefa-concluida"></a>
## O FUNDO DA TAREFA CONCLUÍDA

Observe:

```css
background-color: #395169;
```

Resultado: Tarefa fica azul.

Visualmente o usuário entende: "Essa tarefa foi concluída."

<a id="o-texto-da-tarefa-concluida"></a>
## O TEXTO DA TAREFA CONCLUÍDA

Observe:

```css
.done h3 {
```

Quando uma tarefa recebe:

```html
class="todo done"
```

O CSS altera o texto.

<a id="cor-branca"></a>
## COR BRANCA

```css
color: #fff;
```

Melhor contraste com o fundo azul.

<a id="line-through"></a>
## LINE-THROUGH

```css
text-decoration: line-through;
```

Cria: Risco sobre o texto.

Resultado:

```mermaid
graph TD
    Estudar_React["Estudar React"] --> __Estudar_React__["~~Estudar React~~"]
```

Esse é um padrão visual universal.

Usuário reconhece imediatamente: "Tarefa concluída."

<a id="font-style"></a>
## FONT-STYLE

```css
font-style: italic;
```

Adiciona um leve destaque.

Reforça visualmente o estado concluído.

<a id="o-exemplo-mais-importante-de-css-javascript"></a>
## O EXEMPLO MAIS IMPORTANTE DE CSS + JAVASCRIPT

Observe o fluxo: Usuário clica:

```javascript
parentEl.classList.toggle("done");
```

.done

```mermaid
graph TD
    _["✓"] --> JavaScript_executa_["JavaScript executa:"]
    ___["```"] --> Classe_done_e_adicionada["Classe done é adicionada"]
    Classe_done_e_adicionada["Classe done é adicionada"] --> CSS_encontra_["CSS encontra:"]
    ___["```"] --> Muda_aparencia["Muda aparência"]
    Muda_aparencia["Muda aparência"] --> Usuario_ve_resultado["Usuário vê resultado"]
```

Perceba: O JavaScript não muda cor. O JavaScript não muda fonte. O JavaScript não muda fundo.

Ele apenas diz: "Adicione a classe done."

Quem faz toda aparência é o CSS.

Esse conceito é extremamente importante.

<a id="resumo-da-parte-5"></a>
## RESUMO DA PARTE 5

- Formulários
- Toolbar
- Pesquisa
- Filtro
- Lista de tarefas
- Flexbox aplicado à lista
- Classe .done
- Integração CSS + JavaScript

<a id="checklist"></a>
## CHECKLIST

□ Entendi o layout dos formulários □ Entendi a toolbar □ Entendi flexbox na lista □ Entendi flex:1 □ Entendi a classe done □ Entendi como o JavaScript altera o CSS

<a id="o-que-aprenderemos-na-proxima-parte"></a>
## O QUE APRENDEREMOS NA PRÓXIMA PARTE

Agora vamos entrar no JavaScript. Começaremos pela primeira seção do arquivo:

```javascript
// seleção de elementos
```

Vamos analisar:

- querySelector
- referências DOM
- variáveis
- por que cada elemento foi capturado
- como o JavaScript passa a controlar o HTML


---

<a id="parte-6-javascript-selecao-de-elementos-e-referencias-dom"></a>
# Parte 6 — JAVASCRIPT — SELEÇÃO DE ELEMENTOS E REFERÊNCIAS DOM

<a id="o-primeiro-bloco-do-arquivo"></a>
## O PRIMEIRO BLOCO DO ARQUIVO

Observe:

```javascript
// seleção de elementos
```

Essa seção é extremamente importante. Ela é responsável por conectar:

```mermaid
graph TD
    JavaScript["JavaScript"] --> HTML["HTML"]
```

Sem ela: O JavaScript não consegue controlar nada.

<a id="a-primeira-linha"></a>
## A PRIMEIRA LINHA

Observe:

```javascript
const todoForm =
document.querySelector("#todo-form");
```

Vamos desmontar essa linha.

<a id="o-que-e-const"></a>
## O QUE É CONST?

Const significa: Constante.

Uma constante é uma variável que não pode receber outra referência depois. Exemplo:

```javascript
const nome = "Eldo";
```

Isso é válido.

Mas:

```javascript
nome = "João";
```

Gera erro.

<a id="por-que-usar-const-aqui"></a>
## POR QUE USAR CONST AQUI?

Porque o formulário nunca mudará.

Sempre será:

```html
<form id="todo-form">
```

Logo: Const faz sentido.

<a id="o-que-e-document"></a>
## O QUE É DOCUMENT?

Observe:

```javascript
document
```

Essa palavra representa: A página inteira.

Pense:

```mermaid
graph TD
    HTML["HTML"] --> DOM["DOM"]
    DOM["DOM"] --> document["document"]
```

Tudo que existe na página está dentro dele.

<a id="o-que-e-queryselector"></a>
## O QUE É QUERYSELECTOR?

Observe:

```javascript
querySelector()
```

Tradução: "Procure um elemento."

Exemplo:

```javascript
document.querySelector("#todo-form");
```

Significa: Procure um elemento cujo id seja: todo-form

<a id="o-que-significa-o"></a>
## O QUE SIGNIFICA O #?

Observe:

```javascript
"#todo-form"
```

O símbolo: significa: ID

Exemplo:

```html
<form id="todo-form">
```

O JavaScript procura exatamente esse elemento.

<a id="resultado-final"></a>
## RESULTADO FINAL

Após executar:

```javascript
const todoForm =
document.querySelector("#todo-form");
```

A variável:

```javascript
todoForm
```

passa a guardar uma referência para o formulário.

Visualmente:

```mermaid
graph TD
    HTML["HTML"] --> _form_id__todo_form__["<form id="todo-form">"]
    _form_id__todo_form__["<form id="todo-form">"] --> querySelector["querySelector"]
    querySelector["querySelector"] --> todoForm["todoForm"]
```

Agora o JavaScript consegue conversar com o formulário.

<a id="segunda-linha"></a>
## SEGUNDA LINHA

Observe:

```javascript
const todoInput =
document.querySelector("#todo-input");
```

O processo é exatamente o mesmo.

Mas agora o elemento é:

```html
<input id="todo-input">
```

Resultado:

```javascript
todoInput
```

aponta para o campo onde o usuário digita.

<a id="por-que-isso-e-importante"></a>
## POR QUE ISSO É IMPORTANTE?

Mais tarde o código faz:

```javascript
todoInput.value
```

Essa propriedade contém: O texto digitado.

Exemplo: Usuário digita: Estudar React

Resultado: todoInput.value "Estudar React"

```mermaid
graph TD
    ___["```"] --> ___javascript["```javascript"]
```

Percebe? Sem capturar o input isso seria impossível.

<a id="terceira-linha"></a>
## TERCEIRA LINHA

Observe:

```javascript
const todoList =
document.querySelector("#todo-list");
```

O elemento HTML:

```html
<div id="todo-list">
```

Representa: A área onde as tarefas serão exibidas.

Pense nela como: Uma caixa vazia.

Mais tarde:

```javascript
todoList.appendChild(...)
```

irá adicionar tarefas dentro dela.

<a id="quarta-linha"></a>
## QUARTA LINHA

Observe:

```javascript
const editForm =
document.querySelector("#edit-form");
```

Esse é o formulário de edição.

Inicialmente:

```html
<form id="edit-form"
class="hide">
```

Ele está escondido.

Mas o JavaScript poderá:

- Mostrar
- Esconder
- Preencher
- Atualizar

<a id="quinta-linha"></a>
## QUINTA LINHA

Observe:

```javascript
const editInput =
document.querySelector("#edit-input");
```

Esse campo recebe: O texto da tarefa que será editada.

Exemplo: Antes: Estudar JavaScript

Ao clicar editar: O JavaScript coloca esse texto dentro do input.

Resultado:

```javascript
editInput.value =
"Estudar JavaScript";
```

<a id="sexta-linha"></a>
## SEXTA LINHA

Observe:

```javascript
const cancelEditBtn =
document.querySelector(
"#cancel-edit-btn"
);
```

Representa: Botão cancelar.

Mais tarde:

```mermaid
graph TD
    Quando_o_usuario_clicar_["Quando o usuário clicar:"] --> Evento_sera_disparado_["Evento será disparado."]
    Evento_sera_disparado_["Evento será disparado."] --> Formulario_de_edicao_sera_fechado_["Formulário de edição será fechado."]
```

<a id="setima-linha"></a>
## SÉTIMA LINHA

Observe:

```javascript
const searchInput =
document.querySelector(
"#search-input"
);
```

Representa: Campo de pesquisa.

Quando o usuário digita: React

O JavaScript consegue ler: searchInput.value "React"

```mermaid
graph TD
    ___["```"] --> ___javascript["```javascript"]
```

<a id="oitava-linha"></a>
## OITAVA LINHA

Observe:

```javascript
const eraseBtn =
document.querySelector(
"#erase-button"
);
```

Representa: Botão de limpar pesquisa.

Função: Apagar conteúdo digitado.

<a id="nona-linha"></a>
## NONA LINHA

Observe:

```javascript
const filterBtn =
document.querySelector(
"#filter-select"
);
```

Representa: Select de filtro.

Exemplo: Todos Feitos A Fazer

```mermaid
graph TD
    Quando_o_usuario_altera_["Quando o usuário altera:"] --> O_JavaScript_descobre_qual_opcao_foi_escolhida_["O JavaScript descobre qual opção foi escolhida."]
```

<a id="a-unica-variavel-sem-queryselector"></a>
## A ÚNICA VARIÁVEL SEM QUERYSELECTOR

Observe:

```javascript
let oldInputValue;
```

Interessante.

Ela não captura nenhum elemento.

Por quê? Porque ela serve para armazenar dados temporários.

<a id="o-que-significa-let"></a>
## O QUE SIGNIFICA LET?

Diferente de:

```javascript
const
```

O let permite alteração.

Exemplo:

```javascript
let nome = "Eldo";
```

Depois:

```javascript
nome = "João";
```

Isso funciona.

<a id="para-que-serve-oldinputvalue"></a>
## PARA QUE SERVE OLDINPUTVALUE?

Imagine: Você possui a tarefa:

```text
Estudar JavaScript
```

Clica: Editar

O sistema precisa lembrar: Qual era o texto antigo.

Então:

```javascript
oldInputValue =
"Estudar JavaScript";
```

Mais tarde: Quando você salvar: O sistema saberá:

```mermaid
graph TD
    Texto_antigo["Texto antigo"] --> Texto_novo["Texto novo"]
    Texto_novo["Texto novo"] --> Atualizar_tarefa_correta["Atualizar tarefa correta"]
```

<a id="visao-de-desenvolvedor-senior"></a>
## VISÃO DE DESENVOLVEDOR SÊNIOR

Ao olhar essa seção ele imediatamente pensa: "Essas são todas as portas de entrada do sistema."

Porque quase toda interação do usuário passa por esses elementos.

<a id="mapa-mental"></a>
## MAPA MENTAL

```mermaid
graph TD
    HTML["HTML"] --> IDs["IDs"]
    IDs["IDs"] --> querySelector__["querySelector()"]
    querySelector__["querySelector()"] --> Variaveis_JavaScript["Variáveis JavaScript"]
    Variaveis_JavaScript["Variáveis JavaScript"] --> Eventos["Eventos"]
    Eventos["Eventos"] --> Manipulacao_do_DOM["Manipulação do DOM"]
```

<a id="resumo-da-parte-6"></a>
## RESUMO DA PARTE 6

- document representa a página
- querySelector procura elementos
- # significa id
- const guarda referências DOM
- let guarda valores mutáveis
- JavaScript agora possui acesso aos elementos HTML

<a id="checklist"></a>
## CHECKLIST

□ Entendi document □ Entendi querySelector □ Entendi o símbolo # □ Entendi por que usamos const □ Entendi por que usamos let □ Entendi o papel de cada variável

<a id="o-que-aprenderemos-na-proxima-parte"></a>
## O QUE APRENDEREMOS NA PRÓXIMA PARTE

Agora começaremos a estudar as funções. Entraremos em:

```javascript
const saveTodo = (...)
```

Vamos analisar:

- createElement
- appendChild
- classList
- innerText
- criação dinâmica de tarefas
- como uma tarefa nasce dentro da aplicação


---

<a id="parte-7-javascript-funcao-savetodo-e-criacao-dinamica-de-tarefas"></a>
# Parte 7 — JAVASCRIPT — FUNÇÃO SAVETODO E CRIAÇÃO DINÂMICA DE TAREFAS

<a id="por-que-essa-funcao-existe"></a>
## POR QUE ESSA FUNÇÃO EXISTE?

Pense na aplicação. Quando o usuário cria uma tarefa:

```text
Estudar React
```

essa tarefa não existe no HTML.

Observe seu HTML original:

```html
<div id="todo-list">
</div>
```

Ele começa vazio.

Então surge uma pergunta: Como uma tarefa aparece na tela?

Resposta: Através da função:

```javascript
saveTodo()
```

Ela cria todos os elementos necessários.

<a id="o-que-e-uma-funcao"></a>
## O QUE É UMA FUNÇÃO?

Uma função é: Um conjunto de instruções reutilizáveis.

Exemplo:

```mermaid
graph TD
    ___["```"] --> Executa_uma_operacao_["Executa uma operação."]
```

Exemplo:

```mermaid
graph TD
    ___["```"] --> Cria_uma_tarefa_["Cria uma tarefa."]
```

<a id="parametro-1"></a>
## PARÂMETRO 1

Observe:

```javascript
text
```

Esse parâmetro representa: O texto da tarefa.

Exemplo:

```javascript
saveTodo(
  "Estudar React"
);
```

Resultado:

```javascript
text
```

recebe:

```javascript
"Estudar React"
```

<a id="parametro-2"></a>
## PARÂMETRO 2

Observe:

```javascript
done = 0
```

Esse parâmetro indica: A tarefa está concluída?

```mermaid
graph TD
    _0["0"] --> Nao["Não"]
```

```mermaid
graph TD
    _1["1"] --> Sim["Sim"]
```

<a id="parametro-3"></a>
## PARÂMETRO 3

Observe:

```javascript
save = 1
```

Esse parâmetro indica: Deve salvar no Local Storage?

Normalmente: Sim.

Mas quando o sistema está carregando tarefas já existentes: Não.

Mais tarde entenderemos isso melhor.

<a id="criacao-da-tarefa"></a>
## CRIAÇÃO DA TAREFA

Observe:

```javascript
const todo =
document.createElement("div");
```

Essa linha é fantástica.

<a id="o-que-e-createelement"></a>
## O QUE É CREATEELEMENT?

Tradução: Criar elemento.

O JavaScript cria:

```html
<div></div>
```

Mas atenção.

Ainda não apareceu na tela.

Ele existe apenas na memória.

Fluxo:

```mermaid
graph TD
    JavaScript["JavaScript"] --> createElement["createElement"]
    createElement["createElement"] --> Elemento_criado["Elemento criado"]
    Elemento_criado["Elemento criado"] --> Memoria["Memória"]
    Memoria["Memória"] --> Ainda_invisivel["Ainda invisível"]
```

<a id="adicionando-classe"></a>
## ADICIONANDO CLASSE

Observe:

```javascript
todo.classList.add("todo");
```

Resultado:

```html
<div class="todo">
</div>
```

Agora o elemento receberá:

- Layout
- Flexbox
- Espaçamento
- Estilo

Tudo através do CSS:

```css
.todo {
 ...
}
```

Perceba:

```mermaid
graph TD
    JavaScript_cria_["JavaScript cria."] --> CSS_estiliza_["CSS estiliza."]
```

<a id="criando-o-titulo"></a>
## CRIANDO O TÍTULO

Observe:

```javascript
const todoTitle =
document.createElement("h3");
```

Resultado:

```html
<h3></h3>
```

Novamente: Ainda invisível.

Existe apenas na memória.

<a id="inserindo-texto"></a>
## INSERINDO TEXTO

Observe:

```javascript
todoTitle.innerText = text;
```

Vamos imaginar:

```javascript
text =
"Estudar React";
```

Resultado:

```html
<h3>
Estudar React
</h3>
```

Agora o título possui conteúdo.

<a id="appendchild"></a>
## APPENDCHILD

Observe:

```javascript
todo.appendChild(
  todoTitle
);
```

Essa função significa: "Coloque um elemento dentro de outro."

Antes:

```html
<div class="todo">
</div>
```

Depois:

```html
<div class="todo">
  <h3>
    Estudar React
  </h3>
</div>
```

Agora temos: Uma tarefa com texto.

<a id="criando-o-botao-de-conclusao"></a>
## CRIANDO O BOTÃO DE CONCLUSÃO

Observe:

```javascript
const doneBtn =
document.createElement(
  "button"
);
```

Resultado:

```html
<button></button>
```

<a id="adicionando-classe"></a>
## ADICIONANDO CLASSE

Observe:

```javascript
doneBtn.classList.add(
  "finish-todo"
);
```

Resultado:

```html
<button
 class="finish-todo">
</button>
```

Essa classe será usada mais tarde.

"Esse é o botão de concluir."

```mermaid
graph TD
    Quando_o_usuario_clicar_["Quando o usuário clicar:"] --> JavaScript_reconhecera_["JavaScript reconhecerá:"]
```

<a id="innerhtml"></a>
## INNERHTML

Observe:

```javascript
doneBtn.innerHTML =
'<i class="fa-solid fa-check"></i>';
```

Resultado:

```html
<button
 class="finish-todo">
 <i class="fa-solid fa-check"></i>
</button>
```

Agora o ícone aparece.

<a id="por-que-innerhtml"></a>
## POR QUE INNERHTML?

Porque estamos inserindo HTML.

Se fosse:

```javascript
innerText
```

apareceria literalmente:

```html
<i class="fa-solid fa-check"></i>
```

na tela.

O innerHTML interpreta a string como HTML.

<a id="appendchild-novamente"></a>
## APPENDCHILD NOVAMENTE

Observe:

```javascript
todo.appendChild(
  doneBtn
);
```

Resultado:

```html
<div class="todo">
  <h3>
    Estudar React
  </h3>
  <button
   class="finish-todo">
  </button>
</div>
```

Agora temos: Texto + Botão concluir

<a id="o-mesmo-processo-acontece-com"></a>
## O MESMO PROCESSO ACONTECE COM

Observe:

```javascript
editBtn
```

E:

```javascript
deleteBtn
```

O fluxo é idêntico.

```mermaid
graph TD
    Criar_elemento["Criar elemento"] --> Adicionar_classe["Adicionar classe"]
    Adicionar_classe["Adicionar classe"] --> Adicionar_icone["Adicionar ícone"]
    Adicionar_icone["Adicionar ícone"] --> Inserir_na_tarefa["Inserir na tarefa"]
```

<a id="resultado-final-da-estrutura"></a>
## RESULTADO FINAL DA ESTRUTURA

Ao final da função temos algo parecido com:

```html
<div class="todo">
  <h3>
    Estudar React
  </h3>
  <button
   class="finish-todo">
  </button>
  <button
   class="edit-todo">
  </button>
  <button
   class="remove-todo">
  </button>
</div>
```

Perceba algo muito importante.

Essa estrutura é exatamente igual ao exemplo comentado no HTML.

Lembra disso?

```html
<!--
<div class="todo">
...
</div>
-->
```

O professor deixou um modelo.

Depois recriou esse modelo via JavaScript.

<a id="a-parte-mais-interessante"></a>
## A PARTE MAIS INTERESSANTE

Observe:

```javascript
if (done) {
  todo.classList.add(
    "done"
  );
}
```

O QUE ISSO FAZ? Imagine: Uma tarefa veio do Local Storage.

Ela já estava concluída.

Então:

```javascript
done = true
```

Resultado:

```javascript
classList.add("done")
```

<a id="395169"></a>
## 395169;

O CSS entra em ação:

```css
.done {
 background-color:
}
```

Resultado: Tarefa aparece concluída.

Mesmo após fechar o navegador.

<a id="salvando-no-local-storage"></a>
## SALVANDO NO LOCAL STORAGE

Observe:

```javascript
if (save) {
  saveTodoLocalStorage({
    text,
    done
  });
}
```

Se:

```mermaid
graph TD
    ___["```"] --> Salva_["Salva."]
```

Se:

```mermaid
graph TD
    ___["```"] --> Nao_salva_["Não salva."]
```

Isso evita duplicação.

Mais tarde veremos exatamente por quê.

<a id="o-momento-em-que-a-tarefa-nasce"></a>
## O MOMENTO EM QUE A TAREFA NASCE

Observe:

```javascript
todoList.appendChild(
  todo
);
```

Essa é uma das linhas mais importantes do projeto.

Até aqui: A tarefa existia apenas na memória.

Agora: Ela entra no DOM.

Resultado: Usuário vê a tarefa.

Fluxo completo:

```mermaid
graph TD
    Usuario["Usuário"] --> Digita_tarefa["Digita tarefa"]
    Digita_tarefa["Digita tarefa"] --> saveTodo__["saveTodo()"]
    saveTodo__["saveTodo()"] --> createElement__["createElement()"]
    createElement__["createElement()"] --> appendChild__["appendChild()"]
    appendChild__["appendChild()"] --> DOM_atualizado["DOM atualizado"]
    DOM_atualizado["DOM atualizado"] --> Tela_atualizada["Tela atualizada"]
```

<a id="limpando-o-input"></a>
## LIMPANDO O INPUT

Observe:

```javascript
todoInput.value = "";
```

Depois de adicionar a tarefa: O campo fica vazio.

ANTES

```text
[Estudar React]
```

DEPOIS

```text
[]
```

Pronto para próxima tarefa.

<a id="focus"></a>
## FOCUS

Observe:

```javascript
todoInput.focus();
```

O cursor volta automaticamente.

Resultado: Usuário já pode digitar outra tarefa.

Excelente experiência de uso.

<a id="como-um-desenvolvedor-senior-enxerga-essa-funcao"></a>
## COMO UM DESENVOLVEDOR SÊNIOR ENXERGA ESSA FUNÇÃO

Ele não pensa: "Cria uma tarefa."

Ele pensa: "Essa função é responsável por construir dinamicamente um componente completo da interface."

Porque ela cria:

- Container
- Texto
- Botão concluir
- Botão editar
- Botão remover
- Integração com CSS
- Integração com Local Storage

<a id="resumo-da-parte-7"></a>
## RESUMO DA PARTE 7

- Funções recebem parâmetros
- createElement cria elementos
- classList adiciona classes
- innerText adiciona texto
- innerHTML adiciona HTML
- appendChild cria hierarquia
- saveTodo constrói toda tarefa
- appendChild final insere no DOM

<a id="checklist"></a>
## CHECKLIST

□ Entendi createElement □ Entendi appendChild □ Entendi innerText □ Entendi innerHTML □ Entendi classList □ Entendi como a tarefa nasce □ Entendi quando ela entra no DOM

<a id="o-que-aprenderemos-na-proxima-parte"></a>
## O QUE APRENDEREMOS NA PRÓXIMA PARTE

Vamos analisar:

```javascript
toggleForms()
updateTodo()
getSearchTodos()
filterTodos()
```

Essas funções controlam:

- Edição
- Pesquisa
- Filtro
- Exibição da interface


---

<a id="parte-8-javascript-edicao-pesquisa-e-filtros"></a>
# Parte 8 — JAVASCRIPT — EDIÇÃO, PESQUISA E FILTROS

<a id="funcao-toggleforms"></a>
## FUNÇÃO TOGGLEFORMS

Observe:

```javascript
const toggleForms = () => {
  editForm.classList.toggle("hide");
  todoForm.classList.toggle("hide");
  todoList.classList.toggle("hide");
};
```

<a id="o-que-essa-funcao-faz"></a>
## O QUE ESSA FUNÇÃO FAZ?

Ela alterna entre: Modo criação e Modo edição

<a id="o-que-significa-toggle"></a>
## O QUE SIGNIFICA TOGGLE?

Toggle significa: Alternar.

Exemplo:

```mermaid
graph TD
    Se_a_classe_existe_["Se a classe existe:"] --> Remove["Remove"]
```

```mermaid
graph TD
    Se_a_classe_nao_existe_["Se a classe não existe:"] --> Adiciona["Adiciona"]
```

<a id="analisando-a-primeira-linha"></a>
## ANALISANDO A PRIMEIRA LINHA

Observe:

```javascript
editForm.classList.toggle("hide");
```

Lembra da classe:

```css
.hide {
  display: none;
}
```

Se o formulário de edição está escondido:

```html
<form
 id="edit-form"
 class="hide">
```

Ao executar:

```javascript
toggle("hide")
```

Resultado:

```html
<form
 id="edit-form">
```

A classe desaparece.

O formulário aparece.

<a id="segunda-linha"></a>
## SEGUNDA LINHA

Observe:

```javascript
todoForm.classList.toggle(
  "hide"
);
```

Agora acontece o contrário.

O formulário de criação recebe:

```html
class="hide"
```

Resultado: Ele desaparece.

<a id="terceira-linha"></a>
## TERCEIRA LINHA

Observe:

```javascript
todoList.classList.toggle(
  "hide"
);
```

A lista de tarefas também é escondida.

Por quê? Porque o foco agora é editar.

Fluxo:

```mermaid
graph TD
    Modo_normal["Modo normal"] --> Formulario_criacao_visivel["Formulário criação visível"]
    Formulario_criacao_visivel["Formulário criação visível"] --> Lista_visivel["Lista visível"]
```

```mermaid
graph TD
    Modo_edicao["Modo edição"] --> Formulario_edicao_visivel["Formulário edição visível"]
    Formulario_edicao_visivel["Formulário edição visível"] --> Formulario_criacao_oculto["Formulário criação oculto"]
    Formulario_criacao_oculto["Formulário criação oculto"] --> Lista_oculta["Lista oculta"]
```

<a id="visao-de-desenvolvedor"></a>
## VISÃO DE DESENVOLVEDOR

Essa função não altera conteúdo.

Ela altera: Estado da interface.

<a id="funcao-updatetodo"></a>
## FUNÇÃO UPDATETODO

Observe:

```javascript
const updateTodo = (text) => {
```

Essa função atualiza uma tarefa existente.

Pense:

```mermaid
graph TD
    Antes["Antes"] --> Estudar_JavaScript["Estudar JavaScript"]
```

```mermaid
graph TD
    Depois["Depois"] --> Estudar_React["Estudar React"]
```

<a id="primeira-linha"></a>
## PRIMEIRA LINHA

Observe:

```javascript
const todos =
document.querySelectorAll(
  ".todo"
);
```

Diferença importante.

Antes vimos:

```javascript
querySelector()
```

Agora:

```javascript
querySelectorAll()
```

<a id="diferenca"></a>
## DIFERENÇA

```mermaid
graph TD
    querySelector["querySelector"] --> Retorna_apenas_um_elemento_["Retorna apenas um elemento."]
```

```mermaid
graph TD
    querySelectorAll["querySelectorAll"] --> Retorna_varios_elementos_["Retorna vários elementos."]
```

Resultado: Uma coleção de tarefas.

<a id="foreach"></a>
## FOREACH

Observe:

```javascript
todos.forEach((todo) => {
```

Essa estrutura percorre: Todas as tarefas.

Exemplo:

```mermaid
graph TD
    Tarefa_1["Tarefa 1"] --> Tarefa_2["Tarefa 2"]
    Tarefa_2["Tarefa 2"] --> Tarefa_3["Tarefa 3"]
    Tarefa_3["Tarefa 3"] --> Tarefa_4["Tarefa 4"]
```

Uma por vez.

<a id="buscando-o-titulo"></a>
## BUSCANDO O TÍTULO

Observe:

```javascript
let todoTitle =
todo.querySelector("h3");
```

Agora estamos dentro de uma tarefa.

Exemplo:

```html
<div class="todo">
  <h3>
    Estudar React
  </h3>
</div>
```

Resultado: todoTitle aponta para:

```html
<h3>
Estudar React
</h3>
```

<a id="comparacao"></a>
## COMPARAÇÃO

Observe:

```javascript
if (
  todoTitle.innerText ===
  oldInputValue
)
```

Essa linha verifica: "Essa é a tarefa que o usuário escolheu editar?"

Exemplo:

```mermaid
graph TD
    oldInputValue["oldInputValue"] --> _Estudar_JavaScript_[""Estudar JavaScript""]
```

```mermaid
graph TD
    Tarefa_atual["Tarefa atual"] --> _Estudar_JavaScript_[""Estudar JavaScript""]
```

Resultado: TRUE

Encontramos a tarefa correta.

<a id="atualizacao"></a>
## ATUALIZAÇÃO

Observe:

```javascript
todoTitle.innerText =
text;
```

Antes:

```html
<h3>
Estudar JavaScript
</h3>
```

Depois:

```html
<h3>
Estudar React
</h3>
```

DOM atualizado.

Tela atualizada.

Usuário vê a mudança.

<a id="local-storage"></a>
## LOCAL STORAGE

Observe:

```javascript
updateTodoLocalStorage(
 oldInputValue,
 text
);
```

Não basta atualizar a tela.

Também precisamos atualizar os dados salvos.

Senão:

```mermaid
graph TD
    Ao_atualizar_a_pagina["Ao atualizar a página"] --> Texto_antigo_voltaria_["Texto antigo voltaria."]
```

<a id="funcao-getsearchtodos"></a>
## FUNÇÃO GETSEARCHTODOS

Observe:

```javascript
const getSearchTodos =
(search) => {
```

Essa função é responsável pela pesquisa.

<a id="primeira-linha"></a>
## PRIMEIRA LINHA

Observe:

```javascript
const todos =
document.querySelectorAll(
 ".todo"
);
```

Novamente: Capturamos todas as tarefas.

<a id="foreach"></a>
## FOREACH

Observe:

```javascript
todos.forEach((todo) => {
```

Vamos verificar uma tarefa por vez.

<a id="texto-da-tarefa"></a>
## TEXTO DA TAREFA

Observe:

```javascript
let todoTitle =
todo
.querySelector("h3")
.innerText
.toLowerCase();
```

Essa linha faz três coisas.

1. Busca o h3

2. Obtém o texto

3. Transforma para minúsculo

Exemplo: Estudar React estudar react

```mermaid
graph TD
    ___["```"] --> ___text["```text"]
```

<a id="por-que-tolowercase"></a>
## POR QUE TOLOWERCASE?

Porque queremos ignorar maiúsculas.

Usuário pode pesquisar:

```text
react
```

ou

```text
REACT
```

ou

```text
React
```

Tudo funcionará.

<a id="normalizando-pesquisa"></a>
## NORMALIZANDO PESQUISA

Observe:

```javascript
const normalizedSearch =
search.toLowerCase();
```

Mesma ideia.

Padronizar comparação.

<a id="exibicao-padrao"></a>
## EXIBIÇÃO PADRÃO

Observe:

```javascript
todo.style.display =
"flex";
```

Inicialmente: Todas aparecem.

<a id="filtro"></a>
## FILTRO

Observe:

```javascript
if (
 !todoTitle.includes(
   normalizedSearch
 )
)
```

Pergunta: "O texto contém a pesquisa?"

Exemplo:

```mermaid
graph TD
    Pesquisa["Pesquisa"] --> react["react"]
```

```mermaid
graph TD
    Tarefa["Tarefa"] --> estudar_react["estudar react"]
```

```mermaid
graph TD
    Resultado["Resultado"] --> TRUE["TRUE"]
```

Aparece.

Exemplo:

```mermaid
graph TD
    Pesquisa["Pesquisa"] --> react["react"]
```

```mermaid
graph TD
    Tarefa["Tarefa"] --> comprar_pao["comprar pão"]
```

```mermaid
graph TD
    Resultado["Resultado"] --> FALSE["FALSE"]
```

Será escondida.

<a id="escondendo"></a>
## ESCONDENDO

Observe:

```javascript
todo.style.display =
"none";
```

Resultado: Usuário não vê a tarefa.

<a id="funcao-filtertodos"></a>
## FUNÇÃO FILTERTODOS

Agora chegamos ao filtro.

Observe:

```javascript
const filterTodos =
(filterValue) => {
```

Essa função trabalha com:

```text
all
done
todo
```

Os valores do select.

<a id="switch"></a>
## SWITCH

Observe:

```javascript
switch(filterValue)
```

Switch é uma estrutura de decisão.

Pense: Se valor for:

```mermaid
graph TD
    all["all"] --> Faca_algo_["Faça algo."]
```

Se valor for:

```mermaid
graph TD
    done["done"] --> Faca_outra_coisa_["Faça outra coisa."]
```

Se valor for:

```mermaid
graph TD
    todo["todo"] --> Faca_outra_coisa_["Faça outra coisa."]
```

<a id="caso-all"></a>
## CASO ALL

Observe:

```javascript
case "all":
```

Mostra tudo.

Resultado: Todas as tarefas visíveis.

<a id="caso-done"></a>
## CASO DONE

Observe:

```javascript
case "done":
```

Agora entra uma linha muito importante.

```javascript
todo.classList.contains(
 "done"
)
```

Pergunta: Essa tarefa possui a classe:

```html
class="done"
```

?

```mermaid
graph TD
    Se_sim_["Se sim:"] --> Mostrar_["Mostrar."]
```

```mermaid
graph TD
    Se_nao_["Se não:"] --> Esconder_["Esconder."]
```

<a id="caso-todo"></a>
## CASO TODO

Observe:

```javascript
case "todo":
```

Agora fazemos o contrário.

Se NÃO possuir:

```mermaid
graph TD
    ___["```"] --> Mostrar_["Mostrar."]
```

```mermaid
graph TD
    Se_possuir_["Se possuir:"] --> Esconder_["Esconder."]
```

<a id="como-um-desenvolvedor-senior-enxerga-essas-funcoes"></a>
## COMO UM DESENVOLVEDOR SÊNIOR ENXERGA ESSAS FUNÇÕES

```mermaid
graph TD
    toggleForms__["toggleForms()"] --> Controla_estado_visual_["Controla estado visual."]
```

```mermaid
graph TD
    updateTodo__["updateTodo()"] --> Atualiza_conteudo_["Atualiza conteúdo."]
```

```mermaid
graph TD
    getSearchTodos__["getSearchTodos()"] --> Controla_pesquisa_["Controla pesquisa."]
```

```mermaid
graph TD
    filterTodos__["filterTodos()"] --> Controla_visualizacao_["Controla visualização."]
```

Perceba algo importante.

Nenhuma delas cria tarefas.

Cada uma tem responsabilidade única.

Isso é uma boa prática.

<a id="resumo-da-parte-8"></a>
## RESUMO DA PARTE 8

- toggle alterna classes
- toggleForms controla interface
- querySelectorAll captura vários elementos
- forEach percorre coleções
- updateTodo atualiza tarefas
- getSearchTodos faz pesquisa
- includes verifica texto
- filterTodos filtra tarefas

<a id="checklist"></a>
## CHECKLIST

□ Entendi toggle □ Entendi querySelectorAll □ Entendi forEach □ Entendi updateTodo □ Entendi pesquisa □ Entendi includes □ Entendi switch □ Entendi filtro por classe

<a id="o-que-aprenderemos-na-proxima-parte"></a>
## O QUE APRENDEREMOS NA PRÓXIMA PARTE

Agora vamos entrar na área mais importante do JavaScript:

```javascript
// eventos
```

Vamos entender:

- addEventListener
- submit
- click
- keyup
- change
- preventDefault
- Event Delegation
- Como a aplicação realmente responde ao usuário


---

<a id="parte-9-javascript-eventos-e-event-delegation"></a>
# Parte 9 — JAVASCRIPT — EVENTOS E EVENT DELEGATION

<a id="como-o-javascript-sabe-que-o-usuario-clicou"></a>
## COMO O JAVASCRIPT SABE QUE O USUÁRIO CLICOU?

Ou: Como ele sabe que alguém digitou? Ou: Como ele sabe que alguém selecionou um filtro?

Resposta: EVENTOS

<a id="o-que-e-um-evento"></a>
## O QUE É UM EVENTO?

Evento é qualquer ação realizada pelo usuário ou pelo navegador.

Exemplos:

```mermaid
graph TD
    Clique["Clique"] --> Evento["Evento"]
```

```mermaid
graph TD
    Digitar["Digitar"] --> Evento["Evento"]
```

```mermaid
graph TD
    Enviar_formulario["Enviar formulário"] --> Evento["Evento"]
```

```mermaid
graph TD
    Alterar_select["Alterar select"] --> Evento["Evento"]
```

<a id="como-o-javascript-escuta-eventos"></a>
## COMO O JAVASCRIPT ESCUTA EVENTOS?

Através de:

```javascript
addEventListener()
```

Tradução: "Adicionar observador de eventos"

Pense assim:

```mermaid
graph TD
    HTML["HTML"] --> Usuario_interage["Usuário interage"]
    Usuario_interage["Usuário interage"] --> Evento_acontece["Evento acontece"]
    Evento_acontece["Evento acontece"] --> JavaScript_escuta["JavaScript escuta"]
    JavaScript_escuta["JavaScript escuta"] --> Executa_codigo["Executa código"]
```

<a id="primeiro-evento-do-projeto"></a>
## PRIMEIRO EVENTO DO PROJETO

Observe:

```javascript
todoForm.addEventListener(
 "submit",
 (e) => {
 });
```

<a id="quem-esta-escutando"></a>
## QUEM ESTÁ ESCUTANDO?

Observe:

```javascript
todoForm
```

Lembra?

```javascript
const todoForm =
document.querySelector(
 "#todo-form"
);
```

Ou seja: Estamos observando o formulário.

<a id="qual-evento"></a>
## QUAL EVENTO?

Observe:

```javascript
"submit"
```

Submit significa: Envio de formulário.

Quando acontece?

Usuário clica: Adicionar

Ou pressiona: ENTER

Resultado: Evento submit.

<a id="o-parametro-e"></a>
## O PARÂMETRO E

Observe:

```javascript
(e)
```

E significa: Event

Objeto de evento.

Ele contém informações sobre o que aconteceu.

<a id="preventdefault"></a>
## PREVENTDEFAULT

Observe:

```javascript
e.preventDefault();
```

Essa linha é extremamente importante.

<a id="o-que-aconteceria-sem-ela"></a>
## O QUE ACONTECERIA SEM ELA?

Por padrão:

```mermaid
graph TD
    Quando_um_formulario_e_enviado["Quando um formulário é enviado"] --> A_pagina_recarrega_["A página recarrega."]
```

Isso destruiria toda experiência da aplicação.

Usuário digita:

```mermaid
graph TD
    Estudar_React["Estudar React"] --> Clica_adicionar["Clica adicionar"]
    Clica_adicionar["Clica adicionar"] --> Pagina_recarrega["Página recarrega"]
    Pagina_recarrega["Página recarrega"] --> Problema["Problema"]
```

<a id="o-que-preventdefault-faz"></a>
## O QUE PREVENTDEFAULT FAZ?

Impede o comportamento padrão.

Resultado:

```mermaid
graph TD
    Formulario_continua_funcionando["Formulário continua funcionando"] --> Mas_a_pagina_nao_recarrega_["Mas a página não recarrega."]
```

Excelente prática.

<a id="lendo-o-input"></a>
## LENDO O INPUT

Observe:

```javascript
const inputValue =
todoInput.value;
```

Lembra?

```javascript
todoInput
```

aponta para:

```html
<input id="todo-input">
```

A propriedade:

```javascript
.value
```

contém o texto digitado.

Exemplo: Usuário digita:

```text
Estudar React
```

Resultado: inputValue "Estudar React"

```mermaid
graph TD
    ___["```"] --> ___javascript["```javascript"]
```

<a id="validacao"></a>
## VALIDAÇÃO

Observe:

```javascript
if (inputValue) {
```

Pergunta: Existe algum texto?

```mermaid
graph TD
    Sim["Sim"] --> Criar_tarefa_["Criar tarefa."]
```

```mermaid
graph TD
    Nao["Não"] --> Ignorar_["Ignorar."]
```

Isso evita tarefas vazias.

<a id="chamando-savetodo"></a>
## CHAMANDO SAVETODO

Observe:

```javascript
saveTodo(
 inputValue
);
```

Agora a função estudada anteriormente é executada.

Fluxo completo:

```mermaid
graph TD
    Usuario["Usuário"] --> Submit["Submit"]
    Submit["Submit"] --> addEventListener["addEventListener"]
    addEventListener["addEventListener"] --> saveTodo["saveTodo"]
    saveTodo["saveTodo"] --> Nova_tarefa["Nova tarefa"]
```

<a id="o-evento-mais-interessante"></a>
## O EVENTO MAIS INTERESSANTE

Observe:

```javascript
document.addEventListener(
 "click",
 (e) => {
 });
```

Essa é uma técnica profissional.

<a id="por-que-nao-fazer-isso"></a>
## POR QUE NÃO FAZER ISSO?

```javascript
doneBtn.addEventListener(...)
editBtn.addEventListener(...)
deleteBtn.addEventListener(...)
```

Porque esses botões ainda não existem quando a página carrega.

Lembre: Eles são criados dinamicamente.

<a id="a-solucao"></a>
## A SOLUÇÃO

Escutar o documento inteiro.

Resultado: Qualquer clique passa por aqui.

Isso se chama: EVENT DELEGATION

<a id="o-que-e-event-delegation"></a>
## O QUE É EVENT DELEGATION?

Tradução: Delegação de eventos.

```mermaid
graph TD
    Em_vez_de_colocar_eventos_em_cada_botao["Em vez de colocar eventos em cada botão"] --> Colocamos_um_unico_evento_no_pai_["Colocamos um único evento no pai."]
```

Neste caso:

```javascript
document
```

<a id="capturando-o-elemento-clicado"></a>
## CAPTURANDO O ELEMENTO CLICADO

Observe:

```javascript
const targetEl =
e.target;
```

```mermaid
graph TD
    target["target"] --> Alvo["Alvo"]
```

Significa: Qual elemento foi clicado?

Exemplo: Usuário clica:



Resultado:

```javascript
targetEl
```

aponta para esse botão.

<a id="encontrando-a-tarefa"></a>
## ENCONTRANDO A TAREFA

Observe:

```javascript
const parentEl =
targetEl.closest("div");
```

```mermaid
graph TD
    closest["closest"] --> Elemento_pai_mais_proximo_["Elemento pai mais próximo."]
```

Resultado: O sistema encontra:

```html
<div class="todo">
```

Ou seja: A tarefa relacionada ao clique.

<a id="capturando-o-texto"></a>
## CAPTURANDO O TEXTO

Observe:

```javascript
todoTitle =
parentEl
.querySelector("h3")
.innerText;
```

Resultado: Obtém o texto da tarefa.

Exemplo:

```text
Estudar React
```

<a id="concluir-tarefa"></a>
## CONCLUIR TAREFA

Observe:

```javascript
if (
 targetEl.classList.contains(
   "finish-todo"
 )
)
```

Pergunta: O clique aconteceu em um botão concluir?

Se sim: Executa.

<a id="toggle-da-classe-done"></a>
## TOGGLE DA CLASSE DONE

Observe:

```javascript
parentEl.classList.toggle(
 "done"
);
```

Lembra? CSS:

```css
.done
```

Resultado: Visual muda.

Usuário vê: Tarefa concluída.

<a id="local-storage"></a>
## LOCAL STORAGE

Observe:

```javascript
updateTodosStatusLocalStorage(
 todoTitle
);
```

Agora não basta mudar a tela.

Também precisamos salvar.

<a id="remover-tarefa"></a>
## REMOVER TAREFA

Observe:

```javascript
if (
 targetEl.classList.contains(
  "remove-todo"
 )
)
```

Pergunta: Clique foi no botão remover?

Se sim:

```javascript
parentEl.remove();
```

Resultado: Elemento removido do DOM.

Visualmente: Tarefa desaparece.

<a id="atualizando-storage"></a>
## ATUALIZANDO STORAGE

Observe:

```javascript
removeTodoLocalStorage(
 todoTitle
);
```

Remove também dos dados salvos.

<a id="editar-tarefa"></a>
## EDITAR TAREFA

Observe:

```javascript
if (
 targetEl.classList.contains(
  "edit-todo"
 )
)
```

Pergunta: Clique foi no botão editar?

Se sim: Entramos em modo edição.

<a id="alternando-formularios"></a>
## ALTERNANDO FORMULÁRIOS

Observe:

```javascript
toggleForms();
```

Resultado:

```mermaid
graph TD
    Formulario_de_criacao_desaparece_["Formulário de criação desaparece."] --> Formulario_de_edicao_aparece_["Formulário de edição aparece."]
```

<a id="preenchendo-o-input"></a>
## PREENCHENDO O INPUT

Observe:

```javascript
editInput.value =
todoTitle;
```

Antes:

```text
[]
```

Depois:

```text
[Estudar React]
```

Pronto para editar.

<a id="guardando-o-texto-original"></a>
## GUARDANDO O TEXTO ORIGINAL

Observe:

```javascript
oldInputValue =
todoTitle;
```

Isso é extremamente importante.

Porque depois precisamos saber: Qual tarefa atualizar.

<a id="botao-cancelar"></a>
## BOTÃO CANCELAR

Observe:

```javascript
cancelEditBtn
.addEventListener(
 "click",
 (e) => {
 });
```

Ao clicar:

```javascript
e.preventDefault();
```

toggleForms();

```mermaid
graph TD
    ___["```"] --> Evita_comportamento_padrao_["Evita comportamento padrão."]
    Evita_comportamento_padrao_["Evita comportamento padrão."] --> Executa_["Executa:"]
    ___["```"] --> Volta_para_modo_normal_["Volta para modo normal."]
```

<a id="formulario-de-edicao"></a>
## FORMULÁRIO DE EDIÇÃO

Observe:

```javascript
editForm.addEventListener(
 "submit",
 (e) => {
 });
```

Fluxo:

```mermaid
graph TD
    Usuario_edita["Usuário edita"] --> Submit["Submit"]
    Submit["Submit"] --> updateTodo__["updateTodo()"]
    updateTodo__["updateTodo()"] --> DOM_atualizado["DOM atualizado"]
    DOM_atualizado["DOM atualizado"] --> Local_Storage_atualizado["Local Storage atualizado"]
```

<a id="evento-keyup"></a>
## EVENTO KEYUP

Observe:

```javascript
searchInput.addEventListener(
 "keyup",
 (e) => {
 });
```

keyup significa: Usuário soltou uma tecla.

Exemplo:

```mermaid
graph TD
    R["R"] --> Evento["Evento"]
```

```mermaid
graph TD
    RE["RE"] --> Evento["Evento"]
```

```mermaid
graph TD
    REA["REA"] --> Evento["Evento"]
```

```mermaid
graph TD
    REAC["REAC"] --> Evento["Evento"]
```

```mermaid
graph TD
    REACT["REACT"] --> Evento["Evento"]
```

<a id="pesquisa-em-tempo-real"></a>
## PESQUISA EM TEMPO REAL

Observe:

```javascript
getSearchTodos(
 search
);
```

A cada tecla: O filtro é executado.

Resultado: Pesquisa instantânea.

<a id="botao-limpar"></a>
## BOTÃO LIMPAR

Observe:

```javascript
eraseBtn.addEventListener(
 "click",
 (e) => {
 });
```

Primeiro:

```javascript
searchInput.value = "";
```

Limpa o campo.

Depois:

```javascript
searchInput.dispatchEvent(
 new Event("keyup")
);
```

Essa linha é fantástica.

Ela simula um evento keyup.

Resultado: A pesquisa é atualizada automaticamente.

<a id="evento-change"></a>
## EVENTO CHANGE

Observe:

```javascript
filterBtn.addEventListener(
 "change",
 (e) => {
 });
```

Change significa: Valor alterado.

Exemplo:

```mermaid
graph TD
    Todos["Todos"] --> Feitos["Feitos"]
```

Evento dispara.

<a id="executando-filtro"></a>
## EXECUTANDO FILTRO

Observe:

```javascript
filterTodos(
 filterValue
);
```

Agora a lista é filtrada.

<a id="event-delegation-o-conceito-mais-importante"></a>
## EVENT DELEGATION — O CONCEITO MAIS IMPORTANTE

Sem Event Delegation:

```mermaid
graph TD
    _100_tarefas["100 tarefas"] --> _300_botoes["300 botões"]
    _300_botoes["300 botões"] --> _300_eventos["300 eventos"]
```

Com Event Delegation:

```mermaid
graph TD
    _100_tarefas["100 tarefas"] --> _300_botoes["300 botões"]
    _300_botoes["300 botões"] --> _1_evento["1 evento"]
```

Muito mais eficiente.

Por isso essa técnica é tão valorizada.

<a id="como-um-desenvolvedor-senior-enxerga-essa-parte"></a>
## COMO UM DESENVOLVEDOR SÊNIOR ENXERGA ESSA PARTE

Ele pensa: "Essa é a camada de interação do usuário."

Tudo passa por eventos:

```mermaid
graph TD
    Clique["Clique"] --> Digitacao["Digitação"]
    Digitacao["Digitação"] --> Submit["Submit"]
    Submit["Submit"] --> Mudanca_de_filtro["Mudança de filtro"]
    Mudanca_de_filtro["Mudança de filtro"] --> Atualizacao_da_interface["Atualização da interface"]
```

<a id="resumo-da-parte-9"></a>
## RESUMO DA PARTE 9

- addEventListener escuta eventos
- submit envia formulário
- preventDefault impede recarregar
- click detecta cliques
- keyup detecta digitação
- change detecta alterações
- Event Delegation otimiza eventos
- target identifica o elemento clicado

<a id="checklist"></a>
## CHECKLIST

□ Entendi addEventListener □ Entendi preventDefault □ Entendi submit □ Entendi click □ Entendi keyup □ Entendi change □ Entendi Event Delegation □ Entendi target

<a id="o-que-aprenderemos-na-proxima-parte"></a>
## O QUE APRENDEREMOS NA PRÓXIMA PARTE

Agora entraremos na última grande área do projeto:

```javascript
// local storage
```

Vamos entender:

- localStorage
- JSON
- Persistência
- Salvamento
- Atualização
- Remoção
- Carregamento inicial
- Como os dados sobrevivem após fechar o navegador


---

<a id="parte-10-javascript-local-storage-e-persistencia-de-dados"></a>
# Parte 10 — JAVASCRIPT — LOCAL STORAGE E PERSISTÊNCIA DE DADOS

<a id="o-que-aconteceria-sem-local-storage"></a>
## O QUE ACONTECERIA SEM LOCAL STORAGE?

Imagine: Usuário cria:

- Estudar React
- Fazer exercícios
- Atualizar GitHub

Tudo funciona.

Mas então: Usuário fecha o navegador.

Ao abrir novamente: Todas as tarefas desaparecem.

Problema.

<a id="o-que-o-local-storage-resolve"></a>
## O QUE O LOCAL STORAGE RESOLVE?

Ele permite armazenar dados no navegador.

Resultado:

```mermaid
graph TD
    Fechar_navegador["Fechar navegador"] --> Abrir_navegador["Abrir navegador"]
    Abrir_navegador["Abrir navegador"] --> Dados_continuam_existindo["Dados continuam existindo"]
```

<a id="o-que-e-local-storage"></a>
## O QUE É LOCAL STORAGE?

Local Storage é uma área de armazenamento do navegador.

Pense assim:

```mermaid
graph TD
    Aplicacao["Aplicação"] --> Local_Storage["Local Storage"]
    Local_Storage["Local Storage"] --> Disco_do_computador["Disco do computador"]
```

Os dados ficam salvos localmente.

<a id="como-abrir-o-local-storage"></a>
## COMO ABRIR O LOCAL STORAGE

No Chrome:

```mermaid
graph TD
    F12["F12"] --> Application["Application"]
    Application["Application"] --> Local_Storage["Local Storage"]
    Local_Storage["Local Storage"] --> Seu_site["Seu site"]
```

Você verá algo parecido com:

```json
[
  {
    "text":"Estudar React",
    "done":false
  }
]
```

<a id="primeira-funcao"></a>
## PRIMEIRA FUNÇÃO

Observe:

```javascript
const getTodosLocalStorage =
() => {
 const todos =
 JSON.parse(
   localStorage.getItem(
     "todos"
   )
 ) || [];
 return todos;
};
```

Essa é uma das funções mais importantes.

<a id="localstoragegetitem"></a>
## LOCALSTORAGE.GETITEM

Observe:

```javascript
localStorage.getItem(
 "todos"
)
```

Tradução: "Busque os dados armazenados com a chave todos."

Pense:

```mermaid
graph TD
    ___["```"] --> Grande_gaveta["Grande gaveta"]
```



```mermaid
graph TD
    ___["```"] --> Nome_da_gaveta["Nome da gaveta"]
```

<a id="problema"></a>
## PROBLEMA

O Local Storage salva apenas texto.

Ele não salva:

```javascript
[]
```

Ele não salva:

```javascript
{}
```

Ele salva:

```javascript
"texto"
```

Por isso precisamos converter.

<a id="jsonparse"></a>
## JSON.PARSE

Observe:

```javascript
JSON.parse(...)
```

Tradução: Transforme texto em objeto JavaScript.

Exemplo: Antes:

```javascript
'[{"text":"React"}]'
```

Depois:

```javascript
[
 {
   text:"React"
 }
]
```

Agora podemos trabalhar normalmente.

<a id="operador"></a>
## OPERADOR ||

```text
Observe:
```javascript
|| []
```
```

Pergunta: E se não existir nada salvo?

Sem isso: Erro.

Com isso: Retorna:

```javascript
[]
```

Array vazio.

Excelente prática.

<a id="loadtodos"></a>
## LOADTODOS

Observe:

```javascript
const loadTodos = () => {
```

Essa função é responsável por: Carregar tarefas salvas.

<a id="primeira-linha"></a>
## PRIMEIRA LINHA

Observe:

```javascript
const todos =
getTodosLocalStorage();
```

Agora recebemos: Todas as tarefas salvas.

Exemplo:

```javascript
[
 {
   text:
   "Estudar React",
   done:false
 },
 {
   text:
   "GitHub",
   done:true
 }
]
```

<a id="foreach"></a>
## FOREACH

Observe:

```javascript
todos.forEach(
 (todo) => {
```

Vamos percorrer cada tarefa.

Uma por vez.

<a id="chamando-savetodo"></a>
## CHAMANDO SAVETODO

Observe:

```javascript
saveTodo(
 todo.text,
 todo.done,
 0
);
```

Essa linha é genial.

Por quê? Porque reaproveita uma função já existente.

```javascript
saveTodo()
```

```mermaid
graph TD
    Em_vez_de_criar_outra_logica_["Em vez de criar outra lógica:"] --> Utiliza_["Utiliza:"]
```

<a id="o-terceiro-parametro"></a>
## O TERCEIRO PARÂMETRO

Observe:

```javascript
0
```

Lembra?

```javascript
save = 1
```

Significa: Salvar novamente.

Mas agora estamos carregando.

Não queremos salvar de novo.

Por isso:

```javascript
save = 0
```

Evita duplicações.

<a id="salvando-uma-tarefa"></a>
## SALVANDO UMA TAREFA

Observe:

```javascript
const saveTodoLocalStorage =
(todo) => {
```

Essa função recebe:

```javascript
{
 text,
 done
}
```

Exemplo:

```javascript
{
 text:
 "Estudar React",
 done:false
}
```

<a id="buscando-tarefas-existentes"></a>
## BUSCANDO TAREFAS EXISTENTES

Observe:

```javascript
const todos =
getTodosLocalStorage();
```

Primeiro: Buscamos o que já existe.

<a id="push"></a>
## PUSH

Observe:

```javascript
todos.push(todo);
```

Push significa: Adicionar ao final.

Antes:

```javascript
[
 React
]
```

Depois:

```javascript
[
 React,
 GitHub
]
```

<a id="jsonstringify"></a>
## JSON.STRINGIFY

Observe:

```javascript
JSON.stringify(
 todos
)
```

Agora fazemos o contrário.

```mermaid
graph TD
    Objeto_JavaScript["Objeto JavaScript"] --> Texto_JSON["Texto JSON"]
```

Exemplo: Antes:

```javascript
[
 {
   text:"React"
 }
]
```

Depois:

```javascript
'[{"text":"React"}]'
```

Agora o navegador consegue salvar.

<a id="setitem"></a>
## SETITEM

Observe:

```javascript
localStorage.setItem(
 "todos",
 JSON.stringify(todos)
);
```

Tradução: Salve esses dados na chave:

```javascript
todos
```

Resultado: Persistência.

<a id="removendo-tarefas"></a>
## REMOVENDO TAREFAS

Observe:

```javascript
const removeTodoLocalStorage =
(todoText) => {
```

Objetivo: Excluir tarefa salva.

<a id="filter"></a>
## FILTER

Observe:

```javascript
const filteredTodos =
todos.filter(
 (todo) =>
  todo.text !== todoText
);
```

Filter cria um novo array.

Mantendo apenas: Tarefas diferentes da removida.

Exemplo: Antes:

```javascript
React
GitHub
CSS
```

Remover:

```javascript
GitHub
```

Depois:

```javascript
React
CSS
```

<a id="salvando-novamente"></a>
## SALVANDO NOVAMENTE

Observe:

```javascript
localStorage.setItem(...)
```

Agora os dados antigos são substituídos.

<a id="atualizando-status"></a>
## ATUALIZANDO STATUS

Observe:

```javascript
const
updateTodosStatusLocalStorage
=
(todoText) => {
```

Objetivo: Atualizar:

```javascript
done
```

<a id="map"></a>
## MAP

Observe:

```javascript
todos.map(...)
```

Map percorre todos os elementos.

<a id="comparacao"></a>
## COMPARAÇÃO

Observe:

```javascript
todo.text === todoText
```

Encontramos a tarefa correta.

<a id="toggle"></a>
## TOGGLE

Observe:

```javascript
todo.done =
!todo.done
```

O operador:

```javascript
!
```

inverte valores.

Antes:

```javascript
false
```

Depois:

```javascript
true
```

Antes:

```javascript
true
```

Depois:

```javascript
false
```

Perfeito para concluir e desfazer conclusão.

<a id="atualizando-texto"></a>
## ATUALIZANDO TEXTO

Observe:

```javascript
const updateTodoLocalStorage =
(
 oldText,
 newText
)
```

Objetivo: Editar tarefa.

Exemplo: Antes:

```javascript
Estudar JavaScript
```

Depois:

```javascript
Estudar React
```

<a id="comparacao"></a>
## COMPARAÇÃO

Observe:

```javascript
todo.text === oldText
```

Encontramos a tarefa correta.

<a id="atualizacao"></a>
## ATUALIZAÇÃO

Observe:

```javascript
todo.text =
newText
```

Resultado: Dados atualizados.

<a id="a-ultima-linha-do-projeto"></a>
## A ÚLTIMA LINHA DO PROJETO

Observe:

```javascript
loadTodos();
```

Essa linha parece simples.

Mas ela é extremamente importante.

<a id="o-que-acontece-quando-a-pagina-abre"></a>
## O QUE ACONTECE QUANDO A PÁGINA ABRE?

```mermaid
graph TD
    HTML_carregado["HTML carregado"] --> JavaScript_carregado["JavaScript carregado"]
    JavaScript_carregado["JavaScript carregado"] --> loadTodos__["loadTodos()"]
    loadTodos__["loadTodos()"] --> Busca_Local_Storage["Busca Local Storage"]
    Busca_Local_Storage["Busca Local Storage"] --> Recria_tarefas["Recria tarefas"]
    Recria_tarefas["Recria tarefas"] --> DOM_atualizado["DOM atualizado"]
    DOM_atualizado["DOM atualizado"] --> Usuario_ve_tarefas["Usuário vê tarefas"]
```

Sem essa linha: Nada seria carregado.

O Local Storage teria dados.

Mas a tela continuaria vazia.

<a id="fluxo-completo-da-aplicacao"></a>
## FLUXO COMPLETO DA APLICAÇÃO

Agora conseguimos enxergar o sistema inteiro.

CRIAR TAREFA

```mermaid
graph TD
    Usuario["Usuário"] --> Submit["Submit"]
    Submit["Submit"] --> saveTodo__["saveTodo()"]
    saveTodo__["saveTodo()"] --> DOM_atualizado["DOM atualizado"]
    DOM_atualizado["DOM atualizado"] --> saveTodoLocalStorage__["saveTodoLocalStorage()"]
    saveTodoLocalStorage__["saveTodoLocalStorage()"] --> Persistencia["Persistência"]
```

EDITAR TAREFA

```mermaid
graph TD
    Usuario["Usuário"] --> Editar["Editar"]
    Editar["Editar"] --> updateTodo__["updateTodo()"]
    updateTodo__["updateTodo()"] --> DOM_atualizado["DOM atualizado"]
    DOM_atualizado["DOM atualizado"] --> updateTodoLocalStorage__["updateTodoLocalStorage()"]
    updateTodoLocalStorage__["updateTodoLocalStorage()"] --> Persistencia["Persistência"]
```

CONCLUIR TAREFA

```mermaid
graph TD
    Usuario["Usuário"] --> Clique["Clique"]
    Clique["Clique"] --> classList_toggle__done__["classList.toggle("done")"]
    classList_toggle__done__["classList.toggle("done")"] --> CSS_muda_visual["CSS muda visual"]
    CSS_muda_visual["CSS muda visual"] --> updateTodosStatusLocalStorage__["updateTodosStatusLocalStorage()"]
    updateTodosStatusLocalStorage__["updateTodosStatusLocalStorage()"] --> Persistencia["Persistência"]
```

EXCLUIR TAREFA

```mermaid
graph TD
    Usuario["Usuário"] --> Clique["Clique"]
    Clique["Clique"] --> remove__["remove()"]
    remove__["remove()"] --> DOM_atualizado["DOM atualizado"]
    DOM_atualizado["DOM atualizado"] --> removeTodoLocalStorage__["removeTodoLocalStorage()"]
    removeTodoLocalStorage__["removeTodoLocalStorage()"] --> Persistencia["Persistência"]
```

<a id="como-um-desenvolvedor-senior-enxerga-o-local-storage"></a>
## COMO UM DESENVOLVEDOR SÊNIOR ENXERGA O LOCAL STORAGE

Ele não pensa: "Salvar dados."

Ele pensa: "Camada de persistência."

Porque os dados sobrevivem:

- Refresh
- Fechamento do navegador
- Reinício da aplicação

<a id="resumo-da-parte-10"></a>
## RESUMO DA PARTE 10

- Local Storage salva dados
- getItem recupera
- setItem salva
- JSON.parse converte texto para objeto
- JSON.stringify converte objeto para texto
- filter remove elementos
- map atualiza elementos
- loadTodos recria a interface

<a id="checklist"></a>
## CHECKLIST

□ Entendi Local Storage □ Entendi getItem □ Entendi setItem □ Entendi JSON.parse □ Entendi JSON.stringify □ Entendi filter □ Entendi map □ Entendi loadTodos □ Entendi persistência

<a id="o-que-aprenderemos-na-proxima-parte"></a>
## O QUE APRENDEREMOS NA PRÓXIMA PARTE

Agora vamos sair da análise linha por linha e entrar na visão profissional. Vamos estudar:

- Como um desenvolvedor experiente lê esse projeto
- O que está muito bom
- O que poderia melhorar
- Boas práticas
- Possíveis refatorações
- Como transformar esse projeto em item de portfólio
- Como explicar esse projeto em uma entrevista


---

<a id="parte-11-visao-de-desenvolvedor-senior"></a>
# Parte 11 — VISÃO DE DESENVOLVEDOR SÊNIOR

Até aqui você analisou o projeto como estudante. Agora vamos analisá-lo como um desenvolvedor experiente.

<a id="a-primeira-coisa-que-um-senior-faz"></a>
## A PRIMEIRA COISA QUE UM SÊNIOR FAZ

Ele não abre o código. Primeiro ele usa a aplicação.

Ele pergunta:

- O sistema funciona?
- Os fluxos fazem sentido?
- O usuário consegue utilizá-lo?
- Existem erros aparentes?

No seu projeto a resposta é: SIM.

Você possui um CRUD funcional.

<a id="o-que-e-crud"></a>
## O QUE É CRUD?

CRUD é um dos conceitos mais importantes do desenvolvimento.

```mermaid
graph TD
    Create["Create"] --> Criar["Criar"]
```

```mermaid
graph TD
    Read["Read"] --> Ler["Ler"]
```

```mermaid
graph TD
    Update["Update"] --> Atualizar["Atualizar"]
```

```mermaid
graph TD
    Delete["Delete"] --> Excluir["Excluir"]
```

Seu projeto possui os quatro.

CREATE

```javascript
saveTodo()
```

READ

```javascript
loadTodos()
```

UPDATE

```javascript
updateTodo()
```

DELETE

```javascript
removeTodoLocalStorage()
```

e

```javascript
parentEl.remove()
```

Isso já transforma o projeto em algo muito mais relevante para portfólio do que uma simples calculadora.

<a id="o-que-esta-muito-bom"></a>
## O QUE ESTÁ MUITO BOM

Vamos analisar os pontos fortes.

<a id="1-responsabilidades-separadas"></a>
## 1. RESPONSABILIDADES SEPARADAS

Observe:

```mermaid
graph TD
    ___["```"] --> Criar_tarefa["Criar tarefa"]
```



```mermaid
graph TD
    ___["```"] --> Editar_tarefa["Editar tarefa"]
```



```mermaid
graph TD
    ___["```"] --> Filtrar["Filtrar"]
```



```mermaid
graph TD
    ___["```"] --> Pesquisar["Pesquisar"]
```

Cada função possui uma responsabilidade específica.

Isso é uma excelente prática.

<a id="por-que-isso-e-importante"></a>
## POR QUE ISSO É IMPORTANTE?

Imagine uma única função com: 500 linhas.

Criar Editar Pesquisar Filtrar Salvar Excluir

Seria um pesadelo para manutenção.

Seu projeto evita isso.

<a id="2-event-delegation"></a>
## 2. EVENT DELEGATION

Observe:

```javascript
document.addEventListener(
 "click",
 ...
)
```

Essa técnica é profissional.

Muitos iniciantes fariam:

```javascript
button1.addEventListener()
button2.addEventListener()
button3.addEventListener()
button4.addEventListener()
```

Você possui apenas: Um evento.

Mais eficiente.

Mais escalável.

<a id="3-uso-do-local-storage"></a>
## 3. USO DO LOCAL STORAGE

Muitos projetos iniciantes ignoram persistência.

O seu projeto não.

Ele salva:

- Título
- Status
- Edição
- Exclusão

Resultado: Experiência mais próxima de uma aplicação real.

<a id="4-reaproveitamento-de-codigo"></a>
## 4. REAPROVEITAMENTO DE CÓDIGO

Observe:

```javascript
saveTodo()
```

Ela é utilizada para: Criar novas tarefas.

Mas também para: Recriar tarefas vindas do Local Storage.

Excelente reaproveitamento.

<a id="5-boa-utilizacao-do-css"></a>
## 5. BOA UTILIZAÇÃO DO CSS

Observe:

```javascript
classList.toggle("done")
```

O JavaScript não altera:

- Cor
- Fonte
- Layout

Ele apenas altera estado.

Quem cuida da aparência é: CSS.

Essa separação é uma ótima prática.

<a id="o-que-eu-melhoraria"></a>
## O QUE EU MELHORARIA?

Agora vamos pensar como um desenvolvedor experiente.

Não porque está errado. Mas porque sempre existe espaço para evolução.

<a id="melhoria-1"></a>
## MELHORIA 1

#### IDs ÚNICOS

Hoje a aplicação identifica tarefas pelo texto.

Exemplo:

```javascript
"Estudar React"
```

Problema: E se existirem duas tarefas iguais?

Exemplo:

```text
Estudar React
Estudar React
```

Ao editar uma delas: O sistema pode alterar ambas.

<a id="solucao-profissional"></a>
## SOLUÇÃO PROFISSIONAL

Criar IDs.

Exemplo:

```javascript
{
 id: 1,
 text: "Estudar React",
 done: false
}
```

Agora cada tarefa é única.

<a id="melhoria-2"></a>
## MELHORIA 2

#### VALIDAÇÃO DE ESPAÇOS

Hoje:

```text
"      "
```

passa pela validação.

Porque existe texto.

Mas visualmente: Não existe conteúdo útil.

Melhoria:

```javascript
inputValue.trim()
```

Remove espaços extras.

Muito comum em projetos profissionais.

<a id="melhoria-3"></a>
## MELHORIA 3

#### IMPEDIR DUPLICIDADE

Hoje o usuário pode criar:

```text
React
React
React
React
```

Isso pode ser aceitável.

Mas em alguns sistemas não é.

Uma possível melhoria: Verificar existência antes de salvar.

<a id="melhoria-4"></a>
## MELHORIA 4

#### MENSAGENS AO USUÁRIO

Hoje:

```mermaid
graph TD
    Ao_excluir["Ao excluir"] --> Tarefa_desaparece_["Tarefa desaparece."]
```

Mas não existe feedback.

Projetos profissionais costumam mostrar:

```text
Tarefa removida com sucesso
```

ou

```text
Tarefa atualizada
```

Melhora a experiência.

<a id="melhoria-5"></a>
## MELHORIA 5

#### CONFIRMAÇÃO DE EXCLUSÃO

Hoje:

```mermaid
graph TD
    Clique["Clique"] --> Remove["Remove"]
```

Problema: Clique acidental.

Melhoria:

```javascript
confirm(
 "Deseja remover?"
)
```

Muito comum.

<a id="como-eu-organizaria-esse-projeto"></a>
## COMO EU ORGANIZARIA ESSE PROJETO?

Hoje:

```text
index.html
styles.css
scripts.js
```

Perfeito para aprendizado.

Mas em um projeto maior eu faria:

```text
src/
├── css
│   └── styles.css
├── js
│   ├── storage.js
│   ├── todo.js
│   ├── filters.js
│   └── app.js
├── img
└── index.html
```

Mais organizado.

Mais escalável.

<a id="o-que-esse-projeto-ensina"></a>
## O QUE ESSE PROJETO ENSINA?

Muito mais do que parece.

Ele ensina:

- DOM
- Eventos
- CRUD
- Local Storage
- Manipulação dinâmica
- Classes CSS
- Event Delegation
- Organização de funções

Na prática você estudou boa parte dos fundamentos necessários para React.

<a id="como-colocar-no-portfolio"></a>
## COMO COLOCAR NO PORTFÓLIO

Eu escreveria algo assim:

TODO AVANÇADO Aplicação desenvolvida com HTML, CSS e JavaScript puro para gerenciamento de tarefas. Funcionalidades:

- Criação de tarefas
- Edição
- Exclusão
- Pesquisa
- Filtros
- Persistência utilizando Local Storage

Conceitos utilizados:

- DOM Manipulation
- Event Delegation
- CRUD
- Local Storage
- Flexbox
- Responsividade

<a id="como-explicar-em-uma-entrevista"></a>
## COMO EXPLICAR EM UMA ENTREVISTA

Pergunta: "Me fale sobre um projeto seu."

Resposta: "Desenvolvi uma aplicação de gerenciamento de tarefas utilizando HTML, CSS e JavaScript puro. O projeto permite criar, editar, remover e concluir tarefas. Utilizei manipulação direta do DOM, Event Delegation para otimizar os eventos e Local Storage para persistência dos dados. Foi um projeto importante porque me ajudou a compreender profundamente como o JavaScript interage com o DOM antes de avançar para React."

Essa resposta já demonstra maturidade acima da maioria dos iniciantes.

<a id="o-que-um-recrutador-enxerga"></a>
## O QUE UM RECRUTADOR ENXERGA?

Ele não vê apenas: "Lista de tarefas."

Ele vê:

- CRUD
- JavaScript
- DOM
- Eventos
- Persistência
- Organização

Muito mais relevante.

<a id="resumo-da-parte-11"></a>
## RESUMO DA PARTE 11

- O projeto possui CRUD completo
- Possui Event Delegation
- Possui Local Storage
- Possui separação de responsabilidades
- Possui integração HTML + CSS + JS
- Pode ser melhorado com IDs
- Pode ser melhorado com validações
- É um bom projeto para portfólio

<a id="checklist"></a>
## CHECKLIST

□ Sei explicar o projeto □ Sei explicar CRUD □ Sei explicar Event Delegation □ Sei explicar Local Storage □ Sei explicar DOM □ Sei explicar os fluxos principais □ Consigo colocar esse projeto no GitHub □ Consigo colocar esse projeto no LinkedIn

<a id="o-que-aprenderemos-na-proxima-parte"></a>
## O QUE APRENDEREMOS NA PRÓXIMA PARTE

Agora vamos fazer algo extremamente interessante. Vamos pegar exatamente este projeto e responder: "Como esse mesmo sistema seria construído em React?" Você descobrirá que já conhece boa parte dos conceitos. A diferença está na forma de escrever.


---

<a id="parte-12-como-este-projeto-seria-construido-em-react"></a>
# Parte 12 — COMO ESTE PROJETO SERIA CONSTRUÍDO EM REACT

<a id="voce-ja-aprendeu-muito-mais-react-do-que-imagina"></a>
## VOCÊ JÁ APRENDEU MUITO MAIS REACT DO QUE IMAGINA

Muitos alunos acreditam: "Preciso esquecer JavaScript e aprender React."

Isso está errado.

React não substitui JavaScript.

React é JavaScript.

O que muda é: A forma de construir a interface.

<a id="o-problema-que-o-react-tenta-resolver"></a>
## O PROBLEMA QUE O REACT TENTA RESOLVER

Observe o seu projeto. Para criar uma tarefa você precisou:

```javascript
createElement("div")
createElement("h3")
createElement("button")
appendChild()
appendChild()
appendChild()
```

Perceba a quantidade de trabalho.

Você precisou construir toda a estrutura manualmente.

React surgiu justamente para resolver isso.

<a id="como-voce-faz-hoje"></a>
## COMO VOCÊ FAZ HOJE

Observe:

```javascript
const todo =
document.createElement("div");
const todoTitle =
document.createElement("h3");
todoTitle.innerText = text;
todo.appendChild(todoTitle);
```

Você constrói elemento por elemento.

<a id="como-o-react-faz"></a>
## COMO O REACT FAZ

Observe:

```jsx
<div className="todo">
  <h3>{text}</h3>
</div>
```

Pronto.

React cria toda estrutura para você.

<a id="a-primeira-grande-diferenca"></a>
## A PRIMEIRA GRANDE DIFERENÇA

No JavaScript puro: Você manipula o DOM diretamente.

Exemplo:

```javascript
appendChild()
remove()
innerText
```

No React: Você altera dados.

E o React atualiza a tela.

<a id="exemplo-pratico"></a>
## EXEMPLO PRÁTICO

Hoje:

```javascript
todoTitle.innerText =
"Estudar React";
```

React:

```jsx
<h3>{todo.text}</h3>
```

Mudou o dado?

React atualiza a tela sozinho.

<a id="o-conceito-mais-importante"></a>
## O CONCEITO MAIS IMPORTANTE

#### STATE

No seu projeto você possui:

```javascript
let oldInputValue;
```

Variáveis.

React possui:

```javascript
const [todos, setTodos]
=
useState([]);
```

Isso é chamado de: State.

<a id="o-que-e-state"></a>
## O QUE É STATE?

State é um dado que pertence ao componente.

```mermaid
graph TD
    Quando_muda_["Quando muda:"] --> A_interface_atualiza_["A interface atualiza."]
```

Automaticamente.

<a id="comparacao"></a>
## COMPARAÇÃO

JAVASCRIPT PURO

```javascript
todoList.appendChild(todo);
```

REACT

```javascript
setTodos([...todos, novoTodo]);
```

Perceba a diferença.

Você não mexe na tela.

Você mexe nos dados.

O React mexe na tela.

<a id="como-o-input-seria-feito"></a>
## COMO O INPUT SERIA FEITO

Hoje:

```javascript
const todoInput =
document.querySelector(
 "#todo-input"
);
```

React:

```jsx
const [text, setText]
=
useState("");
```

<a id="html"></a>
## HTML

Hoje:

```html
<input
 id="todo-input">
```

React:

```jsx
<input
 value={text}
 onChange={(e)=>
  setText(e.target.value)}
/>
```

Agora o input está conectado ao State.

<a id="o-evento-submit"></a>
## O EVENTO SUBMIT

Hoje:

```javascript
todoForm.addEventListener(
 "submit",
 ...
);
```

React:

```jsx
<form onSubmit={handleSubmit}>
```

Muito mais simples.

<a id="a-funcao-savetodo"></a>
## A FUNÇÃO SAVETODO

Hoje:

```javascript
saveTodo()
```

cria elementos.

React:

```javascript
setTodos([
 ...todos,
 novoTodo
]);
```

Perceba algo importante.

React não cria HTML manualmente.

Ele apenas altera dados.

<a id="como-a-lista-seria-exibida"></a>
## COMO A LISTA SERIA EXIBIDA

Hoje:

```javascript
createElement()
appendChild()
appendChild()
```

React:

```jsx
{
 todos.map(todo => (
  <TodoItem
    key={todo.id}
    todo={todo}
  />
 ))
}
```

Muito mais elegante.

<a id="o-que-e-um-componente"></a>
## O QUE É UM COMPONENTE?

No seu projeto temos: Uma tarefa.

Visualmente:

```html
<div class="todo">
```

React transformaria isso em:

```jsx
<TodoItem />
```

Isso é um componente.

<a id="componente-todoitem"></a>
## COMPONENTE TODOITEM

Exemplo:

```jsx
function TodoItem() {
 return (
  <div className="todo">
   ...
  </div>
 );
}
```

Agora cada tarefa é reutilizável.

<a id="o-que-acontece-com-o-css"></a>
## O QUE ACONTECE COM O CSS?

Praticamente nada muda.

Seu CSS atual continuaria funcionando.

Exemplo:

```css
.todo
```

Continua válido.

Exemplo:

```css
.done
```

Continua válido.

<a id="como-a-classe-done-funcionaria"></a>
## COMO A CLASSE DONE FUNCIONARIA

Hoje:

```javascript
classList.toggle(
 "done"
);
```

React:

```jsx
className={
 todo.done
 ? "todo done"
 : "todo"
}
```

Perceba.

O React decide qual classe aplicar.

Não precisamos manipular DOM.

<a id="o-local-storage"></a>
## O LOCAL STORAGE

Hoje:

```javascript
localStorage.setItem(...)
```

React continua utilizando:

```javascript
localStorage
```

Mas normalmente junto com:

```javascript
useEffect()
```

Exemplo:

```javascript
useEffect(() => {
 localStorage.setItem(
   "todos",
   JSON.stringify(todos)
 );
}, [todos]);
```

Sempre que:

```javascript
todos
```

```mermaid
graph TD
    mudar["mudar"] --> Salva_novamente_["Salva novamente."]
```

Muito elegante.

<a id="o-que-desaparece-no-react"></a>
## O QUE DESAPARECE NO REACT?

Grande parte destas operações:

```javascript
querySelector()
createElement()
appendChild()
innerHTML()
innerText()
```

Porque o React assume esse trabalho.

<a id="o-que-continua-existindo"></a>
## O QUE CONTINUA EXISTINDO?

Praticamente toda lógica.

Continua existindo:

- Eventos
- Arrays
- Objetos
- Filter
- Map
- Local Storage
- Condições
- Funções

<a id="algo-muito-importante"></a>
## ALGO MUITO IMPORTANTE

Observe: Hoje você usa:

```javascript
filter()
```

React também usa:

```javascript
filter()
```

Hoje você usa:

```javascript
map()
```

React também usa:

```javascript
map()
```

Hoje você usa:

```javascript
includes()
```

React também usa:

```javascript
includes()
```

Por isso eu digo: Você já está aprendendo React.

Só ainda não está usando a sintaxe React.

<a id="o-que-o-professor-de-react-espera-que-voce-ja-saiba"></a>
## O QUE O PROFESSOR DE REACT ESPERA QUE VOCÊ JÁ SAIBA

Quando React começar ele espera que você saiba:

- Variáveis
- Funções
- Eventos
- Arrays
- Objetos
- DOM
- Local Storage
- Filter
- Map
- Condicionais

Percebe?

Tudo isso existe neste projeto.

<a id="como-um-desenvolvedor-senior-enxerga-essa-transicao"></a>
## COMO UM DESENVOLVEDOR SÊNIOR ENXERGA ESSA TRANSIÇÃO

Ele pensa:

```mermaid
graph TD
    _Primeiro_aprendo_a_fazer_manualmente__[""Primeiro aprendo a fazer manualmente.""] --> Depois["Depois"]
    Depois["Depois"] --> Aprendo_uma_ferramenta_que_automatiza_o_trabalho_["Aprendo uma ferramenta que automatiza o trabalho."]
```

Isso é React.

<a id="o-que-voce-ganha-por-ter-feito-esse-projeto"></a>
## O QUE VOCÊ GANHA POR TER FEITO ESSE PROJETO

Muitos alunos começam React sem entender:

- DOM
- Eventos
- Manipulação
- Persistência

Resultado: Decoram.

Você está fazendo o caminho correto.

Primeiro: Entender o que acontece.

Depois: Aprender uma ferramenta que simplifica.

<a id="resumo-da-parte-12"></a>
## RESUMO DA PARTE 12

- React não substitui JavaScript
- React é JavaScript
- React evita manipulação manual do DOM
- State substitui muitas variáveis
- Componentes substituem estruturas repetidas
- CSS praticamente continua igual
- Local Storage continua existindo
- Arrays continuam existindo
- Filter continua existindo
- Map continua existindo

<a id="checklist"></a>
## CHECKLIST

□ Entendi o que React resolve □ Entendi State □ Entendi Componentes □ Entendi porque createElement desaparece □ Entendi porque appendChild desaparece □ Entendi como a lista seria renderizada □ Entendi que React continua usando JavaScript

<a id="conclusao-da-mentoria"></a>
## CONCLUSÃO DA MENTORIA

Você não estudou apenas um Todo App. Você estudou:

- Estrutura HTML
- CSS moderno
- Flexbox
- DOM
- Eventos
- Event Delegation
- CRUD
- Local Storage
- Persistência
- Organização de código
- Fluxo de aplicação
- Preparação para React

Ao concluir esta mentoria você possui uma visão muito mais profunda do projeto do que normalmente é ensinada em cursos. Você não apenas sabe reproduzir o código. Você entende:

- O que ele faz.
- Por que ele existe.
- Como ele funciona.
- Como evoluí-lo.

E isso é exatamente o que diferencia um programador que copia código de um desenvolvedor que entende sistemas.

