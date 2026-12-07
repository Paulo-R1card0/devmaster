import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BLOOM_LEVELS } from '../../../core/academic/bloom';
import {
  ACADEMIC_DISCLAIMER,
  ASSESSMENT_FORMAT_LABELS,
  LESSON_STANDARD_SECTIONS,
  LEVEL_CRITERIA,
  METHODOLOGY_PRINCIPLES,
  MINUTES_PER_CONSOLIDATION,
  MINUTES_PER_LESSON,
  RUBRIC_LEVELS,
} from '../../../core/academic/methodology';
import { REFERENCE_KIND_LABELS, referencesCheckNote } from '../../../core/academic/references';
import { CourseLevelId } from '../../../core/models/course.model';

const LEVEL_LABELS: Record<CourseLevelId, string> = {
  basico: 'Básico',
  intermediario: 'Intermediário',
  avancado: 'Avançado',
};

/** Metodologia institucional: princípios, níveis, modelo de aula e avaliação. */
@Component({
  selector: 'app-methodology-page',
  imports: [RouterLink],
  templateUrl: './methodology-page.html',
  styleUrl: './methodology-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MethodologyPage {
  protected readonly disclaimer = ACADEMIC_DISCLAIMER;
  protected readonly principles = METHODOLOGY_PRINCIPLES;
  protected readonly bloom = BLOOM_LEVELS;
  protected readonly levels = LEVEL_CRITERIA;
  protected readonly levelLabels = LEVEL_LABELS;
  protected readonly bloomLabel = (id: string) => BLOOM_LEVELS.find((b) => b.id === id)!.label;
  protected readonly sections = LESSON_STANDARD_SECTIONS;
  protected readonly formats = Object.values(ASSESSMENT_FORMAT_LABELS);
  protected readonly rubricLevels = RUBRIC_LEVELS;
  protected readonly referenceKinds = Object.values(REFERENCE_KIND_LABELS);
  protected readonly checkNote = referencesCheckNote();
  protected readonly minutes = MINUTES_PER_LESSON;
  protected readonly consolidationMinutes = MINUTES_PER_CONSOLIDATION;
}
