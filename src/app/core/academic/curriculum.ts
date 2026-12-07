import { academicBySlug } from '../data/academic';
import { COURSE_RECORDS } from '../data/courses.data';
import { PUBLISHED_LESSONS } from '../data/lessons/published-lessons';
import { CourseAcademicRecord } from '../models/academic.model';
import { Course } from '../models/course.model';
import { toCourse } from '../services/course.service';
import { estimateWorkload, WorkloadEstimate } from './methodology';

/** Um curso no mapa curricular, com os números calculados dos dados reais. */
export interface CurriculumCourse {
  course: Course;
  academic: CourseAcademicRecord;
  totalLessons: number;
  publishedLessons: number;
  /** Exercícios ligados a competências do curso. */
  exercises: number;
  verifiableCompetencies: number;
  selfAssessedCompetencies: number;
  workload: WorkloadEstimate;
  /** Cursos indicados como preparação (pré-requisitos com curso da plataforma). */
  requires: readonly { slug: string; recommended: boolean }[];
}

export function curriculumCourse(slug: string): CurriculumCourse | undefined {
  const record = COURSE_RECORDS.find((c) => c.slug === slug);
  const academic = academicBySlug(slug);
  if (!record || !academic) return undefined;
  const competencies = academic.modules.flatMap((m) => m.competencies);
  const exerciseIds = new Set(
    academic.modules.flatMap((m) => [
      ...m.competencies.flatMap((c) => c.evidence ?? []),
      ...(m.consolidation.exercises ?? []),
    ]),
  );
  return {
    course: toCourse(record),
    academic,
    totalLessons: record.modules.reduce((n, m) => n + m.lessons.length, 0),
    publishedLessons: (PUBLISHED_LESSONS[slug] ?? []).length,
    exercises: exerciseIds.size,
    verifiableCompetencies: competencies.filter((c) => c.evidence?.length).length,
    selfAssessedCompetencies: competencies.filter((c) => !c.evidence?.length).length,
    workload: estimateWorkload(record, academic),
    requires: record.prerequisites
      .filter((p) => p.courseSlug)
      .map((p) => ({ slug: p.courseSlug!, recommended: p.recommended ?? false })),
  };
}

/** Todos os cursos do currículo, na ordem do catálogo. */
export function curriculum(): CurriculumCourse[] {
  return COURSE_RECORDS.map((c) => curriculumCourse(c.slug)!).filter(Boolean);
}
