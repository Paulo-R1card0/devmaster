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
