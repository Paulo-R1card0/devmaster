import { RubricCriterion } from '../../models/academic.model';

/**
 * Critérios de rubrica reutilizados por vários projetos. Cada projeto
 * combina alguns destes com critérios específicos do que ele pede.
 * Os níveis descrevem comportamentos observáveis no código entregue.
 */
export const CRITERIA = {
  estruturaHtml: {
    criterion: 'Estrutura do documento',
    levels: {
      'em-desenvolvimento':
        'Falta parte da estrutura obrigatória (DOCTYPE, lang, charset, title) ou há elementos mal aninhados.',
      adequado:
        'Documento com a estrutura obrigatória completa, elementos corretamente aninhados e sem erros no validador.',
      avancado:
        'Além do adequado, metadados pertinentes ao conteúdo e indentação consistente que evidencia a hierarquia.',
    },
  },
  semantica: {
    criterion: 'Semântica',
    levels: {
      'em-desenvolvimento':
        'Predomínio de div e span onde existem elementos com significado; títulos escolhidos pelo tamanho visual.',
      adequado:
        'Elementos escolhidos pelo papel do conteúdo (header, nav, main, section, article, footer) e títulos em hierarquia sem saltos.',
      avancado:
        'Escolhas justificadas por escrito, incluindo casos ambíguos (section ou article, aside ou não).',
    },
  },
  acessibilidade: {
    criterion: 'Acessibilidade',
    levels: {
      'em-desenvolvimento':
        'Imagens sem texto alternativo adequado, campos sem rótulo ou partes inacessíveis pelo teclado.',
      adequado:
        'Textos alternativos coerentes, rótulos associados, foco visível e uso completo por teclado.',
      avancado:
        'Além do adequado, verificação documentada com leitor de tela ou ferramenta de auditoria e correção dos problemas encontrados.',
    },
  },
  organizacaoArquivos: {
    criterion: 'Organização dos arquivos',
    levels: {
      'em-desenvolvimento':
        'Arquivos soltos, nomes com espaços ou acentos e caminhos que quebram ao mudar de pasta.',
      adequado:
        'Pastas por tipo de recurso, nomes em minúsculas sem espaços e caminhos relativos funcionando.',
      avancado:
        'Estrutura que facilita crescer o projeto, com convenção de nomes explicada em um README.',
    },
  },
  legibilidadeCss: {
    criterion: 'Legibilidade do CSS',
    levels: {
      'em-desenvolvimento':
        'Regras repetidas, seletores muito específicos (ids, cadeias longas) e valores soltos sem padrão.',
      adequado:
        'Regras agrupadas por componente, classes com nomes descritivos e valores repetidos centralizados.',
      avancado:
        'Convenção de nomes consistente, especificidade baixa e previsível e comentários apenas onde a decisão não é óbvia.',
    },
  },
  responsividade: {
    criterion: 'Responsividade',
    levels: {
      'em-desenvolvimento':
        'Rolagem horizontal ou conteúdo cortado em telas de 320 px; textos ilegíveis em algum tamanho.',
      adequado:
        'Funciona de 320 px a telas largas, sem rolagem horizontal, com pontos de quebra definidos pelo conteúdo.',
      avancado:
        'Abordagem mobile-first, medidas fluidas e testes documentados em vários tamanhos e orientações.',
    },
  },
  legibilidadeJs: {
    criterion: 'Legibilidade do código',
    levels: {
      'em-desenvolvimento':
        'Nomes genéricos (x, dados, coisa), funções longas que fazem várias tarefas e código duplicado.',
      adequado:
        'Nomes que descrevem o conteúdo, funções curtas com uma responsabilidade e const por padrão.',
      avancado:
        'Organização que permite entender o programa pela leitura dos nomes das funções; comentários explicam o porquê, não o quê.',
    },
  },
  tratamentoErros: {
    criterion: 'Tratamento de erros e entradas inválidas',
    levels: {
      'em-desenvolvimento':
        'Entradas vazias ou inválidas quebram o programa ou produzem resultados como NaN na tela.',
      adequado:
        'Entradas inválidas são detectadas e o usuário recebe uma mensagem clara sobre o que corrigir.',
      avancado:
        'Casos-limite identificados e testados (valores extremos, vazios, tipos inesperados), com a lista de casos documentada.',
    },
  },
  aplicacaoConceitos: {
    criterion: 'Aplicação dos conceitos do curso',
    levels: {
      'em-desenvolvimento':
        'Os conceitos pedidos nos requisitos aparecem de forma incompleta ou são contornados.',
      adequado: 'Todos os conceitos listados nos requisitos são usados corretamente.',
      avancado:
        'Os conceitos são usados com critério, e a entrega explica por que cada um foi escolhido.',
    },
  },
} satisfies Record<string, RubricCriterion>;
