import { bloomInfo, bloomLevelOf } from '../../academic/bloom';
import { estimateWorkload, LEVEL_CRITERIA } from '../../academic/methodology';
import { Exercise } from '../../models/exercise.model';
import { slugify } from '../../services/course.service';
import { COURSE_RECORDS } from '../courses.data';
import { EXERCISE_LOADERS } from '../exercises';
import { ACADEMIC_RECORDS, academicBySlug, INTEGRATIVE_PROJECTS } from './index';

describe('Dados acadêmicos', () => {
  let exercises: Record<string, readonly Exercise[]>;

  beforeAll(async () => {
    exercises = {};
    for (const [slug, load] of Object.entries(EXERCISE_LOADERS)) exercises[slug] = await load();
  });

  it('should have one academic record per course, aligned with modules and projects', () => {
    expect(ACADEMIC_RECORDS.map((r) => r.slug).sort()).toEqual(
      COURSE_RECORDS.map((c) => c.slug).sort(),
    );
    for (const course of COURSE_RECORDS) {
      const academic = academicBySlug(course.slug)!;
      expect(academic.modules.length, course.slug).toBe(course.modules.length);
      expect(
        academic.projects.map((p) => p.title),
        course.slug,
      ).toEqual(course.projects.map((p) => p.title));
    }
  });

  it('should link competency evidence to exercises of the same module', () => {
    const ids = new Set<string>();
    for (const course of COURSE_RECORDS) {
      const academic = academicBySlug(course.slug)!;
      const courseExercises = exercises[course.slug];
      academic.modules.forEach((module, i) => {
        const moduleLessons = new Set(course.modules[i].lessons.map(slugify));
        const evidence = [
          ...module.competencies.flatMap((c) => c.evidence ?? []),
          ...(module.consolidation.exercises ?? []),
        ];
        for (const id of evidence) {
          const exercise = courseExercises.find((e) => e.id === id);
          expect(exercise, `${course.slug} M${i + 1}: ${id}`).toBeDefined();
          expect(moduleLessons.has(exercise!.lessonSlug), `${id} pertence a outro módulo`).toBe(
            true,
          );
        }
        for (const c of module.competencies) {
          expect(ids.has(c.id), `id repetido ${c.id}`).toBe(false);
          ids.add(c.id);
          expect(c.id.startsWith(`${course.slug}.m${i + 1}.`), c.id).toBe(true);
        }
        expect(module.mastery.length).toBeGreaterThanOrEqual(3);
        expect(module.competencies.length).toBeGreaterThanOrEqual(2);
      });
    }
  });

  it('should give exercise evidence to every competency of the intermediate and advanced courses', () => {
    for (const slug of [
      'html-intermediario',
      'css-intermediario',
      'javascript-intermediario',
      'html-avancado',
      'css-avancado',
      'javascript-avancado',
    ]) {
      for (const module of academicBySlug(slug)!.modules) {
        for (const c of module.competencies)
          expect(c.evidence?.length ?? 0, c.id).toBeGreaterThan(0);
        expect(module.consolidation.exercises?.length ?? 0, slug).toBeGreaterThan(0);
      }
    }
  });

  it('should use every exercise as evidence or consolidation of some module', () => {
    for (const course of COURSE_RECORDS) {
      const academic = academicBySlug(course.slug)!;
      const used = new Set(
        academic.modules.flatMap((m) => [
          ...m.competencies.flatMap((c) => c.evidence ?? []),
          ...(m.consolidation.exercises ?? []),
        ]),
      );
      for (const exercise of exercises[course.slug]) {
        expect(used.has(exercise.id), `${exercise.id} sem relação com competência`).toBe(true);
      }
    }
  });

  it('should write objectives with a Bloom verb that matches the declared level', () => {
    for (const record of ACADEMIC_RECORDS) {
      for (const objective of record.specificObjectives) {
        expect(bloomLevelOf(objective.text), `${record.slug}: ${objective.text}`).toBe(
          objective.level,
        );
      }
    }
  });

  it('should not repeat specific objectives between courses', () => {
    const all = ACADEMIC_RECORDS.flatMap((r) => r.specificObjectives.map((o) => o.text));
    expect(new Set(all).size).toBe(all.length);
  });

  it('should raise the cognitive level from basic to advanced in each technology', () => {
    const average = (slug: string) => {
      const objectives = academicBySlug(slug)!.specificObjectives;
      return objectives.reduce((n, o) => n + bloomInfo(o.level).rank, 0) / objectives.length;
    };
    for (const tech of ['html', 'css', 'javascript']) {
      const basic = average(`${tech}-basico`);
      const intermediate = average(`${tech}-intermediario`);
      const advanced = average(`${tech}-avancado`);
      expect(basic, tech).toBeLessThan(intermediate);
      expect(intermediate, tech).toBeLessThan(advanced);
    }
  });

  it('should include the predominant levels of each course level', () => {
    for (const course of COURSE_RECORDS) {
      const levels = new Set(academicBySlug(course.slug)!.specificObjectives.map((o) => o.level));
      const expected = LEVEL_CRITERIA.find((l) => l.id === course.levelId)!.predominantLevels;
      expect(
        expected.some((level) => levels.has(level)),
        course.slug,
      ).toBe(true);
    }
  });

  it('should describe all three performance levels in every rubric criterion', () => {
    const rubrics = [
      ...ACADEMIC_RECORDS.flatMap((r) => r.projects.map((p) => p.rubric)),
      ...INTEGRATIVE_PROJECTS.map((p) => p.rubric),
    ];
    for (const rubric of rubrics) {
      expect(rubric.length).toBeGreaterThanOrEqual(3);
      for (const c of rubric) {
        expect(c.levels['em-desenvolvimento'].length).toBeGreaterThan(10);
        expect(c.levels.adequado.length).toBeGreaterThan(10);
        expect(c.levels.avancado.length).toBeGreaterThan(10);
      }
    }
  });

  it('should list identifiable bibliography with https addresses and no duplicates', () => {
    for (const record of ACADEMIC_RECORDS) {
      const refs = [...record.bibliography.basic, ...record.bibliography.complementary];
      expect(record.bibliography.basic.length).toBeGreaterThanOrEqual(3);
      for (const ref of refs) {
        expect(ref.url.startsWith('https://'), ref.url).toBe(true);
        expect(ref.title && ref.source).toBeTruthy();
      }
      expect(new Set(refs.map((r) => r.url)).size, record.slug).toBe(refs.length);
    }
  });

  it('should estimate a workload that grows with level and size', () => {
    for (const course of COURSE_RECORDS) {
      const w = estimateWorkload(course, academicBySlug(course.slug)!);
      expect(w.totalHours).toBeGreaterThan(15);
      expect(w.totalHours).toBeLessThan(60);
    }
    const total = (slug: string) =>
      estimateWorkload(
        COURSE_RECORDS.find((c) => c.slug === slug)!,
        academicBySlug(slug)!,
      ).totalHours;
    expect(total('javascript-basico')).toBeLessThan(total('javascript-avancado'));
  });

  it('should reference only existing courses in integrative projects', () => {
    for (const p of INTEGRATIVE_PROJECTS) {
      for (const slug of p.courses) expect(academicBySlug(slug), slug).toBeDefined();
      expect(p.courses.length).toBeGreaterThanOrEqual(2);
    }
  });
  describe('projetos dos cursos básicos e intermediários', () => {
    const BASIC = [
      'html-basico',
      'css-basico',
      'javascript-basico',
      'html-intermediario',
      'css-intermediario',
      'javascript-intermediario',
    ];

    it('should give every basic project a complete brief, in increasing autonomy', () => {
      for (const slug of BASIC) {
        const course = COURSE_RECORDS.find((c) => c.slug === slug)!;
        const projects = academicBySlug(slug)!.projects;
        expect(
          projects.map((p) => p.title),
          slug,
        ).toEqual(course.projects.map((p) => p.title));
        expect(
          projects.map((p) => p.brief?.level),
          slug,
        ).toEqual(['guiado', 'parcialmente-guiado', 'independente']);
        projects.forEach((p, i) => {
          const b = p.brief!;
          expect(b.slug, p.title).toBe(slugify(p.title));
          expect(b.context.length, b.slug).toBeGreaterThan(0);
          expect(b.problem.length, b.slug).toBeGreaterThan(30);
          expect(b.competencies.length, b.slug).toBeGreaterThanOrEqual(3);
          expect(b.functionalRequirements.length, b.slug).toBeGreaterThanOrEqual(3);
          expect(p.requirements.length, b.slug).toBeGreaterThanOrEqual(3);
          expect(p.deliverables.length, b.slug).toBeGreaterThan(0);
          expect(b.steps.length, b.slug).toBeGreaterThanOrEqual(b.level === 'guiado' ? 4 : 2);
          for (const step of b.steps)
            expect(step.instructions.length, step.title).toBeGreaterThan(0);
          expect(b.criteria.length, b.slug).toBeGreaterThanOrEqual(5);
          expect(p.rubric.length, b.slug).toBeGreaterThanOrEqual(3);
          expect(b.extraChallenges.length, b.slug).toBeGreaterThanOrEqual(2);
          // O projeto independente é o último, ao fim do módulo 5.
          if (b.level === 'independente') expect(course.projects[i].moduleNumber).toBe(5);
        });
      }
    });

    it('should only require lessons studied before the end of the project module', () => {
      for (const slug of BASIC) {
        const course = COURSE_RECORDS.find((c) => c.slug === slug)!;
        academicBySlug(slug)!.projects.forEach((p, i) => {
          const moduleNumber = course.projects[i].moduleNumber;
          for (const code of p.brief!.prerequisiteLessons) {
            const [m, l] = code.split('.').map(Number);
            expect(course.modules[m - 1]?.lessons[l - 1], `${p.title}: ${code}`).toBeDefined();
            expect(m, `${p.title}: ${code}`).toBeLessThanOrEqual(moduleNumber);
          }
        });
      }
    });

    it('should evaluate correctness, organization or readability, application and justification', () => {
      for (const slug of BASIC) {
        for (const p of academicBySlug(slug)!.projects) {
          const aspects = new Set(p.brief!.criteria.map((c) => c.aspect));
          expect(aspects.has('correcao'), p.title).toBe(true);
          expect(aspects.has('organizacao') || aspects.has('legibilidade'), p.title).toBe(true);
          expect(aspects.has('aplicacao'), p.title).toBe(true);
          expect(aspects.has('justificativa'), p.title).toBe(true);
        }
      }
    });

    it('should use unique project slugs within each course', () => {
      for (const course of COURSE_RECORDS) {
        const slugs = course.projects.map((p) => slugify(p.title));
        expect(new Set(slugs).size, course.slug).toBe(slugs.length);
      }
    });
  });
});
