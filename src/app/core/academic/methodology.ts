import { CourseLevelId, CourseRecord } from '../models/course.model';
import {
  AssessmentFormat,
  CourseAcademicRecord,
  LevelCriteria,
  RubricLevelId,
} from '../models/academic.model';

/** Aviso exibido onde a metodologia é apresentada. */
export const ACADEMIC_DISCLAIMER =
  'A metodologia do DevMaster é inspirada em práticas de ensino universitário de computação. ' +
  'O DevMaster não é uma instituição de ensino superior: os cursos são livres e gratuitos, não ' +
  'têm reconhecimento oficial, não equivalem a créditos acadêmicos e não emitem diplomas ou certificados.';

export interface MethodologyPrinciple {
  id: string;
  title: string;
  description: string;
  /** Como o princípio aparece concretamente na plataforma. */
  inPractice: string;
}

/** Princípios da metodologia institucional, comuns a todos os cursos. */
export const METHODOLOGY_PRINCIPLES: readonly MethodologyPrinciple[] = [
  {
    id: 'fundamentos',
    title: 'Aprendizagem baseada em fundamentos',
    description:
      'Cada conceito é explicado antes de ser exigido: o que é, por que existe, que problema resolve, como funciona, quando usar e quais são seus limites.',
    inPractice:
      'Toda aula publicada tem fundamentação teórica e lista os conhecimentos prévios de que depende.',
  },
  {
    id: 'progressao',
    title: 'Ensino progressivo',
    description:
      'Os conteúdos avançam do vocabulário e da sintaxe para a integração de conceitos e, depois, para decisões de arquitetura e qualidade.',
    inPractice:
      'Os objetivos são classificados pela Taxonomia de Bloom revisada, e os pré-requisitos entre cursos e módulos ficam explícitos.',
  },
  {
    id: 'aprendizagem-ativa',
    title: 'Aprendizagem ativa',
    description:
      'O aluno experimenta, modifica e observa resultados em vez de apenas ler. O código dos exemplos pode ser levado ao laboratório.',
    inPractice:
      'Aulas com prática orientada passo a passo e laboratório HTML, CSS e JavaScript em cada aula.',
  },
  {
    id: 'problemas',
    title: 'Resolução de problemas',
    description:
      'Exercícios e desafios partem de situações concretas e pedem que o aluno decomponha o problema antes de escrever o código.',
    inPractice: 'Exercícios de implementação, correção de código e desafios práticos.',
  },
  {
    id: 'pratica-orientada',
    title: 'Prática orientada',
    description:
      'Exemplos comentados mostram as decisões tomadas e, quando útil, comparam uma solução inadequada, uma correta e uma melhor estruturada.',
    inPractice: 'Blocos de comparação e explicação linha a linha nos exemplos de código.',
  },
  {
    id: 'projetos',
    title: 'Projetos aplicados',
    description:
      'Projetos ao longo dos cursos integram conhecimentos de vários módulos e exigem planejamento e justificativa técnica.',
    inPractice:
      'Cada projeto tem requisitos, entregas e rubrica de autoavaliação com três níveis de desempenho.',
  },
  {
    id: 'avaliacao-formativa',
    title: 'Avaliação formativa',
    description:
      'As atividades servem para identificar dificuldades durante a aprendizagem. O feedback explica o raciocínio correto, não apenas o acerto.',
    inPractice:
      'Correção automática somente quando há critérios objetivos e verificáveis; autoavaliação com critérios explícitos nos demais casos.',
  },
  {
    id: 'consolidacao',
    title: 'Revisão e consolidação',
    description:
      'Cada aula termina com síntese, vocabulário e questões de reflexão; cada módulo termina com uma atividade de consolidação e critérios de domínio.',
    inPractice:
      'Seções de síntese e autoavaliação nas aulas e critérios de domínio no plano de ensino.',
  },
];

/** Critérios que diferenciam os níveis. A progressão é de conteúdo, não de nome. */
export const LEVEL_CRITERIA: readonly LevelCriteria[] = [
  {
    id: 'basico',
    focus: 'Fundamentos, vocabulário técnico e sintaxe',
    criteria: [
      'Conceitos fundamentais apresentados um de cada vez, com definição dos termos técnicos.',
      'Sintaxe da linguagem e regras de escrita.',
      'Aplicações pequenas, de um único arquivo ou conceito.',
      'Prática guiada: passos explícitos e resultado esperado descrito.',
    ],
    predominantLevels: ['lembrar', 'compreender', 'aplicar'],
  },
  {
    id: 'intermediario',
    focus: 'Integração de conceitos e resolução de problemas',
    criteria: [
      'Problemas que exigem combinar vários conceitos já estudados.',
      'Organização do código e da estrutura do projeto.',
      'Aplicações maiores, com várias partes que interagem.',
      'Depuração e análise de código existente.',
    ],
    predominantLevels: ['aplicar', 'analisar'],
  },
  {
    id: 'avancado',
    focus: 'Arquitetura, decisões técnicas e qualidade',
    criteria: [
      'Decisões técnicas justificadas por critérios (desempenho, acessibilidade, manutenção).',
      'Arquitetura e organização de aplicações e folhas de estilo maiores.',
      'Acessibilidade, performance e qualidade como requisitos, não como extras.',
      'Análise crítica de soluções e boas práticas profissionais.',
      'Projetos complexos com planejamento e justificativa.',
    ],
    predominantLevels: ['analisar', 'avaliar', 'criar'],
  },
];

