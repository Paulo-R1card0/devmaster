import { Exercise } from '../../models/exercise.model';
import { toCourse } from '../../services/course.service';
import { COURSE_RECORDS } from '../courses.data';
import { INVESTIGATION_BY_KIND } from '../../services/evaluation.service';
import { EXERCISE_LOADERS } from './index';

const COURSES = COURSE_RECORDS.map(toCourse);

async function loadAll(): Promise<Exercise[]> {
  const lists = await Promise.all(Object.values(EXERCISE_LOADERS).map((load) => load()));
  return lists.flat();
}

describe('exercise data', () => {
  let all: Exercise[];

  beforeAll(async () => {
    all = await loadAll();
  });

  it('should have a loader for every course and no extra ones', () => {
    expect(Object.keys(EXERCISE_LOADERS).sort()).toEqual(COURSES.map((c) => c.slug).sort());
  });

  it('should cover every exercise type', () => {
    const types = new Set(all.map((e) => e.type));
    expect([...types].sort()).toEqual(
      ['challenge', 'complete-code', 'multiple-choice', 'true-false', 'write-code'].sort(),
    );
  });

  it('should use unique exercise ids prefixed with the course', () => {
    const ids = all.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const e of all) expect(e.id.startsWith(`${e.courseSlug}-`), e.id).toBe(true);
  });

  it('should point every exercise to a real lesson in the right module', () => {
    for (const e of all) {
      const course = COURSES.find((c) => c.slug === e.courseSlug);
      expect(course, e.id).toBeDefined();
      const module = course!.modules.find((m) => m.number === e.moduleNumber);
      expect(module, e.id).toBeDefined();
      expect(
        module!.lessons.map((l) => l.slug),
        e.id,
      ).toContain(e.lessonSlug);
    }
  });

  it('should keep the loader key consistent with the course of each exercise', async () => {
    for (const [slug, load] of Object.entries(EXERCISE_LOADERS)) {
      for (const e of await load()) expect(e.courseSlug, e.id).toBe(slug);
    }
  });

  it('should have instructions, a commented solution and complete metadata', () => {
    for (const e of all) {
      expect(e.title.trim(), e.id).not.toBe('');
      expect(e.description.trim(), e.id).not.toBe('');
      expect(e.instructions.length, e.id).toBeGreaterThan(0);
      expect(e.solution.explanation.length, e.id).toBeGreaterThan(0);
      expect(['facil', 'medio', 'dificil'], e.id).toContain(e.difficulty);
    }
  });

  it('should give feedback for every choice and justification for every statement', () => {
    for (const e of all) {
      if (e.type === 'multiple-choice') {
        expect(
          e.options.map((o) => o.id),
          e.id,
        ).toContain(e.correctOptionId);
        expect(new Set(e.options.map((o) => o.id)).size, e.id).toBe(e.options.length);
        for (const o of e.options) expect(o.feedback.trim(), `${e.id}/${o.id}`).not.toBe('');
      }
      if (e.type === 'true-false') {
        expect(
          e.statements.some((s) => s.answer) && e.statements.some((s) => !s.answer),
          e.id,
        ).toBe(true);
        for (const s of e.statements) {
          expect(s.justification.trim(), `${e.id}/${s.id}`).not.toBe('');
          expect(s.hint.trim(), `${e.id}/${s.id}`).not.toBe('');
        }
      }
    }
  });

  it('should define coherent code exercises with hints for every criterion', () => {
    for (const e of all) {
      if (e.type === 'multiple-choice' || e.type === 'true-false') continue;
      const ids = e.checks.map((c) => c.id);
      expect(new Set(ids).size, e.id).toBe(ids.length);
      expect(e.checks.length, e.id).toBeGreaterThan(0);
      for (const c of e.checks) {
        expect(c.description.trim(), `${e.id}/${c.id}`).not.toBe('');
        expect(c.hint.trim(), `${e.id}/${c.id}`).not.toBe('');
        const { pattern, flags } = c as { pattern?: string; flags?: string };
        if (pattern) expect(() => new RegExp(pattern, flags), `${e.id}/${c.id}`).not.toThrow();
      }
      if (e.environment === 'js') {
        const domKinds = ['element', 'attribute', 'text', 'style', 'css-rule', 'layout'];
        for (const c of e.checks) expect(domKinds, `${e.id}/${c.id}`).not.toContain(c.kind);
      }
      if (e.type === 'complete-code') {
        const blanks = [...e.template.matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]);
        expect(blanks.sort(), e.id).toEqual(e.blanks.map((b) => b.id).sort());
      } else {
        expect(e.editable.length, e.id).toBeGreaterThan(0);
        // Nunca comparar com uma resposta fixa: nenhum critério compara o arquivo inteiro.
        for (const c of e.checks) {
          if (c.kind === 'source')
            expect(c.pattern.startsWith('^') && c.pattern.endsWith('$'), c.id).toBe(false);
        }
      }
    }
  });
  const BASIC = ['html-basico', 'css-basico', 'javascript-basico'];
  const INTERMEDIATE = ['html-intermediario', 'css-intermediario', 'javascript-intermediario'];
  const ADVANCED = ['html-avancado', 'css-avancado', 'javascript-avancado'];
  // Formações completas: exigências de modalidades e pistas (Etapas 9, 10 e 11).
  const COMPLETE = { básicos: BASIC, intermediários: INTERMEDIATE, avançados: ADVANCED };
  const MODALITIES = [
    'completar',
    'construir',
    'corrigir',
    'integrador',
    'interpretacao',
    'modificar',
    'problema',
  ];

  it('should classify every exercise in one of the seven modalities', () => {
    for (const e of all) expect(MODALITIES, e.id).toContain(e.modality);
  });

  it.each(Object.entries(COMPLETE))('should cover all seven modalities in the %s', (_, slugs) => {
    const used = new Set(all.filter((e) => slugs.includes(e.courseSlug)).map((e) => e.modality));
    expect([...used].sort()).toEqual(MODALITIES);
  });

  it('should cover all seven modalities in each intermediate and advanced course', () => {
    for (const slug of [...INTERMEDIATE, ...ADVANCED]) {
      const used = new Set(all.filter((e) => e.courseSlug === slug).map((e) => e.modality));
      expect([...used].sort(), slug).toEqual(MODALITIES);
    }
  });

  it('should give at least one exercise to every lesson of the intermediate and advanced courses', () => {
    for (const slug of [...INTERMEDIATE, ...ADVANCED]) {
      const course = COURSES.find((c) => c.slug === slug)!;
      const covered = new Set(all.filter((e) => e.courseSlug === slug).map((e) => e.lessonSlug));
      for (const lesson of course.modules.flatMap((m) => m.lessons))
        expect(covered.has(lesson.slug), `${slug}: ${lesson.slug}`).toBe(true);
    }
  });

  it.each(Object.entries(COMPLETE))(
    'should give at least two progressive hints in every exercise of the %s',
    (_, slugs) => {
      for (const e of all.filter((x) => slugs.includes(x.courseSlug))) {
        expect(e.hints?.length ?? 0, e.id).toBeGreaterThanOrEqual(2);
        expect(new Set(e.hints).size, e.id).toBe(e.hints!.length);
      }
    },
  );

  it('should explain how to investigate a failure of every check kind', () => {
    for (const text of Object.values(INVESTIGATION_BY_KIND))
      expect(text.length).toBeGreaterThan(20);
  });
});
