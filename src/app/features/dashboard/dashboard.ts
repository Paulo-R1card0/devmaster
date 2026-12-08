import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MIN_EXERCISES_FOR_AVERAGE } from '../../core/services/progress-summary';
import { ProgressSummaryService } from '../../core/services/progress-summary.service';
import { PROGRESS_CLOCK, ProgressService } from '../../core/services/progress.service';
import { Icon } from '../../shared/components/icon/icon';
import { ProfileSwitcher } from '../../shared/components/profile-switcher/profile-switcher';
import { ProgressBar } from '../../shared/components/progress-bar/progress-bar';
import { DateFormatPipe } from '../../shared/pipes/date-format';
import { DashboardActivity } from './components/dashboard-activity/dashboard-activity';
import { DashboardCourses } from './components/dashboard-courses/dashboard-courses';
import { DashboardCompetencies } from './components/dashboard-competencies/dashboard-competencies';
import { DashboardProjects } from './components/dashboard-projects/dashboard-projects';
import { DashboardExercises } from './components/dashboard-exercises/dashboard-exercises';
import { DashboardResume } from './components/dashboard-resume/dashboard-resume';

/** Saudação conforme o horário local. */
export function greetingFor(hour: number): string {
  if (hour >= 5 && hour < 12) return 'Bom dia';
  if (hour >= 12 && hour < 18) return 'Boa tarde';
  return 'Boa noite';
}

/**
 * Painel do aluno: boas-vindas, visão geral, retomada dos estudos, cursos,
 * desempenho em exercícios, histórico e perfil local. Tudo vem do
 * ProgressService (fonte única) por meio do ProgressSummaryService; não há
 * números fixos nem simulados.
 */
@Component({
  selector: 'app-dashboard',
  imports: [
    RouterLink,
    Icon,
    ProgressBar,
    ProfileSwitcher,
    DateFormatPipe,
    DashboardResume,
    DashboardCourses,
    DashboardExercises,
    DashboardActivity,
    DashboardCompetencies,
    DashboardProjects,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard {
  protected readonly progress = inject(ProgressService);
  protected readonly summary = inject(ProgressSummaryService);
  private readonly now = inject(PROGRESS_CLOCK)();

  protected readonly minForAverage = MIN_EXERCISES_FOR_AVERAGE;
  protected readonly loading = computed(() => this.summary.catalog() === null);
  protected readonly profile = this.progress.activeProfile;
  protected readonly overall = this.summary.overall;
  protected readonly exercises = this.summary.exercises;
  protected readonly greeting = greetingFor(this.now.getHours());

  /** Mensagem a partir da situação real do aluno (sem frases genéricas). */
  protected readonly message = computed(() => {
    const overall = this.overall();
    if (!overall.coursesStarted) {
      return 'Escolha um curso e abra a primeira aula. A partir daí, cada aula concluída e cada exercício resolvido aparecem aqui.';
    }
    const inProgress = overall.coursesStarted - overall.coursesCompleted;
    if (inProgress === 0) {
      const n = overall.coursesCompleted;
      return `Você concluiu todas as aulas disponíveis ${n === 1 ? 'do curso iniciado' : `dos ${n} cursos iniciados`}. Que tal começar um novo curso?`;
    }
    // Retomada: o curso em andamento acessado mais recentemente.
    const current = this.summary.resume().find((item) => item.summary.status !== 'completed');
    const next = current?.summary.continueAt;
    if (current && next) {
      const done = overall.lessonsCompleted;
      const where =
        current.lesson === next && next.state !== 'completed'
          ? `Você parou na aula ${next.lesson.code} de ${current.summary.course.title}.`
          : `O próximo passo em ${current.summary.course.title} é a aula ${next.lesson.code}.`;
      return `${where} ${
        done
          ? `Até agora, ${done === 1 ? '1 aula concluída' : `${done} aulas concluídas`}.`
          : 'Conclua a aula para registrar o seu primeiro avanço.'
      }`;
    }
    return `Você tem ${inProgress} ${inProgress === 1 ? 'curso em andamento' : 'cursos em andamento'}.`;
  });
}
