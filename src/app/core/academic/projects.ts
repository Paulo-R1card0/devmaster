import { academicBySlug } from '../data/academic';
import { COURSE_RECORDS } from '../data/courses.data';
import { ProjectAcademicRecord, ProjectAspect, ProjectLevel } from '../models/academic.model';
import { Course, PracticalProject } from '../models/course.model';
import { ProjectStatus } from '../models/progress.model';
import { toCourse } from '../services/course.service';

export const PROJECT_LEVEL_LABELS: Record<ProjectLevel, string> = {
  guiado: 'Projeto guiado',
  'parcialmente-guiado': 'Projeto parcialmente guiado',
  independente: 'Projeto independente',
};

export const PROJECT_LEVEL_DESCRIPTIONS: Record<ProjectLevel, string> = {
  guiado: 'As etapas detalham o que fazer e como conferir cada parte.',
  'parcialmente-guiado': 'As etapas indicam o caminho; as decisões de implementação são suas.',
  independente: 'Você recebe os requisitos e planeja a própria solução.',
};

export const PROJECT_ASPECT_LABELS: Record<ProjectAspect, string> = {
  correcao: 'Correção técnica',
  organizacao: 'Organização',
  legibilidade: 'Legibilidade',
  aplicacao: 'Aplicação dos conceitos',
  resolucao: 'Resolução de problemas',
  responsividade: 'Responsividade',
  acessibilidade: 'Acessibilidade',
  justificativa: 'Justificativa das decisões',
};

export const PROJECT_STATUS_LABELS: Record<ProjectStatus | 'nao-iniciado', string> = {
  'nao-iniciado': 'Não iniciado',
  iniciado: 'Iniciado',
  enviado: 'Entrega registrada',
  concluido: 'Concluído',
};

export interface CourseProjectInfo {
  course: Course;
  project: PracticalProject;
  plan: ProjectAcademicRecord;
}

/** Projeto de um curso pelo slug, com o plano acadêmico (ou undefined). */
export function findCourseProject(
  courseSlug: string,
  projectSlug: string,
): CourseProjectInfo | undefined {
  const record = COURSE_RECORDS.find((c) => c.slug === courseSlug);
  const academic = academicBySlug(courseSlug);
  if (!record || !academic) return undefined;
  const course = toCourse(record);
  const index = course.projects.findIndex((p) => p.slug === projectSlug);
  const plan = academic.projects[index];
  if (index < 0 || !plan) return undefined;
  return { course, project: course.projects[index], plan };
}

/** Projetos com enunciado completo (página própria), de todos os cursos. */
export function projectsWithBrief(): CourseProjectInfo[] {
  return COURSE_RECORDS.flatMap((record) => {
    const academic = academicBySlug(record.slug);
    if (!academic) return [];
    const course = toCourse(record);
    return course.projects.flatMap((project, i) => {
      const plan = academic.projects[i];
      return plan?.brief ? [{ course, project, plan }] : [];
    });
  });
}
