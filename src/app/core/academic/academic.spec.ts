import { ExerciseProgress } from '../models/progress.model';
import { bloomLevelOf, objectiveVerb, VAGUE_VERBS } from './bloom';
import { activityStatus, competencyStatus, ExerciseFacts } from './competency-status';
import {
  isReferencePending,
  PENDING_REFERENCE_URLS,
  referenceKind,
  referencesCheckNote,
} from './references';

const progress = (completed: boolean, attempts = 1): ExerciseProgress =>
  ({
    exerciseId: 'x',
    courseSlug: 'c',
    attempts,
    bestScore: completed ? 100 : 40,
    completed,
  }) as ExerciseProgress;

describe('Taxonomia de Bloom', () => {
  it('should classify objectives by their first verb', () => {
    expect(bloomLevelOf('Identificar as partes de um elemento')).toBe('lembrar');
    expect(bloomLevelOf('Explicar o papel do servidor')).toBe('compreender');
    expect(bloomLevelOf('Usar const por padrão')).toBe('aplicar');
    expect(bloomLevelOf('Prever o valor de this')).toBe('analisar');
    expect(bloomLevelOf('Escolher entre Grid e Flexbox')).toBe('avaliar');
    expect(bloomLevelOf('Construir um site')).toBe('criar');
  });

  it('should not accept vague verbs', () => {
    for (const verb of VAGUE_VERBS) expect(bloomLevelOf(`${verb} algo`)).toBeNull();
    expect(objectiveVerb('Adicionar, remover e trocar')).toBe('adicionar');
  });
});

describe('Situação das atividades e competências', () => {
  const facts = (over: Partial<ExerciseFacts> = {}): ExerciseFacts => ({
    exercises: {},
    exerciseViews: {},
    ...over,
  });

  it('should tell accessed, attempted and completed apart', () => {
    const f = facts({
      exercises: { a: progress(false), b: progress(true) },
      exerciseViews: {
        c: { exerciseId: 'c', courseSlug: 'x', firstViewedAt: '', lastViewedAt: '' },
      },
    });
    expect(activityStatus('a', f)).toBe('tentada');
    expect(activityStatus('b', f)).toBe('concluida');
    expect(activityStatus('c', f)).toBe('acessada');
    expect(activityStatus('d', f)).toBe('nao-iniciada');
  });

  it('should demonstrate a competency only when every evidence is completed', () => {
    const competency = { id: 'k', text: 'K', evidence: ['a', 'b'] };
    expect(competencyStatus(competency, facts()).state).toBe('nao-iniciada');
    expect(competencyStatus(competency, facts({ exercises: { a: progress(true) } })).state).toBe(
      'em-andamento',
    );
    expect(
      competencyStatus(
        competency,
        facts({ exercises: { a: progress(true), b: progress(false, 3) } }),
      ).state,
    ).toBe('em-andamento');
    const done = competencyStatus(
      competency,
      facts({ exercises: { a: progress(true), b: progress(true) } }),
    );
    expect(done).toMatchObject({ state: 'demonstrada', completed: 2, total: 2 });
  });

  it('should never declare a competency without evidence as demonstrated', () => {
    expect(competencyStatus({ id: 'k', text: 'K' }, facts()).state).toBe('autoavaliacao');
  });
});

describe('Classificação das referências', () => {
  it('should classify by origin', () => {
    expect(referenceKind('https://html.spec.whatwg.org/multipage/')).toBe('especificacao');
    expect(referenceKind('https://www.w3.org/TR/WCAG22/')).toBe('especificacao');
    expect(referenceKind('https://www.w3.org/WAI/ARIA/apg/')).toBe('documentacao');
    expect(referenceKind('https://developer.mozilla.org/en-US/docs/Web/HTML')).toBe('documentacao');
    expect(referenceKind('https://css-tricks.com/x')).toBe('complementar');
    expect(referenceKind('nao-e-url')).toBe('complementar');
  });
});

describe('Situação da verificação das referências', () => {
  it('should show a date only when the verification was done', () => {
    expect(referencesCheckNote('2026-12-07', 0)).toBe('Endereços verificados em 07/12/2026.');
    expect(referencesCheckNote('2026-12-08', 5)).toContain(
      'exceto os marcados como "verificação pendente"',
    );
    expect(isReferencePending(PENDING_REFERENCE_URLS[0])).toBe(true);
    expect(isReferencePending('https://developer.mozilla.org/en-US/docs/Web/HTML')).toBe(false);
    const pending = referencesCheckNote(null);
    expect(pending).toContain('pendente');
    expect(pending).not.toMatch(/\d{2}\/\d{2}\/\d{4}/);
  });
});
