import { CourseAcademicRecord, RubricCriterion } from '../../models/academic.model';
import { CSS_ACADEMIC } from './css.academic';
import { HTML_ACADEMIC } from './html.academic';
import { JAVASCRIPT_ACADEMIC } from './javascript.academic';
import { CRITERIA } from './rubric-criteria';

/** Planos de ensino dos nove cursos. */
export const ACADEMIC_RECORDS: readonly CourseAcademicRecord[] = [
  ...HTML_ACADEMIC,
  ...CSS_ACADEMIC,
  ...JAVASCRIPT_ACADEMIC,
];

export function academicBySlug(slug: string): CourseAcademicRecord | undefined {
  return ACADEMIC_RECORDS.find((r) => r.slug === slug);
}

/** Projeto que integra conhecimentos de mais de um curso. */
export interface IntegrativeProject {
  id: string;
  title: string;
  goal: string;
  /** Cursos cujos conhecimentos o projeto exige. */
  courses: readonly string[];
  requirements: readonly string[];
  estimatedHours: number;
  rubric: readonly RubricCriterion[];
}

export const INTEGRATIVE_PROJECTS: readonly IntegrativeProject[] = [
  {
    id: 'site-institucional-responsivo',
    title: 'Site institucional semântico e responsivo',
    goal: 'Integrar estrutura semântica, formulários e metadados com layout responsivo construído com Grid e Flexbox.',
    courses: ['html-intermediario', 'css-intermediario'],
    requirements: [
      'Quatro páginas com estrutura semântica e metadados próprios.',
      'Layout mobile-first funcionando de 320 px a telas largas.',
      'Formulário de contato acessível com validação nativa.',
      'Esboço de cada página com a justificativa das decisões de estrutura e layout.',
    ],
    estimatedHours: 10,
    rubric: [
      CRITERIA.semantica,
      CRITERIA.responsividade,
      CRITERIA.acessibilidade,
      CRITERIA.legibilidadeCss,
    ],
  },
  {
    id: 'aplicacao-de-tarefas-acessivel',
    title: 'Aplicação de tarefas acessível com persistência',
    goal: 'Integrar dados, DOM, eventos e persistência a uma interface semântica, responsiva e utilizável por teclado.',
    courses: ['javascript-intermediario', 'html-intermediario', 'css-intermediario'],
    requirements: [
      'Estado da aplicação em um array, com renderização a partir dos dados.',
      'Formulário com rótulos e mensagens de erro anunciadas.',
      'Operação completa por teclado e foco gerenciado ao remover itens.',
      'Persistência local com tratamento de dados corrompidos.',
    ],
    estimatedHours: 12,
    rubric: [
      CRITERIA.acessibilidade,
      CRITERIA.tratamentoErros,
      CRITERIA.legibilidadeJs,
      CRITERIA.responsividade,
    ],
  },
  {
    id: 'sistema-de-design',
    title: 'Sistema de design com componentes testados',
    goal: 'Projetar um conjunto de componentes reutilizáveis com tokens, Web Components acessíveis e lógica coberta por testes.',
    courses: ['css-avancado', 'html-avancado', 'javascript-avancado'],
    requirements: [
      'Tokens de design com dois temas.',
      'Componentes como Custom Elements, adaptados ao contêiner.',
      'Comportamento de teclado conforme o ARIA Authoring Practices Guide.',
      'Testes automatizados para a lógica dos componentes e documentação de uso.',
    ],
    estimatedHours: 24,
    rubric: [
      CRITERIA.acessibilidade,
      CRITERIA.aplicacaoConceitos,
      CRITERIA.legibilidadeCss,
      CRITERIA.legibilidadeJs,
    ],
  },
];

/** Lacunas identificadas na auditoria curricular da Etapa 8. */
export interface CurriculumGap {
  topic: string;
  situation: string;
  plan: string;
}

export const CURRICULUM_GAPS: readonly CurriculumGap[] = [
  {
    topic: 'Posicionamento em CSS',
    situation:
      'Nenhum curso ensinava position e z-index, embora os projetos de CSS Básico e Intermediário dependam deles.',
    plan: 'Aula 4.6 acrescentada ao CSS Básico (em preparação).',
  },
  {
    topic: 'Versionamento de código',
    situation: 'Git e controle de versões não fazem parte dos nove cursos.',
    plan: 'Recomendado como curso futuro de ferramentas, fora do escopo atual.',
  },
  {
    topic: 'Funcionamento do HTTP',
    situation:
      'O protocolo aparece apenas de forma introdutória (HTML Básico, aula 1.1) e volta em fetch sem aprofundamento de métodos, códigos de status e cabeçalhos.',
    plan: 'Ampliar a aula 4.4 de JavaScript Intermediário quando for produzida.',
  },
  {
    topic: 'Testes antes do curso avançado',
    situation:
      'Testes automatizados aparecem apenas no último módulo de JavaScript Avançado, embora os exercícios da plataforma já usem testes.',
    plan: 'Introduzir a leitura de testes nas aulas de funções de JavaScript Básico (módulo 4).',
  },
  {
    topic: 'Conteúdo das aulas',
    situation:
      'A maior parte das aulas cadastradas ainda está em preparação; vários exercícios pertencem a aulas não publicadas.',
    plan: 'Plano de produção por prioridade em docs/pedagogia/AUDITORIA-CURRICULAR.md.',
  },
];
