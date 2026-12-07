# Política de referências

## Regras

1. Somente fontes reais e identificáveis: documentação oficial, especificações técnicas e material complementar com autor ou organização conhecidos.
2. Nenhum autor, livro, edição, página ou endereço é inventado.
3. Cada referência é classificada automaticamente pelo endereço (`src/app/core/academic/references.ts`):
   - **Especificação**: WHATWG, TC39 e documentos `/TR/` da W3C (normativos);
   - **Documentação**: MDN, web.dev, Chrome for Developers, páginas WAI da W3C, documentação de ferramentas;
   - **Complementar**: tutoriais, livros e guias independentes.
4. Cada aula publicada tem pelo menos duas referências; cada curso tem bibliografia básica e complementar.
5. A data de verificação (`REFERENCES_CHECKED_AT`) só é preenchida depois de conferir **todos** os endereços: a página existe e trata do assunto citado. Enquanto for `null`, as páginas exibem que a conferência está pendente.

## Situação da verificação (Etapa 8, 07/12/2026)

**A verificação dos endereços não pôde ser concluída nesta etapa.** O ambiente em que o conteúdo foi produzido bloqueia o acesso à rede para quase todos os domínios. Das tentativas feitas em 07/12/2026, somente `https://github.com/getify/You-Dont-Know-JS` foi acessado e confirmado; todos os demais falharam por bloqueio de rede (DNS não resolvido), e não por página inexistente.

Por isso:

- `REFERENCES_CHECKED_AT` permanece `null`;
- as aulas, os planos de ensino e a página de metodologia informam que a conferência está pendente;
- nenhum endereço foi declarado verificado.

As referências foram escolhidas entre páginas conhecidas dessas fontes, mas isso não substitui a conferência. Alguns endereços antigos da MDN (`/docs/Learn/...`) provavelmente redirecionam para a nova área `/docs/Learn_web_development/...`; ao verificar, atualize-os para o endereço final.

### Como concluir a verificação

1. Libere na rede do ambiente os domínios abaixo (ou rode a verificação em uma máquina com acesso à internet).
2. Para cada endereço da lista, confirme que a página abre (ou anote o redirecionamento) e que trata do assunto do título.
3. Corrija ou substitua os endereços com problema, sempre por fontes reais.
4. Preencha `REFERENCES_CHECKED_AT` com a data e registre o resultado nesta seção.

Domínios usados (quantidade de endereços):

- `developer.mozilla.org` (92)
- `www.w3.org` (20)
- `javascript.info` (20)
- `web.dev` (13)
- `html.spec.whatwg.org` (4)
- `developer.chrome.com` (3)
- `webaim.org` (2)
- `www.csszengarden.com` (1)
- `wave.webaim.org` (1)
- `vitest.dev` (1)
- `validator.w3.org` (1)
- `tc39.es` (1)
- `prettier.io` (1)
- `ogp.me` (1)
- `inclusive-components.design` (1)
- `github.com` (1)
- `getbem.com` (1)
- `fetch.spec.whatwg.org` (1)
- `every-layout.dev` (1)
- `eloquentjavascript.net` (1)
- `dom.spec.whatwg.org` (1)
- `developers.google.com` (1)
- `css-tricks.com` (1)
- `code.visualstudio.com` (1)

## Lista completa (171 endereços)

