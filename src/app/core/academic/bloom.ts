import { BloomLevel } from '../models/academic.model';

export interface BloomLevelInfo {
  id: BloomLevel;
  label: string;
  /** Ordem cognitiva: 1 (lembrar) a 6 (criar). */
  rank: number;
  description: string;
}

/** Taxonomia de Bloom revisada (Anderson e Krathwohl, 2001). */
export const BLOOM_LEVELS: readonly BloomLevelInfo[] = [
  {
    id: 'lembrar',
    label: 'Lembrar',
    rank: 1,
    description: 'Reconhecer e recordar termos, elementos e fatos.',
  },
  {
    id: 'compreender',
    label: 'Compreender',
    rank: 2,
    description: 'Explicar, com as próprias palavras, o que um conceito é e por que existe.',
  },
  {
    id: 'aplicar',
    label: 'Aplicar',
    rank: 3,
    description: 'Usar um conceito ou procedimento para resolver uma situação conhecida.',
  },
  {
    id: 'analisar',
    label: 'Analisar',
    rank: 4,
    description: 'Decompor um código ou problema, relacionar partes e encontrar causas.',
  },
  {
    id: 'avaliar',
    label: 'Avaliar',
    rank: 5,
    description: 'Julgar soluções com critérios técnicos e justificar a escolha.',
  },
  {
    id: 'criar',
    label: 'Criar',
    rank: 6,
    description: 'Planejar e construir uma solução própria para um problema novo.',
  },
];

export const bloomInfo = (level: BloomLevel): BloomLevelInfo =>
  BLOOM_LEVELS.find((l) => l.id === level)!;

/**
 * Verbos de ação aceitos nos objetivos de aula e o nível que expressam.
 * Um objetivo começa por um destes verbos (forma infinitiva). A lista é a
 * referência para escrever objetivos mensuráveis; verbos vagos ficam em
 * `VAGUE_VERBS` e são recusados pelos testes de conteúdo.
 */
const VERBS: Readonly<Record<BloomLevel, readonly string[]>> = {
  lembrar: ['identificar', 'reconhecer', 'listar', 'nomear', 'localizar'],
  compreender: [
    'explicar',
    'descrever',
    'diferenciar',
    'relacionar',
    'interpretar',
    'resumir',
    'classificar',
    'comparar',
    'exemplificar',
  ],
  aplicar: [
    'usar',
    'aplicar',
    'escrever',
    'executar',
    'abrir',
    'instalar',
    'configurar',
    'organizar',
    'montar',
    'definir',
    'declarar',
    'aninhar',
    'marcar',
    'agrupar',
    'editar',
    'mudar',
    'mover',
    'fixar',
    'alinhar',
    'centralizar',
    'distribuir',
    'reordenar',
    'controlar',
    'inspecionar',
    'navegar',
    'selecionar',
    'percorrer',
    'carregar',
    'exibir',
    'receber',
    'obter',
    'converter',
    'adicionar',
    'acumular',
    'transformar',
    'encadear',
    'extrair',
    'renomear',
    'copiar',
    'chamar',
    'interromper',
    'registrar',
    'anunciar',
    'conduzir',
    'permitir',
    'representar',
    'fazer',
    'ler',
    'calcular',
    'validar',
    'inserir',
    'incorporar',
    'combinar',
    'implementar',
    'acompanhar',
    'encapsular',
    'garantir',
    'formatar',
    'comentar',
    'associar',
    'servir',
    'substituir',
    'manipular',
    'repetir',
    'salvar',
    'consumir',
    'responder',
    'estilizar',
    'posicionar',
    'animar',
    'corrigir',
    'consultar',
    'tratar',
    'reescrever',
    'ajustar',
    'limitar',
    'alterar',
  ],
  analisar: [
    'analisar',
    'prever',
    'decompor',
    'diagnosticar',
    'depurar',
    'determinar',
    'investigar',
    'rastrear',
    'encontrar',
    'revisar',
  ],
  avaliar: ['avaliar', 'decidir', 'escolher', 'justificar', 'priorizar', 'criticar', 'verificar'],
  criar: [
    'criar',
    'construir',
    'projetar',
    'planejar',
    'desenvolver',
    'estruturar',
    'modelar',
    'propor',
    'adaptar',
    'resolver',
    'compor',
  ],
};

/** Verbos que não descrevem um desempenho observável. */
export const VAGUE_VERBS: readonly string[] = [
  'entender',
  'conhecer',
  'saber',
  'aprender',
  'compreender',
  'ver',
  'estudar',
];

const VERB_INDEX = new Map<string, BloomLevel>(
  (Object.entries(VERBS) as [BloomLevel, readonly string[]][]).flatMap(([level, verbs]) =>
    verbs.map((v) => [v, level] as const),
  ),
);

/** Primeira palavra de um objetivo, em minúsculas e sem pontuação. */
export function objectiveVerb(text: string): string {
  return (text.trim().split(/\s+/)[0] ?? '').toLowerCase().replace(/[^\p{L}]/gu, '');
}

/** Nível cognitivo de um objetivo, pelo verbo inicial (null se o verbo não for reconhecido). */
export function bloomLevelOf(text: string): BloomLevel | null {
  return VERB_INDEX.get(objectiveVerb(text)) ?? null;
}
