import { COURSE_RECORDS } from '../data/courses.data';
import {
  ActivityEvent,
  ExerciseProgress,
  LessonProgress,
  lessonKey,
} from '../models/progress.model';
import { toCourse } from './course.service';
import {
  exerciseStats,
  filterAndSortCourses,
  performanceTrend,
  ProgressSnapshot,
  resumeList,
  summarizeCourse,
  summarizeOverall,
} from './progress-summary';

const html = toCourse(COURSE_RECORDS.find((r) => r.slug === 'html-basico')!);
const css = toCourse(COURSE_RECORDS.find((r) => r.slug === 'css-basico')!);
const htmlLessons = html.modules.flatMap((m) => m.lessons);
const cssLessons = css.modules.flatMap((m) => m.lessons);
// Módulo 1 publicado (como na plataforma): 4 aulas em cada curso.
const htmlPublished = new Set(html.modules[0].lessons.map((l) => l.slug));
const cssPublished = new Set(css.modules[0].lessons.map((l) => l.slug));

function lesson(course: string, slug: string, access: string, completed?: string): LessonProgress {
  return {
    courseSlug: course,
    lessonSlug: slug,
    startedAt: access,
    lastAccessAt: access,
    ...(completed ? { completedAt: completed } : {}),
  };
}

function snapshot(
  lessons: LessonProgress[] = [],
  exercises: ExerciseProgress[] = [],
): ProgressSnapshot {
  return {
    lessons: Object.fromEntries(lessons.map((l) => [lessonKey(l.courseSlug, l.lessonSlug), l])),
    courses: {},
    exercises: Object.fromEntries(exercises.map((e) => [e.exerciseId, e])),
  };
}

function exercise(id: string, best: number, completed: boolean, at: string): ExerciseProgress {
  return {
    exerciseId: id,
    courseSlug: id.startsWith('css') ? 'css-basico' : 'html-basico',
    attempts: 2,
    lastAttempt: {
      at,
      status: completed ? 'passed' : 'partial',
      score: best,
      passedCriteria: 1,
      totalCriteria: 2,
    },
    lastAnswer: { type: 'multiple-choice', optionId: 'a' },
    bestScore: best,
    completed,
  };
}

