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
});
