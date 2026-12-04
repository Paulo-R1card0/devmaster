import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import {
  ChallengeExercise,
  MultipleChoiceExercise,
  TrueFalseExercise,
} from '../models/exercise.model';
import { RuntimeResult } from '../sandbox/sandbox-protocol';
import {
  EvaluationService,
  explainError,
  fillTemplate,
  SANDBOX_EVALUATOR,
} from './evaluation.service';

const common = {
  courseSlug: 'c',
  moduleNumber: 1,
  lessonSlug: 'l',
  title: 't',
  description: 'd',
  instructions: [],
  difficulty: 'facil' as const,
  solution: { explanation: ['e'] },
};

const choice: MultipleChoiceExercise = {
  ...common,
  id: 'mc',
  type: 'multiple-choice',
  question: '?',
  options: [
    { id: 'a', text: 'A', feedback: 'A está errada porque...' },
    { id: 'b', text: 'B', feedback: 'Certo.' },
  ],
  correctOptionId: 'b',
};

const trueFalse: TrueFalseExercise = {
  ...common,
  id: 'tf',
  type: 'true-false',
  statements: [
    { id: 's1', text: 'S1', answer: true, justification: 'j', hint: 'h1' },
    { id: 's2', text: 'S2', answer: false, justification: 'j', hint: 'h2' },
  ],
};

const code: ChallengeExercise = {
  ...common,
  id: 'code',
  type: 'challenge',
  starter: { html: '', css: '' },
  editable: ['html', 'css'],
  environment: 'dom',
  checks: [
    {
      id: 'tem-h1',
      kind: 'element',
      selector: 'h1',
      min: 1,
      description: 'Tem h1',
      hint: 'Crie um h1',
    },
    {
      id: 'usa-flex',
      kind: 'source',
      file: 'css',
      pattern: 'display\\s*:\\s*flex',
      description: 'Usa flex',
      hint: 'Use flex',
    },
  ],
};

describe('EvaluationService', () => {
  const evaluateInSandbox = vi.fn<(options: unknown) => Promise<RuntimeResult>>();
  beforeEach(() => {
    evaluateInSandbox.mockReset();
    TestBed.configureTestingModule({
      providers: [{ provide: SANDBOX_EVALUATOR, useValue: evaluateInSandbox }],
    });
  });
  const service = () => TestBed.inject(EvaluationService);

  it('should evaluate multiple choice and explain the chosen option', async () => {
    const wrong = await service().evaluate(choice, { type: 'multiple-choice', optionId: 'a' });
    expect(wrong.status).toBe('failed');
    expect(wrong.criteria[0].hint).toBe('A está errada porque...');
    expect(wrong.suggestions.length).toBeGreaterThan(0);
    const right = await service().evaluate(choice, { type: 'multiple-choice', optionId: 'b' });
    expect(right.status).toBe('passed');
    expect(right.score).toBe(100);
  });

  it('should evaluate each true/false statement with its own hint', async () => {
    const r = await service().evaluate(trueFalse, {
      type: 'true-false',
      answers: { s1: true, s2: true },
    });
    expect(r.status).toBe('partial');
    expect(r.score).toBe(50);
    expect(r.criteria.find((c) => c.id === 's2')?.hint).toBe('h2');
  });

  it('should run code checks in the sandbox and source checks without executing code', async () => {
    evaluateInSandbox.mockResolvedValue({
      checks: [{ id: 'tem-h1', passed: true }],
      console: [],
      errors: [],
      timedOut: false,
    });
    const r = await service().evaluate(code, {
      type: 'challenge',
      files: { html: '<h1>a</h1>', css: 'nav { display: grid }' },
    });
    const options = evaluateInSandbox.mock.calls.at(-1)![0] as { checks: { id: string }[] };
    expect(options.checks.map((c) => c.id)).toEqual(['tem-h1']);
    expect(r.status).toBe('partial');
    expect(r.criteria.find((c) => c.id === 'usa-flex')).toMatchObject({
      passed: false,
      hint: 'Use flex',
    });
  });

  it('should report runtime errors with an explanation', async () => {
    evaluateInSandbox.mockResolvedValue({
      checks: [{ id: 'tem-h1', passed: false, detail: 'Nenhum h1.' }],
      console: [],
      errors: [{ name: 'ReferenceError', message: 'x is not defined', line: 2 }],
      timedOut: false,
    });
    const r = await service().evaluate(code, { type: 'challenge', files: { html: '' } });
    expect(r.status).toBe('error');
    expect(r.errors[0].explanation).toMatch(/declarad/i);
    expect(r.criteria[0].detail).toBe('Nenhum h1.');
  });

  it('should explain unknown errors and fill templates', () => {
    expect(explainError({ name: 'WeirdError', message: '' }).explanation.length).toBeGreaterThan(
      10,
    );
    expect(fillTemplate('a {{x}} b {{y}}', { x: '1' })).toBe('a 1 b ');
  });
});
