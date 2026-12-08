import { Course } from '../../core/models/course.model';
import { Exercise } from '../../core/models/exercise.model';
import { ActivityEvent, ActivityType } from '../../core/models/progress.model';
import { IconName } from '../../shared/components/icon/icons';
import { exercisePath, findLesson } from './dashboard-links';

export interface ActivityView {
  id: string;
  at: string;
  type: ActivityType;
  icon: IconName;
  /** Frase principal, ex.: "Concluiu a aula 1.2 · Tags e atributos". */
  text: string;
  /** Curso relacionado. */
  context: string;
  link?: readonly string[];
}

const ICONS: Record<ActivityType, IconName> = {
  'course-started': 'play',
  'course-completed': 'check',
  'lesson-started': 'book',
  'lesson-accessed': 'book',
  'lesson-completed': 'check',
  'lesson-reopened': 'undo',
  'exercise-attempted': 'target',
  'exercise-completed': 'check',
  'exercise-best-score': 'progress',
  'lab-used': 'flask',
  'project-started': 'briefcase',
  'project-submitted': 'briefcase',
  'project-completed': 'check',
};

const STATUS: Record<string, string> = {
  passed: 'aprovado',
  partial: 'parcial',
  failed: 'não aprovado',
  error: 'com erro',
};

/** Texto do histórico a partir do evento salvo e do catálogo. */
export function describeActivity(
  event: ActivityEvent,
  courses: ReadonlyMap<string, Course>,
  exercises: ReadonlyMap<string, Exercise>,
): ActivityView {
  const course = courses.get(event.courseSlug);
  const lesson = findLesson(course, event.lessonSlug);
  const lessonName = lesson ? `a aula ${lesson.lesson.code} · ${lesson.lesson.title}` : 'uma aula';
  const exercise = event.exerciseId ? exercises.get(event.exerciseId) : undefined;
  const exerciseName = exercise ? `“${exercise.title}”` : 'um exercício';
  const project = course?.projects.find((p) => p.slug === event.projectSlug);
  const projectName = project ? `“${project.title}”` : 'um projeto';
  const projectLink =
    project && course ? ['/cursos', course.slug, 'projetos', project.slug] : undefined;
  const score = event.score !== undefined ? `${event.score}%` : '';

  let text: string;
  let link: readonly string[] | undefined;
  switch (event.type) {
    case 'course-started':
      text = 'Começou o curso';
      link = course ? ['/cursos', course.slug] : undefined;
      break;
    case 'course-completed':
      text = 'Concluiu todas as aulas disponíveis do curso';
      link = course ? ['/cursos', course.slug] : undefined;
      break;
    case 'lesson-started':
      text = `Iniciou ${lessonName}`;
      link = lesson?.path;
      break;
    case 'lesson-accessed':
      text = `Voltou a ${lessonName}`;
      link = lesson?.path;
      break;
    case 'lesson-completed':
      text = `Concluiu ${lessonName}`;
      link = lesson?.path;
      break;
    case 'lesson-reopened':
      text = `Desmarcou a conclusão de ${lessonName}`;
      link = lesson?.path;
      break;
    case 'exercise-attempted':
      text = `Tentativa em ${exerciseName}: ${score}${event.status ? ` (${STATUS[event.status]})` : ''}`;
      link = exercisePath(course, exercise);
      break;
    case 'exercise-completed':
      text = `Concluiu o exercício ${exerciseName}`;
      link = exercisePath(course, exercise);
      break;
    case 'exercise-best-score':
      text = `Nova melhor pontuação em ${exerciseName}: ${score}`;
      link = exercisePath(course, exercise);
      break;
    case 'lab-used':
      text = `Praticou no laboratório d${lesson ? `a aula ${lesson.lesson.code} · ${lesson.lesson.title}` : 'e uma aula'}`;
      link = lesson ? [...lesson.path, 'laboratorio'] : undefined;
      break;
    case 'project-started':
      text = `Começou o projeto ${projectName}`;
      link = projectLink;
      break;
    case 'project-submitted':
      text = `Registrou a entrega do projeto ${projectName}`;
      link = projectLink;
      break;
    case 'project-completed':
      text = `Concluiu o projeto ${projectName}`;
      link = projectLink;
      break;
  }
  return {
    id: event.id,
    at: event.at,
    type: event.type,
    icon: ICONS[event.type],
    text,
    context: course?.title ?? 'Curso removido do catálogo',
    ...(link ? { link } : {}),
  };
}
