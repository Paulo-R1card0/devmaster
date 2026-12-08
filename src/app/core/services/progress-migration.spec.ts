import { PROGRESS_SCHEMA_VERSION } from '../models/progress.model';
import { courseOfExercise, migrateProfileData } from './progress-migration';

const COURSES = ['html-basico', 'html-intermediario', 'css-basico'];

/** Progresso salvo pela Etapa 5 (versão 1), como está no navegador dos alunos. */
const V1 = {
  version: 1,
  exercises: {
    'html-basico-primeiro-documento': {
      exerciseId: 'html-basico-primeiro-documento',
      attempts: 3,
      lastAttempt: {
        at: '2026-11-20T10:00:00.000Z',
        status: 'passed',
        score: 100,
        passedCriteria: 4,
        totalCriteria: 4,
      },
      lastAnswer: { type: 'write-code', files: { html: '<h1>Oi</h1>' } },
      bestScore: 100,
      completed: true,
      completedAt: '2026-11-19T09:00:00.000Z',
    },
    'css-basico-completar-regra': {
      exerciseId: 'css-basico-completar-regra',
      attempts: 1,
      lastAttempt: {
        at: '2026-11-21T08:00:00.000Z',
        status: 'partial',
        score: 50,
        passedCriteria: 1,
        totalCriteria: 2,
      },
      lastAnswer: { type: 'complete-code', blanks: { seletor: 'h1' } },
      bestScore: 50,
      completed: false,
    },
  },
  labDrafts: { 'html-basico/aula': { html: '<p>rascunho</p>' } },
};

describe('migrateProfileData', () => {
  it('should migrate version 1 data without losing exercises or drafts', () => {
    const result = migrateProfileData(structuredClone(V1), COURSES);
    expect(result.migratedFrom).toBe(1);
    expect(result.issue).toBeUndefined();
    const data = result.data!;
    expect(data.version).toBe(PROGRESS_SCHEMA_VERSION);
    expect(Object.keys(data.exercises)).toEqual(Object.keys(V1.exercises));
    expect(data.exercises['html-basico-primeiro-documento']).toMatchObject({
      courseSlug: 'html-basico',
      attempts: 3,
      bestScore: 100,
      completed: true,
      completedAt: '2026-11-19T09:00:00.000Z',
      lastAnswer: { type: 'write-code', files: { html: '<h1>Oi</h1>' } },
    });
    expect(data.labDrafts).toEqual(V1.labDrafts);
  });

  it('should derive started courses from known dates and never invent history', () => {
    const data = migrateProfileData(structuredClone(V1), COURSES).data!;
    expect(data.courses['html-basico']).toEqual({
      courseSlug: 'html-basico',
      startedAt: '2026-11-19T09:00:00.000Z',
      lastActivityAt: '2026-11-20T10:00:00.000Z',
    });
    expect(data.courses['css-basico'].startedAt).toBe('2026-11-21T08:00:00.000Z');
    // Nada de eventos retroativos nem aulas concluídas inventadas.
    expect(data.activity).toEqual([]);
    expect(data.lessons).toEqual({});
  });

  it('should identify the course by the longest matching prefix', () => {
    expect(courseOfExercise('html-intermediario-x', COURSES)).toBe('html-intermediario');
    expect(courseOfExercise('html-basico-x', COURSES)).toBe('html-basico');
    expect(courseOfExercise('outro-x', COURSES)).toBe('');
  });

  it('should drop invalid entries and keep the rest (repaired)', () => {
    const raw = structuredClone(V1) as Record<string, unknown>;
    (raw['exercises'] as Record<string, unknown>)['quebrado'] = { exerciseId: 'quebrado' };
    (raw['labDrafts'] as Record<string, unknown>)['ruim'] = { html: 42 };
    const result = migrateProfileData(raw, COURSES);
    expect(result.issue).toBe('repaired');
    expect(result.dropped).toBe(2);
    expect(Object.keys(result.data!.exercises)).toHaveLength(2);
    expect(result.data!.labDrafts['ruim']).toBeUndefined();
  });

  it('should validate version 2 data and remove duplicated events', () => {
    const event = {
      id: 'lesson-started:html-basico/a',
      type: 'lesson-started',
      at: '2026-12-01T10:00:00.000Z',
      profileId: 'p',
      courseSlug: 'html-basico',
      lessonSlug: 'a',
    };
    const result = migrateProfileData(
      {
        version: 2,
        exercises: {},
        exerciseViews: {},
        lessons: {
          'html-basico/a': {
            courseSlug: 'html-basico',
            lessonSlug: 'a',
            startedAt: '2026-12-01T10:00:00.000Z',
            lastAccessAt: '2026-12-01T10:00:00.000Z',
          },
          'chave/errada': { courseSlug: 'x', lessonSlug: 'y', startedAt: 'x', lastAccessAt: 'y' },
        },
        courses: {},
        activity: [event, event, { id: 'x', type: 'desconhecido' }],
        labDrafts: {},
      },
      COURSES,
    );
    expect(result.migratedFrom).toBeUndefined();
    expect(result.issue).toBe('repaired');
    expect(Object.keys(result.data!.lessons)).toEqual(['html-basico/a']);
    expect(result.data!.activity).toHaveLength(1);
  });

  it('should refuse unknown versions and unreadable content', () => {
    expect(migrateProfileData({ version: 99 }, COURSES)).toMatchObject({
      data: null,
      issue: 'unsupported-version',
    });
    expect(migrateProfileData('texto', COURSES)).toMatchObject({ data: null, issue: 'corrupted' });
    expect(migrateProfileData({ version: 0 }, COURSES)).toMatchObject({ issue: 'corrupted' });
    expect(migrateProfileData(null, COURSES)).toEqual({ data: null, dropped: 0 });
  });
  it('should start version 2 data saved before projects existed with no projects', () => {
    const result = migrateProfileData({ version: 2, exercises: {}, activity: [] }, COURSES);
    expect(result.data?.projects).toEqual({});
    expect(result.issue).toBeUndefined();
  });

  it('should keep valid projects and drop invalid ones', () => {
    const at = '2026-12-01T10:00:00.000Z';
    const result = migrateProfileData(
      {
        version: 2,
        projects: {
          'html-basico/pagina-pessoal': {
            courseSlug: 'html-basico',
            projectSlug: 'pagina-pessoal',
            startedAt: at,
            lastUpdatedAt: at,
            delivery: 'repo',
            submittedAt: at,
            checkedCriteria: [2, 0, 2, -1, 'x'],
            completedAt: at,
          },
          // Concluído sem entrega: a conclusão não é aproveitada.
          'css-basico/cartao-de-perfil': {
            courseSlug: 'css-basico',
            projectSlug: 'cartao-de-perfil',
            startedAt: at,
            lastUpdatedAt: at,
            completedAt: at,
          },
          'css-basico/outro': { courseSlug: 'css-basico', projectSlug: 'diferente', startedAt: at },
        },
      },
      COURSES,
    );
    const projects = result.data!.projects;
    expect(projects['html-basico/pagina-pessoal'].checkedCriteria).toEqual([0, 2]);
    expect(projects['html-basico/pagina-pessoal'].completedAt).toBe(at);
    expect(projects['css-basico/cartao-de-perfil'].completedAt).toBeUndefined();
    expect(projects['css-basico/cartao-de-perfil'].checkedCriteria).toEqual([]);
    expect(projects['css-basico/outro']).toBeUndefined();
    expect(result.issue).toBe('repaired');
  });
});
