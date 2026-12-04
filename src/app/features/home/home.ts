import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturedCourses } from '../courses/components/featured-courses/featured-courses';
import { LearningPaths } from '../learning/components/learning-paths/learning-paths';
import { Differentials } from './components/differentials/differentials';
import { Hero } from './components/hero/hero';

/** Página inicial: composição das seções da landing page. */
@Component({
  selector: 'app-home',
  imports: [Hero, FeaturedCourses, LearningPaths, Differentials],
  template: `
    <app-hero />
    <app-featured-courses />
    <app-learning-paths />
    <app-differentials />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
