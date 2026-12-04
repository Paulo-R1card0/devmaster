import { FEATURED_COURSES, getCourseById } from './courses.data';
import { LEARNING_PATHS } from './learning-paths.data';

describe('Catalog data', () => {
  it('should have unique course ids', () => {
    const ids = FEATURED_COURSES.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('should reference only existing courses in learning paths', () => {
    for (const path of LEARNING_PATHS) {
      for (const id of path.courses) {
        expect(getCourseById(id), `${path.id} -> ${id}`).toBeDefined();
      }
    }
  });
});
