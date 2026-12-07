import { TestBed } from '@angular/core/testing';
import { PUBLISHED_LESSONS_SOURCE } from '../data/lessons/published-lessons';
import { EvaluationResult, ExerciseAnswer } from '../models/exercise.model';
import { ProfileData } from '../models/progress.model';
import {
  backupKey,
  LocalStorageProgressStore,
  profileDataKey,
  PROFILES_KEY,
  PROGRESS_STORE,
} from './progress-store';
import { PROGRESS_CLOCK, ProgressService } from './progress.service';

/** Armazenamento em memória que sobrevive à "recarga" (nova instância do serviço). */
function memoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, v),
    removeItem: (k: string) => void map.delete(k),
    clear: () => map.clear(),
    key: (i: number) => [...map.keys()][i] ?? null,
    get length() {
      return map.size;
    },
  };
}

const exercise = { id: 'html-basico-ex', courseSlug: 'html-basico', lessonSlug: 'l1' };
const answer: ExerciseAnswer = { type: 'multiple-choice', optionId: 'a' };
const result = (
  status: EvaluationResult['status'],
  score: number,
  at: string,
): EvaluationResult => ({
  exerciseId: exercise.id,
  status,
  score,
  criteria: [{ id: 'c', description: 'c', passed: status === 'passed' }],
  errors: [],
  console: [],
  suggestions: [],
  evaluatedAt: at,
});

