import { TestBed } from '@angular/core/testing';
import { EvaluationResult, ExerciseAnswer } from '../models/exercise.model';
import {
  LocalStorageProgressStore,
  PROFILES_KEY,
  profileDataKey,
  PROGRESS_STORE,
} from './progress-store';
import { ProgressService } from './progress.service';

const exercise = { id: 'ex-1', courseSlug: 'html-basico' };
const answer: ExerciseAnswer = { type: 'multiple-choice', optionId: 'a' };
const result = (status: EvaluationResult['status'], score: number): EvaluationResult => ({
  exerciseId: 'ex-1',
  status,
  score,
  criteria: [{ id: 'c', description: 'c', passed: status === 'passed' }],
  errors: [],
  console: [],
  suggestions: [],
  evaluatedAt: '2026-01-01T10:00:00.000Z',
});

describe('ProgressService', () => {
  let storage: Storage;

  function create(): ProgressService {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [{ provide: PROGRESS_STORE, useValue: new LocalStorageProgressStore(storage) }],
    });
    return TestBed.inject(ProgressService);
  }

  beforeEach(() => {
    const map = new Map<string, string>();
    storage = {
      getItem: (k: string) => map.get(k) ?? null,
      setItem: (k: string, v: string) => void map.set(k, v),
      removeItem: (k: string) => void map.delete(k),
      clear: () => map.clear(),
      key: () => null,
      get length() {
        return map.size;
      },
    };
  });

  it('should start without fake data and create a local profile on the first save', () => {
    const service = create();
    expect(service.profiles()).toEqual([]);
    expect(service.progressOf('ex-1')).toBeUndefined();
    service.recordAttempt(exercise, answer, result('failed', 0));
    expect(service.activeProfile()?.name).toBe('Meu perfil');
    expect(storage.getItem(PROFILES_KEY)).not.toBeNull();
  });

  it('should track attempts, last result, best score and completion', () => {
    const service = create();
    service.recordAttempt(exercise, answer, result('partial', 50));
    service.recordAttempt(exercise, answer, result('failed', 0));
    let entry = service.progressOf('ex-1')!;
    expect(entry.attempts).toBe(2);
    expect(entry.lastAttempt.status).toBe('failed');
    expect(entry.bestScore).toBe(50);
    expect(entry.completed).toBe(false);
    service.recordAttempt(exercise, answer, result('passed', 100));
    service.recordAttempt(exercise, answer, result('failed', 0));
    entry = service.progressOf('ex-1')!;
    expect(entry.completed).toBe(true);
    expect(entry.completedAt).toBe('2026-01-01T10:00:00.000Z');
    expect(entry.bestScore).toBe(100);
    expect(entry.lastAnswer).toEqual(answer);
  });

  it('should survive a reload (new service instance reading the same storage)', () => {
    create().recordAttempt(exercise, answer, result('passed', 100));
    const reloaded = create();
    expect(reloaded.progressOf('ex-1')?.completed).toBe(true);
    expect(reloaded.activeProfile()?.name).toBe('Meu perfil');
  });

  it('should keep progress separated per local profile', () => {
    const service = create();
    service.recordAttempt(exercise, answer, result('passed', 100));
    const first = service.activeProfile()!.id;
    const second = service.createProfile('Bia').id;
    expect(service.progressOf('ex-1')).toBeUndefined();
    service.selectProfile(first);
    expect(service.progressOf('ex-1')?.completed).toBe(true);
    service.removeProfile(second);
    expect(storage.getItem(profileDataKey(second))).toBeNull();
  });

  it('should save and clear lab drafts', () => {
    const service = create();
    service.saveLabDraft('html-basico/aula', { html: '<p>oi</p>' });
    expect(create().labDraft('html-basico/aula')).toEqual({ html: '<p>oi</p>' });
    const again = create();
    again.clearLabDraft('html-basico/aula');
    expect(create().labDraft('html-basico/aula')).toBeUndefined();
  });

  it('should ignore corrupted storage', () => {
    storage.setItem(PROFILES_KEY, '{nao e json');
    expect(create().profiles()).toEqual([]);
    storage.setItem(
      PROFILES_KEY,
      JSON.stringify({ activeId: 'x', profiles: [{ id: 'x', name: 'A' }] }),
    );
    storage.setItem(profileDataKey('x'), JSON.stringify({ version: 99 }));
    const service = create();
    expect(service.activeProfile()?.id).toBe('x');
    expect(service.exercises()).toEqual({});
  });
  describe('projetos', () => {
    const C = 'html-basico';
    const P = 'pagina-pessoal';

    it('should go from started to submitted to completed, without grades', () => {
      const service = create();
      expect(service.projectProgress(C, P)).toBeUndefined();
      service.startProject(C, P);
      service.startProject(C, P);
      const started = service.projectProgress(C, P)!;
      expect(started.checkedCriteria).toEqual([]);
      expect(started.submittedAt).toBeUndefined();
      expect(service.courses()[C]).toBeDefined();

      expect(service.completeProject(C, P, 2)).toBe(false);
      expect(service.submitProject(C, P, '   ')).toContain('Informe');
      expect(service.submitProject(C, P, 'x'.repeat(501))).toContain('500');
      expect(service.submitProject(C, P, ' github.com/aluno/pagina ')).toBeNull();
      expect(service.projectProgress(C, P)!.delivery).toBe('github.com/aluno/pagina');

      service.setProjectCriterion(C, P, 1, true);
      expect(service.completeProject(C, P, 2)).toBe(false);
      service.setProjectCriterion(C, P, 0, true);
      expect(service.projectProgress(C, P)!.checkedCriteria).toEqual([0, 1]);
      expect(service.completeProject(C, P, 2)).toBe(true);
      expect(service.projectProgress(C, P)!.completedAt).toBeDefined();

      const types = service.activity().map((e) => e.type);
      expect(types).toContain('project-started');
      expect(types).toContain('project-submitted');
      expect(types).toContain('project-completed');
      expect(types.filter((t) => t === 'project-started').length).toBe(1);
    });

    it('should reopen when a criterion is unchecked or on request, keeping the delivery', () => {
      const service = create();
      service.submitProject(C, P, 'pasta pagina-pessoal');
      service.setProjectCriterion(C, P, 0, true);
      expect(service.completeProject(C, P, 1)).toBe(true);
      service.setProjectCriterion(C, P, 0, false);
      expect(service.projectProgress(C, P)!.completedAt).toBeUndefined();
      service.setProjectCriterion(C, P, 0, true);
      service.completeProject(C, P, 1);
      service.reopenProject(C, P);
      const p = service.projectProgress(C, P)!;
      expect(p.completedAt).toBeUndefined();
      expect(p.submittedAt).toBeDefined();
      expect(p.delivery).toBe('pasta pagina-pessoal');
    });

    it('should persist projects per profile', () => {
      const service = create();
      service.startProject(C, P);
      const again = create();
      expect(again.projectProgress(C, P)).toBeDefined();
      again.createProfile('Outra pessoa');
      expect(again.projectProgress(C, P)).toBeUndefined();
    });
  });
});
