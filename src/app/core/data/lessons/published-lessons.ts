import { InjectionToken } from '@angular/core';

/**
 * Aulas publicadas: as que já têm conteúdo em `<curso>.lessons.ts`.
 *
 * É o índice leve usado no cálculo de progresso (o conteúdo completo só é
 * carregado ao abrir a aula). Ao publicar uma aula, acrescente o slug aqui;
 * o teste `lessons.data.spec.ts` garante que esta lista e o conteúdo
 * correspondem. Com o backend, viria de `GET /api/cursos/{curso}/aulas-publicadas`.
 */
export const PUBLISHED_LESSONS: Readonly<Record<string, readonly string[]>> = {
  'html-basico': [
    'como-a-web-funciona-navegador-servidor-e-url',
    'o-papel-do-html-do-css-e-do-javascript',
    'preparando-o-ambiente-editor-de-codigo-e-navegador',
    'seu-primeiro-arquivo-html',
    'tags-elementos-e-atributos',
    'doctype-html-head-e-body',
    'metadados-essenciais-charset-title-e-viewport',
    'comentarios-indentacao-e-boas-praticas',
    'validando-o-html',
    'titulos-e-hierarquia-de-conteudo',
    'paragrafos-quebras-de-linha-e-enfase',
    'links-caminhos-absolutos-e-relativos',
    'imagens-e-texto-alternativo',
    'organizando-arquivos-e-pastas-do-site',
    'listas-ordenadas-e-nao-ordenadas',
    'listas-aninhadas-e-de-definicao',
    'estrutura-de-tabelas',
    'cabecalhos-legendas-e-mesclagem-de-celulas',
    'quando-usar-listas-e-quando-usar-tabelas',
    'formularios-form-label-input-e-button',
    'tipos-de-campos-e-controles-de-selecao',
    'validacao-nativa-de-formularios',
    'estrutura-semantica-de-uma-pagina',
    'acessibilidade-basica-no-html',
  ],
  'html-intermediario': [
    'por-que-a-semantica-importa',
    'elementos-de-estrutura-header-nav-main-e-footer',
    'secoes-de-conteudo-section-article-e-aside',
    'elementos-de-texto-semanticos-time-mark-abbr-e-outros',
    'planejando-a-estrutura-de-uma-pagina',
  ],
  'html-avancado': [
    'principios-da-wcag',
    'navegacao-por-teclado-e-ordem-de-foco',
    'leitores-de-tela-e-a-arvore-de-acessibilidade',
    'roles-estados-e-propriedades-aria',
    'auditoria-de-acessibilidade-na-pratica',
  ],
  'css-basico': [
    'o-que-e-css-e-como-o-navegador-o-aplica',
    'sintaxe-seletores-propriedades-e-valores',
    'css-inline-interno-e-externo',
    'inspecionando-estilos-com-o-devtools',
    'seletores-de-tipo-classe-e-id',
    'combinadores-e-seletores-de-atributo',
    'pseudo-classes-e-pseudo-elementos',
    'cascata-e-especificidade',
    'heranca-e-valores-iniciais',
    'formatos-de-cor-nomes-hexadecimal-rgb-e-hsl',
    'unidades-absolutas-e-relativas-px-em-rem-e',
    'familias-de-fontes-e-fontes-da-web',
    'tamanho-peso-altura-de-linha-e-alinhamento-do-texto',
    'cores-e-imagens-de-fundo',
    'conteudo-padding-border-e-margin',
    'box-sizing-e-o-calculo-de-dimensoes',
    'elementos-de-bloco-inline-e-inline-block',
    'largura-altura-e-overflow',
    'colapso-de-margens',
    'posicionamento-relative-absolute-fixed-e-sticky',
    'introducao-ao-flexbox',
    'introducao-ao-css-grid',
    'design-responsivo-viewport-medidas-fluidas-e-imagens-flexiveis',
    'media-queries-e-abordagem-mobile-first',
    'organizacao-e-boas-praticas-de-css',
  ],
  'css-intermediario': [
    'eixo-principal-e-eixo-transversal',
    'direcao-quebra-e-ordem-dos-itens',
    'alinhamento-com-justify-content-e-align-items',
    'crescimento-e-encolhimento-flex-grow-flex-shrink-e-flex-basis',
    'padroes-de-componentes-com-flexbox',
  ],
  'css-avancado': [
    'propriedades-personalizadas-e-escopo',
    'valores-de-reserva-e-calculos-com-calc',
    'design-tokens',
    'tema-claro-e-escuro-com-prefers-color-scheme',
  ],
  'javascript-basico': [
    'o-que-e-programacao-e-o-que-sao-algoritmos',
    'javascript-no-navegador-e-no-console',
    'conectando-javascript-a-uma-pagina-html',
    'entrada-e-saida-de-dados',
    'comentarios-e-organizacao-do-codigo',
    'variaveis-com-let-e-const',
    'numeros-e-operacoes-aritmeticas',
    'textos-e-template-strings',
    'booleanos-e-operadores-de-comparacao',
    'conversao-de-tipos',
    'estruturas-if-else-if-e-else',
    'operadores-logicos',
    'switch-e-o-operador-ternario',
    'lacos-while-e-do-while',
    'laco-for-e-contadores',
    'declarando-e-chamando-funcoes',
    'parametros-argumentos-e-retorno',
    'escopo-de-variaveis',
    'arrow-functions',
    'depuracao-com-console-e-devtools',
    'arrays-listas-de-valores',
    'objetos-agrupando-dados-relacionados',
    'o-dom-selecionando-e-alterando-elementos',
    'eventos-respondendo-as-acoes-do-usuario',
    'validando-formularios-com-javascript',
    'json-e-tratamento-basico-de-erros',
  ],
  'javascript-intermediario': [
    'arrays-criacao-acesso-e-modificacao',
    'percorrendo-arrays-com-for-of-e-foreach',
    'metodos-map-filter-find-e-reduce',
    'objetos-propriedades-e-metodos',
    'desestruturacao-e-operador-spread',
  ],
  'javascript-avancado': [
    'contexto-de-execucao-e-hoisting',
    'escopo-lexico',
    'closures-na-pratica',
    'as-regras-do-this',
    'call-apply-e-bind',
  ],
};

/** Aulas publicadas de um curso (conjunto vazio para cursos desconhecidos). */
export function publishedLessons(courseSlug: string): ReadonlySet<string> {
  return new Set(PUBLISHED_LESSONS[courseSlug] ?? []);
}

export type PublishedLessonsSource = (courseSlug: string) => ReadonlySet<string>;

/**
 * Fonte das aulas publicadas usada pelo progresso e pelo ambiente de estudo.
 * Testes (ou uma futura API) podem fornecer outra fonte, por exemplo para
 * simular a publicação de novas aulas.
 */
export const PUBLISHED_LESSONS_SOURCE = new InjectionToken<PublishedLessonsSource>(
  'PUBLISHED_LESSONS_SOURCE',
  { providedIn: 'root', factory: () => publishedLessons },
);