describe('Progresso de aprendizagem (ProgressService)', () => {
  let storage: Storage;
  let now: Date;
  let published: Record<string, string[]>;

  function create(): ProgressService {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        { provide: PROGRESS_STORE, useValue: new LocalStorageProgressStore(storage) },
        { provide: PROGRESS_CLOCK, useValue: () => now },
        {
          provide: PUBLISHED_LESSONS_SOURCE,
          useValue: (slug: string) => new Set(published[slug] ?? []),
        },
      ],
    });
    return TestBed.inject(ProgressService);
  }

  const at = (iso: string) => (now = new Date(iso));
  const types = (s: ProgressService) => s.activity().map((e) => e.type);

  beforeEach(() => {
    storage = memoryStorage();
    published = { 'html-basico': ['l1', 'l2'], 'css-basico': ['c1'] };
    at('2026-12-01T10:00:00.000Z');
  });

  describe('aulas', () => {
    it('should register access without completing the lesson', () => {
      const s = create();
      s.recordLessonAccess('html-basico', 'l1');
      const lesson = s.lessonProgress('html-basico', 'l1')!;
      expect(lesson.startedAt).toBe('2026-12-01T10:00:00.000Z');
      expect(lesson.completedAt).toBeUndefined();
      expect(s.courses()['html-basico'].startedAt).toBe('2026-12-01T10:00:00.000Z');
      expect(types(s)).toEqual(['lesson-started', 'course-started']);
    });

    it('should keep the start date and update the last access on later visits', () => {
      const s = create();
      s.recordLessonAccess('html-basico', 'l1');
      at('2026-12-01T11:00:00.000Z');
      s.recordLessonAccess('html-basico', 'l1');
      const lesson = s.lessonProgress('html-basico', 'l1')!;
      expect(lesson.startedAt).toBe('2026-12-01T10:00:00.000Z');
      expect(lesson.lastAccessAt).toBe('2026-12-01T11:00:00.000Z');
      // Mesmo dia: nenhum evento novo (sem duplicação).
      expect(s.activity()).toHaveLength(2);
      at('2026-12-03T09:00:00.000Z');
      s.recordLessonAccess('html-basico', 'l1');
      s.recordLessonAccess('html-basico', 'l1');
      expect(types(s).filter((t) => t === 'lesson-accessed')).toHaveLength(1);
      expect(s.courses()['html-basico'].lastActivityAt).toBe('2026-12-03T09:00:00.000Z');
    });

    it('should complete a lesson only on explicit request and keep it on later visits', () => {
      const s = create();
      s.recordLessonAccess('html-basico', 'l1');
      expect(s.completeLesson('html-basico', 'l1')).toBe(true);
      at('2026-12-02T10:00:00.000Z');
      s.recordLessonAccess('html-basico', 'l1');
      const lesson = s.lessonProgress('html-basico', 'l1')!;
      expect(lesson.completedAt).toBe('2026-12-01T10:00:00.000Z');
      expect(lesson.lastAccessAt).toBe('2026-12-02T10:00:00.000Z');
      // Concluir de novo não duplica o evento.
      s.completeLesson('html-basico', 'l1');
      expect(types(s).filter((t) => t === 'lesson-completed')).toHaveLength(1);
    });

    it('should not complete lessons without published content', () => {
      const s = create();
      expect(s.canComplete('html-basico', 'l9')).toBe(false);
      expect(s.completeLesson('html-basico', 'l9')).toBe(false);
      expect(s.lessonProgress('html-basico', 'l9')).toBeUndefined();
    });

    it('should reopen a completed lesson for review', () => {
      const s = create();
      s.completeLesson('html-basico', 'l1');
      at('2026-12-01T12:00:00.000Z');
      s.reopenLesson('html-basico', 'l1');
      expect(s.lessonProgress('html-basico', 'l1')!.completedAt).toBeUndefined();
      expect(types(s)[0]).toBe('lesson-reopened');
    });
  });

  describe('cursos', () => {
    it('should register course completion once all published lessons are completed', () => {
      const s = create();
      s.completeLesson('html-basico', 'l1');
      expect(s.courses()['html-basico'].completedAt).toBeUndefined();
      at('2026-12-01T11:00:00.000Z');
      s.completeLesson('html-basico', 'l2');
      expect(s.courses()['html-basico']).toMatchObject({
        completedAt: '2026-12-01T11:00:00.000Z',
        completedWithLessons: 2,
      });
      expect(types(s).filter((t) => t === 'course-completed')).toHaveLength(1);
      expect(types(s).filter((t) => t === 'course-started')).toHaveLength(1);
    });

    it('should clear the completion when a lesson is reopened', () => {
      const s = create();
      s.completeLesson('html-basico', 'l1');
      s.completeLesson('html-basico', 'l2');
      s.reopenLesson('html-basico', 'l2');
      expect(s.courses()['html-basico'].completedAt).toBeUndefined();
      at('2026-12-02T10:00:00.000Z');
      s.completeLesson('html-basico', 'l2');
      expect(types(s).filter((t) => t === 'course-completed')).toHaveLength(2);
    });

    it('should register a new completion after new lessons are published', () => {
      let s = create();
      s.completeLesson('html-basico', 'l1');
      s.completeLesson('html-basico', 'l2');
      published['html-basico'] = ['l1', 'l2', 'l3'];
      s = create();
      at('2026-12-05T10:00:00.000Z');
      s.completeLesson('html-basico', 'l3');
      expect(s.courses()['html-basico']).toMatchObject({
        completedAt: '2026-12-05T10:00:00.000Z',
        completedWithLessons: 3,
      });
    });
  });

  describe('exercícios', () => {
    it('should tell views, attempts and completion apart', () => {
      const s = create();
      s.recordExerciseView(exercise);
      expect(s.exerciseViews()[exercise.id].firstViewedAt).toBe('2026-12-01T10:00:00.000Z');
      expect(s.progressOf(exercise.id)).toBeUndefined();
      expect(s.activity()).toEqual([]);

      s.recordAttempt(exercise, answer, result('partial', 50, '2026-12-01T10:01:00.000Z'));
      expect(s.progressOf(exercise.id)).toMatchObject({ attempts: 1, completed: false });
      expect(types(s)).toEqual(['exercise-attempted', 'course-started']);

      s.recordAttempt(exercise, answer, result('passed', 100, '2026-12-01T10:02:00.000Z'));
      s.recordAttempt(exercise, answer, result('failed', 0, '2026-12-01T10:03:00.000Z'));
      const entry = s.progressOf(exercise.id)!;
      expect(entry).toMatchObject({
        attempts: 3,
        bestScore: 100,
        completed: true,
        completedAt: '2026-12-01T10:02:00.000Z',
        courseSlug: 'html-basico',
      });
      expect(entry.lastAttempt.at).toBe('2026-12-01T10:03:00.000Z');
      expect(types(s).filter((t) => t === 'exercise-completed')).toHaveLength(1);
      expect(types(s).filter((t) => t === 'exercise-best-score')).toHaveLength(1);
      expect(types(s).filter((t) => t === 'exercise-attempted')).toHaveLength(3);
      expect(s.courses()['html-basico'].lastActivityAt).toBe('2026-12-01T10:03:00.000Z');
    });
  });

  describe('laboratório', () => {
    it('should register lab use at most once per lesson per day', () => {
      const s = create();
      s.recordLabUse('html-basico', 'l1');
      s.recordLabUse('html-basico', 'l1');
      expect(types(s).filter((t) => t === 'lab-used')).toHaveLength(1);
      at('2026-12-02T10:00:00.000Z');
      s.recordLabUse('html-basico', 'l1');
      expect(types(s).filter((t) => t === 'lab-used')).toHaveLength(2);
    });
  });

  describe('persistência e perfis', () => {
    it('should recover everything after a reload', () => {
      const s = create();
      s.recordLessonAccess('html-basico', 'l1');
      s.completeLesson('html-basico', 'l1');
      s.recordAttempt(exercise, answer, result('passed', 100, '2026-12-01T10:05:00.000Z'));
      const reloaded = create();
      expect(reloaded.lessonProgress('html-basico', 'l1')?.completedAt).toBeDefined();
      expect(reloaded.progressOf(exercise.id)?.completed).toBe(true);
      expect(reloaded.activity()).toEqual(s.activity());
      expect(reloaded.courses()).toEqual(s.courses());
    });

    it('should keep lessons, courses, history and drafts separated per profile', () => {
      const s = create();
      s.completeLesson('html-basico', 'l1');
      s.saveLabDraft('html-basico/l1', { html: '<p>A</p>' });
      const first = s.activeProfile()!.id;
      const second = s.createProfile('Bia').id;
      expect(s.lessons()).toEqual({});
      expect(s.activity()).toEqual([]);
      expect(s.labDraft('html-basico/l1')).toBeUndefined();
      s.recordLessonAccess('css-basico', 'c1');
      expect(s.activity().every((e) => e.profileId === second)).toBe(true);
      s.selectProfile(first);
      expect(s.lessonProgress('html-basico', 'l1')?.completedAt).toBeDefined();
      expect(s.courses()['css-basico']).toBeUndefined();
      expect(s.activity().every((e) => e.profileId === first)).toBe(true);
      expect(s.labDraft('html-basico/l1')).toEqual({ html: '<p>A</p>' });
    });

    it('should migrate Etapa 5 data on load, keeping a backup of the original', () => {
      const v1 = JSON.stringify({
        version: 1,
        exercises: {},
        labDrafts: { 'html-basico/l1': { html: '<p>antigo</p>' } },
      });
      storage.setItem(
        PROFILES_KEY,
        JSON.stringify({ activeId: 'p1', profiles: [{ id: 'p1', name: 'Ana', createdAt: '' }] }),
      );
      storage.setItem(profileDataKey('p1'), v1);
      const s = create();
      expect(s.activeProfile()?.name).toBe('Ana');
      expect(s.labDraft('html-basico/l1')).toEqual({ html: '<p>antigo</p>' });
      expect(storage.getItem(backupKey('p1'))).toBe(v1);
      expect((JSON.parse(storage.getItem(profileDataKey('p1'))!) as ProfileData).version).toBe(2);
      expect(s.storageNotice()).toBeNull();
    });

    it('should keep a copy of unreadable data before starting over', () => {
      storage.setItem(
        PROFILES_KEY,
        JSON.stringify({ activeId: 'p1', profiles: [{ id: 'p1', name: 'Ana', createdAt: '' }] }),
      );
      storage.setItem(profileDataKey('p1'), '{corrompido');
      const s = create();
      expect(s.storageNotice()).toBe('corrupted');
      s.recordLessonAccess('html-basico', 'l1');
      expect(storage.getItem(backupKey('p1'))).toBe('{corrompido');
      expect(create().lessonProgress('html-basico', 'l1')).toBeDefined();
    });

    it('should never overwrite data saved by a newer version', () => {
      const future = JSON.stringify({ version: 99, futuro: true });
      storage.setItem(
        PROFILES_KEY,
        JSON.stringify({ activeId: 'p1', profiles: [{ id: 'p1', name: 'Ana', createdAt: '' }] }),
      );
      storage.setItem(profileDataKey('p1'), future);
      const s = create();
      expect(s.storageNotice()).toBe('unsupported-version');
      s.recordLessonAccess('html-basico', 'l1');
      expect(s.lessonProgress('html-basico', 'l1')).toBeDefined();
      expect(storage.getItem(profileDataKey('p1'))).toBe(future);
    });

    it('should not overwrite the original when no backup can be made', () => {
      storage.setItem(
        PROFILES_KEY,
        JSON.stringify({ activeId: 'p1', profiles: [{ id: 'p1', name: 'Ana', createdAt: '' }] }),
      );
      storage.setItem(profileDataKey('p1'), '{corrompido');
      const setItem = storage.setItem.bind(storage);
      storage.setItem = (k: string, v: string) => {
        if (k === backupKey('p1')) throw new Error('QuotaExceededError');
        setItem(k, v);
      };
      const s = create();
      expect(s.storageNotice()).toBe('read-only');
      s.recordLessonAccess('html-basico', 'l1');
      expect(storage.getItem(profileDataKey('p1'))).toBe('{corrompido');
    });

    it('should cap the history and keep the newest events first', () => {
      const s = create();
      for (let i = 0; i < 320; i++) {
        at(new Date(Date.UTC(2026, 11, 1, 0, i)).toISOString());
        s.recordAttempt(exercise, answer, result('failed', 0, now.toISOString()));
      }
      expect(s.activity().length).toBe(300);
      expect(s.activity()[0].at > s.activity()[299].at).toBe(true);
    });
  });
});
