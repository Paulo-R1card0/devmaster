import { TestBed } from '@angular/core/testing';
import { PUBLISHED_LESSONS } from '../data/lessons/published-lessons';
import { preferencesKey } from '../preferences/preferences-store';
import { PreferencesService } from '../preferences/preferences.service';
import { backupKey, PROFILES_KEY, profileDataKey } from '../services/progress-store';
import { ProgressService } from '../services/progress.service';
import { initialsOf } from './avatars';
import { validateProfileName } from './profile-validation';
import { SessionService } from './session.service';

const LESSON = PUBLISHED_LESSONS['html-basico'][0];

describe('Sessão e perfis locais', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => localStorage.clear());

  function setup() {
    TestBed.configureTestingModule({});
    return {
      session: TestBed.inject(SessionService),
      progress: TestBed.inject(ProgressService),
      prefs: TestBed.inject(PreferencesService),
    };
  }

  it('should start without a session and never present it as an online account', () => {
    const { session } = setup();
    expect(session.session()).toEqual({ status: 'none', identity: null });
    session.createProfile('Ana');
    const current = session.session();
    expect(current.status).toBe('local');
    expect(current.identity).toMatchObject({ kind: 'local', displayName: 'Ana' });
    expect(Object.keys(current.identity!)).not.toContain('email');
  });

  describe('criação', () => {
    it('should create and activate a profile with a valid name', () => {
      const { session } = setup();
      expect(session.createProfile('  Ana   Clara ')).toBeNull();
      expect(session.identity()?.displayName).toBe('Ana Clara');
      expect(session.profiles().length).toBe(1);
    });

    it('should reject empty, short, long, control-character and duplicate names', () => {
      const { session } = setup();
      session.createProfile('Ana');
      expect(session.createProfile('   ')).toBe('Informe um nome para o perfil.');
      expect(session.createProfile('A')).toBe('O nome precisa ter pelo menos 2 caracteres.');
      expect(session.createProfile('x'.repeat(41))).toBe(
        'O nome pode ter no máximo 40 caracteres.',
      );
      expect(session.createProfile('Bia\nSouza')).toContain('quebras de linha');
      expect(session.createProfile('ANA')).toBe(
        'Já existe um perfil com esse nome neste navegador.',
      );
      expect(session.profiles().length).toBe(1);
    });
  });

  describe('edição', () => {
    it('should rename and change the avatar keeping the id and all progress', () => {
      const { session, progress } = setup();
      session.createProfile('Ana');
      const id = session.identity()!.profileId;
      progress.recordLessonAccess('html-basico', LESSON);
      progress.completeLesson('html-basico', LESSON);

      expect(session.updateProfile(id, { displayName: 'Ana Souza', avatar: 'rocket' })).toBeNull();
      expect(session.profiles().length).toBe(1);
      expect(session.identity()).toMatchObject({
        profileId: id,
        displayName: 'Ana Souza',
        avatar: 'rocket',
      });
      expect(progress.lessonProgress('html-basico', LESSON)?.completedAt).toBeTruthy();
      const saved = JSON.parse(localStorage.getItem(PROFILES_KEY)!);
      expect(saved.profiles).toEqual([
        expect.objectContaining({ id, name: 'Ana Souza', avatar: 'rocket' }),
      ]);
    });

    it('should keep the avatar after a reload and go back to initials', () => {
      let { session } = setup();
      session.createProfile('Ana');
      const id = session.identity()!.profileId;
      session.updateProfile(id, { avatar: 'star' });
      TestBed.resetTestingModule();
      ({ session } = setup());
      expect(session.identity()?.avatar).toBe('star');
      session.updateProfile(id, { avatar: 'iniciais' });
      expect(session.identity()?.avatar).toBeUndefined();
    });

    it('should refuse invalid edits without changing anything', () => {
      const { session } = setup();
      session.createProfile('Ana');
      session.createProfile('Bia');
      const bia = session.identity()!.profileId;
      expect(session.updateProfile(bia, { displayName: 'ana' })).toContain('Já existe');
      expect(session.updateProfile(bia, { displayName: '' })).toBe(
        'Informe um nome para o perfil.',
      );
      expect(session.updateProfile('nao-existe', { displayName: 'Caio' })).toBe(
        'Perfil não encontrado.',
      );
      expect(session.updateProfile(bia, { avatar: 'dragao' as never })).toBe('Avatar inválido.');
      expect(session.identity()?.displayName).toBe('Bia');
      // O próprio nome (outra caixa) é aceito na edição.
      expect(session.updateProfile(bia, { displayName: 'BIA' })).toBeNull();
    });
  });

  describe('alternância e isolamento', () => {
    it('should switch profiles without mixing progress, drafts and preferences', () => {
      const { session, progress, prefs } = setup();
      session.createProfile('Ana');
      const ana = session.identity()!.profileId;
      progress.recordLessonAccess('html-basico', LESSON);
      progress.saveLabDraft('html-basico/x', { html: '<p>Ana</p>', css: '', javascript: '' });
      prefs.update({ theme: 'monochrome' });

      session.createProfile('Bia');
      expect(progress.lessons()).toEqual({});
      expect(progress.labDraft('html-basico/x')).toBeUndefined();
      expect(progress.activity()).toEqual([]);
      expect(prefs.theme()).toBe('devmaster-blue');

      session.switchProfile(ana);
      expect(Object.keys(progress.lessons())).toEqual([`html-basico/${LESSON}`]);
      expect(progress.labDraft('html-basico/x')?.html).toBe('<p>Ana</p>');
      expect(prefs.theme()).toBe('monochrome');
    });
  });

  describe('exclusão', () => {
    it('should delete only the chosen profile and its own data', () => {
      const { session, progress, prefs } = setup();
      session.createProfile('Ana');
      const ana = session.identity()!.profileId;
      progress.recordLessonAccess('html-basico', LESSON);
      prefs.update({ theme: 'monochrome' });
      localStorage.setItem(backupKey(ana), '{}');
      session.createProfile('Bia');
      const bia = session.identity()!.profileId;
      progress.recordLessonAccess('html-basico', LESSON);
      prefs.update({ motion: 'reduce' });

      session.deleteProfile(ana);
      expect(session.profiles().map((p) => p.name)).toEqual(['Bia']);
      expect(session.identity()?.profileId).toBe(bia);
      for (const key of [profileDataKey(ana), backupKey(ana), preferencesKey(ana)]) {
        expect(localStorage.getItem(key)).toBeNull();
      }
      expect(localStorage.getItem(profileDataKey(bia))).not.toBeNull();
      expect(JSON.parse(localStorage.getItem(preferencesKey(bia))!).motion).toBe('reduce');
      expect(Object.keys(progress.lessons()).length).toBe(1);
    });

    it('should move to another profile when the active one is deleted', () => {
      const { session } = setup();
      session.createProfile('Ana');
      const ana = session.identity()!.profileId;
      session.createProfile('Bia');
      const bia = session.identity()!.profileId;
      session.deleteProfile(bia);
      expect(session.identity()?.profileId).toBe(ana);
      session.deleteProfile(ana);
      expect(session.session().status).toBe('none');
    });

    it('should ignore unknown ids', () => {
      const { session } = setup();
      session.createProfile('Ana');
      session.deleteProfile('desconhecido');
      expect(session.profiles().length).toBe(1);
    });
  });

  it('should validate names and build initials for the avatar', () => {
    expect(validateProfileName('Ana', [])).toBeNull();
    expect(validateProfileName('Ana', [{ id: '1', name: 'ana', createdAt: '' }], '1')).toBeNull();
    expect(initialsOf('Ana Clara Souza')).toBe('AS');
    expect(initialsOf('ana')).toBe('A');
    expect(initialsOf('  ')).toBe('?');
  });
});