| Endereço                                                                                                                      | Título                                                       | Situação                 |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | ------------------------ |
| https://code.visualstudio.com/docs                                                                                            | Documentação do Visual Studio Code                           | Pendente                 |
| https://css-tricks.com/snippets/css/a-guide-to-flexbox/                                                                       | A Complete Guide to Flexbox                                  | Pendente                 |
| https://developer.chrome.com/docs/devtools/console                                                                            | Console overview                                             | Pendente                 |
| https://developer.chrome.com/docs/devtools/css                                                                                | View and change CSS                                          | Pendente                 |
| https://developer.chrome.com/docs/lighthouse/accessibility/scoring                                                            | Lighthouse accessibility scoring                             | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Glossary/Accessibility_tree                                                          | Accessibility tree                                           | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Glossary/Algorithm                                                                   | Algorithm                                                    | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Glossary/Call_stack                                                                  | Call stack                                                   | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Glossary/Falsy                                                                       | Falsy                                                        | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Glossary/Hoisting                                                                    | Hoisting                                                     | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Glossary/Scope                                                                       | Scope                                                        | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Glossary/Semantics                                                                   | Semantics in HTML                                            | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Glossary/Type_coercion                                                               | Type coercion                                                | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps/Getting_started                                                | Getting started with CSS: adding CSS to a document           | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps/How_CSS_works                                                  | How CSS works                                                | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps/What_is_CSS                                                    | What is CSS?                                                 | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Tools_and_setup/What_are_browser_developer_tools              | What are browser developer tools?                            | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/What_is_a_URL                                   | What is a URL?                                               | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/Dealing_with_files                                | Dealing with files                                           | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/How_the_Web_works                                 | How the web works                                            | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/Installing_basic_software                         | Installing basic software                                    | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Advanced_text_formatting                             | Advanced text formatting                                     | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Document_and_website_structure                       | Document and website structure                               | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Getting_started                                      | Getting started with HTML                                    | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn/JavaScript/First_steps/A_first_splash                                          | A first splash into JavaScript                               | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn/JavaScript/First_steps/What_is_JavaScript                                      | What is JavaScript?                                          | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout                                                | CSS layout                                                   | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting                                                 | Dynamic scripting with JavaScript                            | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting                                   | DOM scripting introduction                                   | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content                                       | Structuring content with HTML                                | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics                                            | CSS styling basics                                           | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms                                               | Web forms                                                    | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector                                                       | Document: querySelector() method                             | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API                                                                    | Fetch API                                                    | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/API/Web_components                                                               | Web Components                                               | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/API/console/log_static                                                           | console: log() static method                                 | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA                                                               | ARIA                                                         | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/Accessibility/Keyboard-navigable_JavaScript_widgets                              | Keyboard-navigable JavaScript widgets                        | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/CSS                                                                              | CSS: Cascading Style Sheets                                  | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme                                                  | prefers-color-scheme                                         | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Aligning_items_in_a_flex_container                   | Aligning items in a flex container                           | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox                            | Basic concepts of flexbox                                    | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Controlling_ratios_of_flex_items_along_the_main_axis | Controlling ratios of flex items along the main axis         | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Mastering_wrapping_of_flex_items                     | Mastering wrapping of flex items                             | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Ordering_flex_items                                  | Ordering flex items                                          | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Typical_use_cases_of_flexbox                         | Typical use cases of flexbox                                 | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors                                                                | CSS selectors                                                | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties                                                  | Using CSS custom properties (variables)                      | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/CSS/align-items                                                                  | align-items                                                  | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/CSS/calc                                                                         | calc()                                                       | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/CSS/clamp                                                                        | clamp()                                                      | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme                                                                 | color-scheme                                                 | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/CSS/flex                                                                         | flex                                                         | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/CSS/flex-direction                                                               | flex-direction                                               | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/CSS/justify-content                                                              | justify-content                                              | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/CSS/var                                                                          | var()                                                        | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/HTML                                                                             | HTML: HyperText Markup Language                              | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/HTML/Element/article                                                             | <article>: The Article Contents element                      | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/HTML/Element/aside                                                               | <aside>: The Aside element                                   | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/HTML/Element/link                                                                | <link>: The External Resource Link element                   | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/HTML/Element/main                                                                | <main>: The Main element                                     | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/HTML/Element/mark                                                                | <mark>: The Mark Text element                                | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/HTML/Element/nav                                                                 | <nav>: The Navigation Section element                        | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script                                                              | <script>: The Script element                                 | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/HTML/Element/section                                                             | <section>: The Generic Section element                       | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/HTML/Element/time                                                                | <time>: The (Date) Time element                              | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/tabindex                                                  | tabindex                                                     | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview                                                                    | An overview of HTTP                                          | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript                                                                       | JavaScript                                                   | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures                                                              | Closures                                                     | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide                                                                 | JavaScript Guide                                             | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures                                                        | Closures                                                     | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness                               | Equality comparisons and sameness                            | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators                                       | Expressions and operators: arithmetic operators              | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain                             | Inheritance and the prototype chain                          | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules                                                         | JavaScript modules                                           | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises                                                  | Using promises                                               | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects                                            | Working with objects                                         | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array                                        | Array                                                        | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach                                | Array.prototype.forEach()                                    | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map                                    | Array.prototype.map()                                        | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce                                 | Array.prototype.reduce()                                     | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind                                | Function.prototype.bind()                                    | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/call                                | Function.prototype.call()                                    | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number                                | Number() constructor                                         | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isNaN                                 | Number.isNaN()                                               | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed                               | Number.prototype.toFixed()                                   | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String                                       | String                                                       | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar                                             | Lexical grammar: comments                                    | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment                          | Destructuring                                                | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax                                     | Spread syntax (...)                                          | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality                                   | Strict equality (===)                                        | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this                                              | this                                                         | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const                                            | const                                                        | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of                                         | for...of                                                     | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let                                              | let: temporal dead zone                                      | Pendente                 |
| https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals                                           | Template literals                                            | Pendente                 |
| https://developers.google.com/search/docs/fundamentals/seo-starter-guide                                                      | SEO Starter Guide                                            | Pendente                 |
| https://dom.spec.whatwg.org/                                                                                                  | DOM Standard                                                 | Pendente                 |
| https://eloquentjavascript.net/                                                                                               | Eloquent JavaScript                                          | Pendente                 |
| https://every-layout.dev/                                                                                                     | Every Layout                                                 | Pendente                 |
| https://fetch.spec.whatwg.org/                                                                                                | Fetch Standard                                               | Pendente                 |
| https://getbem.com/                                                                                                           | BEM — Block Element Modifier                                 | Pendente                 |
| https://github.com/getify/You-Dont-Know-JS                                                                                    | You Don't Know JS Yet                                        | Verificado em 07/12/2026 |
| https://html.spec.whatwg.org/multipage/                                                                                       | HTML Living Standard                                         | Pendente                 |
| https://html.spec.whatwg.org/multipage/forms.html                                                                             | HTML Living Standard — Forms                                 | Pendente                 |
| https://html.spec.whatwg.org/multipage/sections.html                                                                          | HTML Living Standard — Sections                              | Pendente                 |
| https://html.spec.whatwg.org/multipage/webappapis.html#event-loops                                                            | HTML Living Standard — Event loops                           | Pendente                 |
| https://inclusive-components.design/                                                                                          | Inclusive Components                                         | Pendente                 |
| https://javascript.info/                                                                                                      | The Modern JavaScript Tutorial                               | Pendente                 |
| https://javascript.info/alert-prompt-confirm                                                                                  | Interaction: alert, prompt, confirm                          | Pendente                 |
| https://javascript.info/array                                                                                                 | Arrays                                                       | Pendente                 |
| https://javascript.info/array-methods                                                                                         | Array methods                                                | Pendente                 |
| https://javascript.info/arrow-functions                                                                                       | Arrow functions revisited                                    | Pendente                 |
| https://javascript.info/bind                                                                                                  | Function binding                                             | Pendente                 |
| https://javascript.info/call-apply-decorators                                                                                 | Decorators and forwarding, call/apply                        | Pendente                 |
| https://javascript.info/closure                                                                                               | Variable scope, closure                                      | Pendente                 |
| https://javascript.info/comments                                                                                              | Code quality: comments                                       | Pendente                 |
| https://javascript.info/comparison                                                                                            | Comparisons                                                  | Pendente                 |
| https://javascript.info/destructuring-assignment                                                                              | Destructuring assignment                                     | Pendente                 |
| https://javascript.info/object                                                                                                | Objects                                                      | Pendente                 |
| https://javascript.info/object-copy                                                                                           | Object references and copying                                | Pendente                 |
| https://javascript.info/object-methods                                                                                        | Object methods, "this"                                       | Pendente                 |
| https://javascript.info/operators                                                                                             | Basic operators, maths                                       | Pendente                 |
| https://javascript.info/script-async-defer                                                                                    | Scripts: async, defer                                        | Pendente                 |
| https://javascript.info/string                                                                                                | Strings                                                      | Pendente                 |
| https://javascript.info/type-conversions                                                                                      | Type Conversions                                             | Pendente                 |
| https://javascript.info/var                                                                                                   | The old "var"                                                | Pendente                 |
| https://javascript.info/variables                                                                                             | Variables                                                    | Pendente                 |
| https://ogp.me/                                                                                                               | The Open Graph protocol                                      | Pendente                 |
| https://prettier.io/                                                                                                          | Prettier                                                     | Pendente                 |
| https://tc39.es/ecma262/                                                                                                      | ECMAScript Language Specification                            | Pendente                 |
| https://validator.w3.org/                                                                                                     | Markup Validation Service                                    | Pendente                 |
| https://vitest.dev/guide/                                                                                                     | Getting Started                                              | Pendente                 |
| https://wave.webaim.org/                                                                                                      | WAVE Web Accessibility Evaluation Tools                      | Pendente                 |
| https://web.dev/articles/prefers-color-scheme                                                                                 | prefers-color-scheme: Hello darkness, my old friend          | Pendente                 |
| https://web.dev/articles/rendering-performance                                                                                | Rendering performance                                        | Pendente                 |
| https://web.dev/learn/accessibility                                                                                           | Learn Accessibility                                          | Pendente                 |
| https://web.dev/learn/css                                                                                                     | Learn CSS                                                    | Pendente                 |
| https://web.dev/learn/css/custom-properties                                                                                   | Custom properties                                            | Pendente                 |
| https://web.dev/learn/css/flexbox                                                                                             | Flexbox                                                      | Pendente                 |
| https://web.dev/learn/css/layout                                                                                              | Learn CSS — Layout                                           | Pendente                 |
| https://web.dev/learn/css/selectors                                                                                           | Selectors                                                    | Pendente                 |
| https://web.dev/learn/forms                                                                                                   | Learn Forms                                                  | Pendente                 |
| https://web.dev/learn/html                                                                                                    | Learn HTML                                                   | Pendente                 |
| https://web.dev/learn/html/headings-and-sections                                                                              | Headings and sections                                        | Pendente                 |
| https://web.dev/learn/html/semantic-html                                                                                      | Semantic HTML                                                | Pendente                 |
| https://web.dev/learn/images                                                                                                  | Learn Images                                                 | Pendente                 |
| https://webaim.org/articles/nvda/                                                                                             | Using NVDA to Evaluate Web Accessibility                     | Pendente                 |
| https://webaim.org/resources/contrastchecker/                                                                                 | Contrast Checker                                             | Pendente                 |
| https://www.csszengarden.com/                                                                                                 | CSS Zen Garden                                               | Pendente                 |
| https://www.w3.org/TR/WCAG22/                                                                                                 | Web Content Accessibility Guidelines (WCAG) 2.2              | Pendente                 |
| https://www.w3.org/TR/css-box-3/                                                                                              | CSS Box Model Module Level 3                                 | Pendente                 |
| https://www.w3.org/TR/css-cascade-5/                                                                                          | CSS Cascading and Inheritance Level 5 (@layer)               | Pendente                 |
| https://www.w3.org/TR/css-contain-3/                                                                                          | CSS Containment Module Level 3 (container queries)           | Pendente                 |
| https://www.w3.org/TR/css-flexbox-1/                                                                                          | CSS Flexible Box Layout Module Level 1                       | Pendente                 |
| https://www.w3.org/TR/css-grid-2/                                                                                             | CSS Grid Layout Module Level 2                               | Pendente                 |
| https://www.w3.org/TR/css-variables-1/                                                                                        | CSS Custom Properties for Cascading Variables Module Level 1 | Pendente                 |
| https://www.w3.org/TR/mediaqueries-4/                                                                                         | Media Queries Level 4                                        | Pendente                 |
| https://www.w3.org/TR/selectors-4/                                                                                            | Selectors Level 4                                            | Pendente                 |
| https://www.w3.org/TR/using-aria/                                                                                             | Using ARIA                                                   | Pendente                 |
| https://www.w3.org/TR/wai-aria-1.2/                                                                                           | Accessible Rich Internet Applications (WAI-ARIA) 1.2         | Pendente                 |
| https://www.w3.org/WAI/ARIA/apg/                                                                                              | ARIA Authoring Practices Guide                               | Pendente                 |
| https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/                                                                          | Disclosure (Show/Hide) Pattern                               | Pendente                 |
| https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/                                                                 | Developing a Keyboard Interface                              | Pendente                 |
| https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/                                                             | Providing Accessible Names and Descriptions                  | Pendente                 |
| https://www.w3.org/WAI/WCAG22/quickref/                                                                                       | How to Meet WCAG (Quick Reference)                           | Pendente                 |
| https://www.w3.org/WAI/standards-guidelines/wcag/                                                                             | WCAG 2 Overview                                              | Pendente                 |
| https://www.w3.org/WAI/test-evaluate/preliminary/                                                                             | Easy Checks — A First Review of Web Accessibility            | Pendente                 |
| https://www.w3.org/WAI/tutorials/page-structure/                                                                              | Page Structure Tutorial                                      | Pendente                 |
| https://www.w3.org/community/design-tokens/                                                                                   | Design Tokens Community Group                                | Pendente                 |