describe('Regras de cálculo do progresso', () => {
  it('should report a course as not started without any activity', () => {
    const s = summarizeCourse(html, snapshot(), htmlPublished);
    expect(s).toMatchObject({
      status: 'not-started',
      percent: 0,
      completedLessons: 0,
      availableLessons: 4,
      registeredLessons: htmlLessons.length,
    });
    expect(s.continueAt?.lesson.slug).toBe(htmlLessons[0].slug);
  });

  it('should count only published lessons in the denominator (partial progress)', () => {
    const snap = snapshot([
      lesson('html-basico', htmlLessons[0].slug, '2026-12-01T10:00:00Z', '2026-12-01T10:05:00Z'),
      lesson('html-basico', htmlLessons[1].slug, '2026-12-01T11:00:00Z'),
    ]);
    const s = summarizeCourse(html, snap, htmlPublished);
    expect(s.status).toBe('in-progress');
    expect(s.completedLessons).toBe(1);
    expect(s.percent).toBe(25); // 1 de 4 publicadas, não 1 de 19 cadastradas.
    expect(s.lastLesson?.lesson.slug).toBe(htmlLessons[1].slug);
    expect(s.continueAt?.lesson.slug).toBe(htmlLessons[1].slug);
    expect(s.lastActivityAt).toBe('2026-12-01T11:00:00Z');
  });

  it('should ignore completions of unpublished lessons', () => {
    const unpublished = htmlLessons[10].slug;
    const snap = snapshot([
      lesson('html-basico', unpublished, '2026-12-01T10:00:00Z', '2026-12-01T10:00:00Z'),
    ]);
    const s = summarizeCourse(html, snap, htmlPublished);
    expect(s.completedLessons).toBe(0);
    expect(s.status).toBe('in-progress');
  });

  it('should complete the course and go back to in progress when new lessons are published', () => {
    const snap = snapshot(
      html.modules[0].lessons.map((l, i) =>
        lesson('html-basico', l.slug, `2026-12-0${i + 1}T10:00:00Z`, `2026-12-0${i + 1}T10:30:00Z`),
      ),
    );
    const done = summarizeCourse(html, snap, htmlPublished);
    expect(done).toMatchObject({
      status: 'completed',
      percent: 100,
      completedAt: '2026-12-04T10:30:00Z',
    });

    const republished = new Set([...htmlPublished, html.modules[1].lessons[0].slug]);
    const later = summarizeCourse(html, snap, republished);
    expect(later).toMatchObject({ status: 'in-progress', percent: 80, availableLessons: 5 });
    expect(later.completedAt).toBeUndefined();
    expect(later.continueAt?.lesson.slug).toBe(html.modules[1].lessons[0].slug);
  });

  it('should round percentages down so 100% only means complete', () => {
    const three = new Set(htmlLessons.slice(0, 3).map((l) => l.slug));
    const snap = snapshot(
      htmlLessons
        .slice(0, 2)
        .map((l) => lesson('html-basico', l.slug, '2026-12-01T10:00:00Z', '2026-12-01T10:00:00Z')),
    );
    expect(summarizeCourse(html, snap, three).percent).toBe(66);
  });

  it('should compute the overall progress over started courses', () => {
    const snap = snapshot([
      lesson('html-basico', htmlLessons[0].slug, '2026-12-01T10:00:00Z', '2026-12-01T10:00:00Z'),
      lesson('css-basico', cssLessons[0].slug, '2026-12-01T10:00:00Z'),
    ]);
    const summaries = [
      summarizeCourse(html, snap, htmlPublished),
      summarizeCourse(css, snap, cssPublished),
    ];
    expect(summarizeOverall(summaries)).toEqual({
      coursesStarted: 2,
      coursesCompleted: 0,
      lessonsCompleted: 1,
      lessonsAvailableInStarted: 8,
      percent: 12,
      registeredLessons: htmlLessons.length + cssLessons.length,
      availableLessons: 8,
    });
    expect(summarizeOverall([summarizeCourse(html, snapshot(), htmlPublished)]).percent).toBeNull();
  });

  it('should filter and sort started courses', () => {
    const snap = snapshot([
      ...html.modules[0].lessons.map((l) =>
        lesson('html-basico', l.slug, '2026-12-01T10:00:00Z', '2026-12-01T10:00:00Z'),
      ),
      lesson('css-basico', cssLessons[0].slug, '2026-12-03T10:00:00Z'),
    ]);
    const all = [
      summarizeCourse(html, snap, htmlPublished),
      summarizeCourse(css, snap, cssPublished),
      summarizeCourse(toCourse(COURSE_RECORDS[2]), snapshot(), new Set()),
    ];
    const slugs = (list: { course: { slug: string } }[]) => list.map((s) => s.course.slug);
    expect(slugs(filterAndSortCourses(all, 'all', 'recent'))).toEqual([
      'css-basico',
      'html-basico',
    ]);
    expect(slugs(filterAndSortCourses(all, 'all', 'progress-desc'))).toEqual([
      'html-basico',
      'css-basico',
    ]);
    expect(slugs(filterAndSortCourses(all, 'all', 'progress-asc'))).toEqual([
      'css-basico',
      'html-basico',
    ]);
    expect(slugs(filterAndSortCourses(all, 'completed', 'recent'))).toEqual(['html-basico']);
    expect(slugs(filterAndSortCourses(all, 'in-progress', 'recent'))).toEqual(['css-basico']);
  });

  it('should list the last lessons to resume and offer an alternative for unpublished ones', () => {
    const unpublished = html.modules[2].lessons[0];
    const snap = snapshot([
      lesson('html-basico', htmlLessons[0].slug, '2026-12-01T10:00:00Z', '2026-12-01T10:00:00Z'),
      lesson('html-basico', unpublished.slug, '2026-12-04T10:00:00Z'),
      lesson('css-basico', cssLessons[1].slug, '2026-12-02T10:00:00Z'),
    ]);
    const list = resumeList([
      summarizeCourse(html, snap, htmlPublished),
      summarizeCourse(css, snap, cssPublished),
    ]);
    expect(list.map((i) => i.summary.course.slug)).toEqual(['html-basico', 'css-basico']);
    expect(list[0].lesson.lesson.slug).toBe(unpublished.slug);
    expect(list[0].lesson.available).toBe(false);
    // Não leva a uma aula sem conteúdo: sugere a próxima aula publicada.
    expect(list[0].target?.lesson.slug).toBe(htmlLessons[1].slug);
    expect(list[0].target?.path).toEqual(['/aprender', 'html-basico', 'modulo-1', 'aula-2']);
    expect(list[1].target?.lesson.slug).toBe(cssLessons[1].slug);
  });

  describe('exercícios', () => {
    it('should not show an average with too few exercises', () => {
      const stats = exerciseStats(
        snapshot(
          [],
          [
            exercise('html-a', 100, true, '2026-12-01T10:00:00Z'),
            exercise('html-b', 50, false, '2026-12-01T11:00:00Z'),
          ],
        ),
        [],
        ['html-basico'],
        null,
      );
      expect(stats).toMatchObject({ completed: 1, inProgress: 1, attempted: 2, totalAttempts: 4 });
      expect(stats.averageBest).toBeNull();
      expect(stats.pending).toBeNull();
      expect(stats.recent.map((e) => e.exerciseId)).toEqual(['html-b', 'html-a']);
    });

    it('should compute average, pending exercises and most active courses', () => {
      const records = [
        exercise('html-a', 100, true, '2026-12-01T10:00:00Z'),
        exercise('html-b', 50, false, '2026-12-01T11:00:00Z'),
        exercise('css-a', 60, false, '2026-12-01T12:00:00Z'),
      ];
      const catalog = ['html-a', 'html-b', 'html-c', 'css-a'].map((id) => ({
        id,
        courseSlug: id.startsWith('css') ? 'css-basico' : 'html-basico',
      })) as never[];
      const stats = exerciseStats(
        {
          ...snapshot([], records),
          exerciseViews: {
            'html-c': {
              exerciseId: 'html-c',
              courseSlug: 'html-basico',
              firstViewedAt: 'x',
              lastViewedAt: 'x',
            },
          },
        },
        [],
        ['html-basico', 'css-basico'],
        catalog,
      );
      expect(stats.averageBest).toBe(70);
      expect(stats.pending).toBe(3);
      expect(stats.availableInStarted).toBe(4);
      expect(stats.viewedOnly).toBe(1);
      expect(stats.best[0].exerciseId).toBe('html-a');
      expect(stats.byCourse[0]).toEqual({ courseSlug: 'html-basico', attempts: 4, completed: 1 });
    });

    it('should only draw the trend with attempts on enough different days', () => {
      const attempt = (at: string, score: number): ActivityEvent => ({
        id: `exercise-attempted:x:${at}`,
        type: 'exercise-attempted',
        at,
        profileId: 'p',
        courseSlug: 'html-basico',
        exerciseId: 'x',
        score,
      });
      expect(
        performanceTrend([attempt('2026-12-01T12:00:00', 50), attempt('2026-12-02T12:00:00', 70)]),
      ).toBeNull();
      const trend = performanceTrend([
        attempt('2026-12-01T12:00:00', 40),
        attempt('2026-12-01T13:00:00', 60),
        attempt('2026-12-02T12:00:00', 70),
        attempt('2026-12-03T12:00:00', 100),
      ]);
      expect(trend).toEqual([
        { day: '2026-12-01', average: 50, attempts: 2 },
        { day: '2026-12-02', average: 70, attempts: 1 },
        { day: '2026-12-03', average: 100, attempts: 1 },
      ]);
    });
  });
});
