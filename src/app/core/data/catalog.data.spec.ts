import { COURSE_LEVELS, TECHNOLOGIES } from './catalog-taxonomy.data';
import { COURSE_RECORDS } from './courses.data';
import { LEARNING_PATHS } from './learning-paths.data';

describe('Catalog data', () => {
  it('should have unique, URL-safe course slugs', () => {
    const slugs = COURSE_RECORDS.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('should reference only registered technologies and levels', () => {
    const technologyIds = TECHNOLOGIES.map((t) => t.id);
    const levelIds = COURSE_LEVELS.map((l) => l.id);
    for (const course of COURSE_RECORDS) {
      expect(technologyIds).toContain(course.technologyId);
      expect(levelIds).toContain(course.levelId);
    }
  });

  it('should register the 9 front-end courses with modules', () => {
    expect(COURSE_RECORDS).toHaveLength(9);
    for (const course of COURSE_RECORDS) {
      expect(course.modules.length, course.slug).toBeGreaterThan(0);
      expect(course.description.length, course.slug).toBeGreaterThan(40);
    }
  });

  describe('curricula', () => {
    const levelRank = Object.fromEntries(COURSE_LEVELS.map((l) => [l.id, l.rank]));
    const bySlug = new Map(COURSE_RECORDS.map((c) => [c.slug, c]));

    it('should have at least 4 modules with 3+ lessons and objectives each', () => {
      for (const course of COURSE_RECORDS) {
        expect(course.modules.length, course.slug).toBeGreaterThanOrEqual(4);
        for (const module of course.modules) {
          expect(module.lessons.length, module.title).toBeGreaterThanOrEqual(3);
          expect(module.objectives.length, module.title).toBeGreaterThan(0);
          expect(module.description.length, module.title).toBeGreaterThan(20);
        }
      }
    });

    it('should not repeat lessons inside a course', () => {
      for (const course of COURSE_RECORDS) {
        const lessons = course.modules.flatMap((m) => m.lessons.map((l) => l.toLowerCase()));
        expect(new Set(lessons).size, course.slug).toBe(lessons.length);
      }
    });

    it('should give each course a distinct curriculum', () => {
      const titles = COURSE_RECORDS.flatMap((c) => c.modules.map((m) => m.title));
      expect(new Set(titles).size).toBe(titles.length);
    });

    it('should describe objectives, audience and about text', () => {
      for (const course of COURSE_RECORDS) {
        expect(course.objectives.length, course.slug).toBeGreaterThanOrEqual(4);
        expect(course.audience.length, course.slug).toBeGreaterThan(0);
        expect(course.about.length, course.slug).toBeGreaterThan(0);
      }
    });

    it('should link prerequisites to existing courses of a lower level', () => {
      for (const course of COURSE_RECORDS) {
        for (const item of course.prerequisites) {
          if (!item.courseSlug) continue;
          const required = bySlug.get(item.courseSlug);
          expect(required, `${course.slug} -> ${item.courseSlug}`).toBeDefined();
          expect(levelRank[required!.levelId]).toBeLessThanOrEqual(levelRank[course.levelId]);
          expect(required!.slug).not.toBe(course.slug);
        }
      }
    });

    it('should not require programming knowledge in basic courses', () => {
      for (const course of COURSE_RECORDS.filter((c) => c.levelId === 'basico')) {
        const mandatory = course.prerequisites.filter((p) => p.courseSlug && !p.recommended);
        expect(mandatory, course.slug).toHaveLength(0);
        expect(course.prerequisites.map((p) => p.description).join(' '), course.slug).toContain(
          'Nenhum conhecimento prévio de programação',
        );
      }
    });

    it('should require prior knowledge in intermediate and advanced courses', () => {
      for (const course of COURSE_RECORDS.filter((c) => c.levelId !== 'basico')) {
        expect(
          course.prerequisites.some((p) => p.courseSlug && !p.recommended),
          course.slug,
        ).toBe(true);
      }
    });

    it('should place practical projects inside the course modules', () => {
      for (const course of COURSE_RECORDS) {
        expect(course.projects.length, course.slug).toBeGreaterThanOrEqual(2);
        for (const project of course.projects) {
          expect(project.moduleNumber).toBeGreaterThanOrEqual(1);
          expect(project.moduleNumber).toBeLessThanOrEqual(course.modules.length);
          expect(project.skills.length, project.title).toBeGreaterThan(0);
        }
      }
    });
  });

  it('should reference only registered technologies in learning paths', () => {
    const technologyIds = TECHNOLOGIES.map((t) => t.id);
    for (const path of LEARNING_PATHS) {
      for (const id of path.technologies) expect(technologyIds, path.id).toContain(id);
    }
  });
});
