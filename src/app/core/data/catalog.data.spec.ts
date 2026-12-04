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

  it('should reference only registered technologies in learning paths', () => {
    const technologyIds = TECHNOLOGIES.map((t) => t.id);
    for (const path of LEARNING_PATHS) {
      for (const id of path.technologies) expect(technologyIds, path.id).toContain(id);
    }
  });
});
