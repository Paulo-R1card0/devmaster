import { TestBed } from '@angular/core/testing';
import { PROFILES_KEY } from '../services/progress-store';
import { ProgressService } from '../services/progress.service';
import {
  LocalStoragePreferencesStore,
  PREFERENCES_STORE,
  preferencesKey,
} from './preferences-store';
import { defaultPreferences, normalizePreferences } from './preferences.model';
import { PreferencesService } from './preferences.service';

const stored = (id: string) => JSON.parse(localStorage.getItem(preferencesKey(id)) ?? 'null');

describe('Preferências', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => localStorage.clear());

  describe('normalizePreferences', () => {
    it('should use the defaults (DevMaster Blue) when nothing is saved', () => {
      expect(defaultPreferences()).toEqual({
        version: 1,
        theme: 'devmaster-blue',
        motion: 'system',
        confirmDestructive: true,
      });
      expect(normalizePreferences({}).preferences).toEqual(defaultPreferences());
    });

    it('should fix invalid values one by one and report it', () => {
      const result = normalizePreferences({
        version: 1,
        theme: 'neon',
        motion: 'reduce',
        confirmDestructive: 'sim',
      });
      expect(result.issue).toBe('invalid-values');
      expect(result.preferences).toEqual({ ...defaultPreferences(), motion: 'reduce' });
    });

    it('should treat unreadable data as corrupted', () => {
      expect(normalizePreferences(null).issue).toBe('corrupted');
      expect(normalizePreferences([1, 2]).issue).toBe('corrupted');
      expect(normalizePreferences('monochrome').preferences.theme).toBe('devmaster-blue');
    });

    it('should migrate data without a version and keep valid fields', () => {
      const result = normalizePreferences({ theme: 'monochrome' });
      expect(result.migratedFrom).toBe(0);
      expect(result.issue).toBeUndefined();
      expect(result.preferences.theme).toBe('monochrome');
    });

    it('should not discard preferences saved by a newer version', () => {
      const result = normalizePreferences({ version: 9, theme: 'monochrome', extra: true });
      expect(result.issue).toBe('unsupported-version');
      expect(result.preferences.theme).toBe('monochrome');
    });
  });

  describe('LocalStoragePreferencesStore', () => {
    it('should save, load and remove the preferences of one profile only', () => {
      const store = new LocalStoragePreferencesStore(localStorage);
      store.save('a', { ...defaultPreferences(), theme: 'monochrome' });
      store.save('b', defaultPreferences());
      expect(store.load('a').preferences.theme).toBe('monochrome');
      expect(store.load('a').stored).toBe(true);
      store.remove('a');
      expect(store.load('a')).toEqual({
        preferences: defaultPreferences(),
        stored: false,
        writable: true,
      });
      expect(store.load('b').stored).toBe(true);
    });

    it('should survive corrupted JSON and unavailable storage', () => {
      localStorage.setItem(preferencesKey('a'), '{quebrado');
      const store = new LocalStoragePreferencesStore(localStorage);
      expect(store.load('a').issue).toBe('corrupted');
      expect(store.load('a').preferences).toEqual(defaultPreferences());
      const none = new LocalStoragePreferencesStore(null);
      expect(none.save('a', defaultPreferences())).toBe(false);
      expect(none.load('a').preferences).toEqual(defaultPreferences());
    });

    it('should never overwrite preferences from a newer version', () => {
      localStorage.setItem(
        preferencesKey('a'),
        JSON.stringify({ version: 5, theme: 'monochrome' }),
      );
      expect(new LocalStoragePreferencesStore(localStorage).load('a').writable).toBe(false);
    });
  });

  describe('PreferencesService', () => {
    function setup() {
      TestBed.configureTestingModule({});
      return {
        prefs: TestBed.inject(PreferencesService),
        progress: TestBed.inject(ProgressService),
      };
    }

    it('should load the defaults without creating a profile', () => {
      const { prefs } = setup();
      expect(prefs.preferences()).toEqual(defaultPreferences());
      TestBed.tick();
      expect(localStorage.getItem(PROFILES_KEY)).toBeNull();
    });

    it('should create the default profile on the first change and save', () => {
      const { prefs, progress } = setup();
      prefs.update({ theme: 'monochrome', confirmDestructive: false });
      const profile = progress.activeProfile()!;
      expect(profile.name).toBe('Meu perfil');
      expect(prefs.theme()).toBe('monochrome');
      expect(stored(profile.id)).toMatchObject({
        version: 1,
        theme: 'monochrome',
        motion: 'system',
        confirmDestructive: false,
      });
      expect(stored(profile.id).updatedAt).toEqual(expect.any(String));
    });

    it('should keep preferences independent per profile', () => {
      const { prefs, progress } = setup();
      prefs.update({ theme: 'monochrome', motion: 'reduce' });
      const ana = progress.activeProfile()!.id;
      const bia = progress.createProfile('Bia').id;
      expect(prefs.preferences()).toEqual(defaultPreferences());
      prefs.update({ confirmDestructive: false });
      progress.selectProfile(ana);
      expect(prefs.theme()).toBe('monochrome');
      expect(prefs.motion()).toBe('reduce');
      expect(prefs.confirmDestructive()).toBe(true);
      expect(stored(bia)).toMatchObject({ theme: 'devmaster-blue', confirmDestructive: false });
    });

    it('should migrate existing profiles that have no preferences yet', () => {
      localStorage.setItem(
        PROFILES_KEY,
        JSON.stringify({
          activeId: 'velho',
          profiles: [{ id: 'velho', name: 'Antigo', createdAt: '' }],
        }),
      );
      const { prefs } = setup();
      expect(prefs.theme()).toBe('devmaster-blue');
      TestBed.tick();
      expect(stored('velho')).toEqual(defaultPreferences());
    });

    it('should recover after a reload and fix invalid saved values', () => {
      localStorage.setItem(
        PROFILES_KEY,
        JSON.stringify({ activeId: 'p', profiles: [{ id: 'p', name: 'P', createdAt: '' }] }),
      );
      localStorage.setItem(
        preferencesKey('p'),
        JSON.stringify({ version: 1, theme: 'arco-iris', motion: 'reduce' }),
      );
      let { prefs } = setup();
      expect(prefs.issue()).toBe('invalid-values');
      expect(prefs.theme()).toBe('devmaster-blue');
      expect(prefs.motion()).toBe('reduce');
      TestBed.tick();
      expect(stored('p').theme).toBe('devmaster-blue');
      prefs.update({ theme: 'monochrome' });

      TestBed.resetTestingModule();
      ({ prefs } = setup());
      expect(prefs.theme()).toBe('monochrome');
      expect(prefs.motion()).toBe('reduce');
      expect(prefs.issue()).toBeNull();
    });

    it('should keep changes in memory when the storage cannot save them', () => {
      const store = new LocalStoragePreferencesStore(localStorage);
      TestBed.configureTestingModule({
        providers: [
          {
            provide: PREFERENCES_STORE,
            useValue: {
              load: (id: string) => store.load(id),
              save: () => false,
              remove: () => undefined,
            },
          },
        ],
      });
      const prefs = TestBed.inject(PreferencesService);
      prefs.update({ theme: 'monochrome' });
      expect(prefs.theme()).toBe('monochrome');
      expect(prefs.lastSaveFailed()).toBe(true);
    });

    it('should not overwrite preferences of a newer version', () => {
      localStorage.setItem(
        PROFILES_KEY,
        JSON.stringify({ activeId: 'p', profiles: [{ id: 'p', name: 'P', createdAt: '' }] }),
      );
      const raw = JSON.stringify({ version: 7, theme: 'monochrome' });
      localStorage.setItem(preferencesKey('p'), raw);
      const { prefs } = setup();
      expect(prefs.theme()).toBe('monochrome');
      prefs.update({ theme: 'devmaster-blue' });
      TestBed.tick();
      expect(localStorage.getItem(preferencesKey('p'))).toBe(raw);
      expect(prefs.theme()).toBe('devmaster-blue');
    });

    it('should reset to the defaults', () => {
      const { prefs } = setup();
      prefs.update({ theme: 'monochrome', motion: 'reduce', confirmDestructive: false });
      prefs.reset();
      expect(prefs.preferences()).toMatchObject({
        theme: 'devmaster-blue',
        motion: 'system',
        confirmDestructive: true,
      });
    });
  });
});