/** Seções do modelo de aula, na ordem de apresentação. */
export const LESSON_STANDARD_SECTIONS: readonly { id: string; title: string; required: boolean }[] =
  [
    { id: 'identificacao', title: 'Identificação da aula', required: true },
    { id: 'contextualizacao', title: 'Contextualização', required: true },
    { id: 'objetivos', title: 'Objetivos de aprendizagem', required: true },
    { id: 'conhecimentos-previos', title: 'Conhecimentos prévios', required: true },
    { id: 'fundamentacao', title: 'Fundamentação teórica', required: true },
    { id: 'desenvolvimento', title: 'Desenvolvimento conceitual', required: true },
    { id: 'exemplos', title: 'Exemplos comentados', required: true },
    { id: 'pratica', title: 'Aplicação prática orientada', required: false },
    { id: 'erros', title: 'Análise de erros comuns', required: true },
    { id: 'atividade', title: 'Atividade de aprendizagem', required: false },
    { id: 'reflexao', title: 'Questões de reflexão', required: true },
    { id: 'sintese', title: 'Síntese do conteúdo', required: true },
    { id: 'autoavaliacao', title: 'Avaliação de compreensão', required: true },
    { id: 'referencias', title: 'Referências', required: true },
  ];

export const ASSESSMENT_FORMAT_LABELS: Readonly<Record<AssessmentFormat, string>> = {
  'questoes-objetivas': 'Questões objetivas',
  'interpretacao-de-codigo': 'Interpretação de código',
  'correcao-de-codigo': 'Correção de código',
  implementacao: 'Implementação',
  'desafio-pratico': 'Desafio prático',
  autoavaliacao: 'Autoavaliação',
};

export const RUBRIC_LEVELS: readonly { id: RubricLevelId; label: string; meaning: string }[] = [
  {
    id: 'em-desenvolvimento',
    label: 'Em desenvolvimento',
    meaning: 'O critério ainda não é atendido de forma consistente; revise o conteúdo indicado.',
  },
  {
    id: 'adequado',
    label: 'Adequado',
    meaning: 'O critério é atendido nos casos previstos pelos requisitos do projeto.',
  },
  {
    id: 'avancado',
    label: 'Avançado',
    meaning: 'O critério é atendido com cuidado adicional e decisões justificadas.',
  },
];

// -------------------------------------------------------------
// Carga horária estimada
// -------------------------------------------------------------

/**
 * Minutos estimados por aula, incluindo leitura, exemplos e prática
 * orientada. A complexidade cresce com o nível.
 */
export const MINUTES_PER_LESSON: Readonly<Record<CourseLevelId, number>> = {
  basico: 50,
  intermediario: 60,
  avancado: 75,
};

/** Minutos estimados para a atividade de consolidação de cada módulo. */
export const MINUTES_PER_CONSOLIDATION = 60;

export interface WorkloadEstimate {
  lessonsHours: number;
  consolidationHours: number;
  projectsHours: number;
  totalHours: number;
}

const hours = (minutes: number) => Math.round((minutes / 60) * 2) / 2;

/**
 * Estimativa pedagógica da carga horária do curso completo (inclui aulas
 * ainda em preparação). Não é carga horária oficial nem equivale a créditos.
 */
export function estimateWorkload(
  course: CourseRecord,
  academic: CourseAcademicRecord,
): WorkloadEstimate {
  const lessons = course.modules.reduce((n, m) => n + m.lessons.length, 0);
  const lessonsHours = hours(lessons * MINUTES_PER_LESSON[course.levelId]);
  const consolidationHours = hours(course.modules.length * MINUTES_PER_CONSOLIDATION);
  const projectsHours = academic.projects.reduce((n, p) => n + p.estimatedHours, 0);
  return {
    lessonsHours,
    consolidationHours,
    projectsHours,
    totalHours: Math.round(lessonsHours + consolidationHours + projectsHours),
  };
}
