import { COURSE_RECORDS } from '../../../core/data/courses.data';
import { Course, CourseModule } from '../../../core/models/course.model';
import { toCourse } from '../../../core/services/course.service';
import {
  countLessons,
  EMPTY_FILTERS,
  filterCourses,
  getAvailableTechnologies,
  getSortOptions,
  normalizeText,
  sortCourses,
} from './course-filters';

const courses: Course[] = COURSE_RECORDS.map(toCourse);
const slugs = (list: Course[]) => list.map((c) => c.slug);

describe('course-filters', () => {
  describe('pesquisa textual', () => {
    it('retorna todos os cursos sem termo de pesquisa', () => {
      expect(filterCourses(courses, EMPTY_FILTERS)).toHaveLength(9);
    });

    it('pesquisa pelo nome do curso', () => {
      expect(slugs(filterCourses(courses, { ...EMPTY_FILTERS, search: 'CSS Avançado' }))).toEqual([
        'css-avancado',
      ]);
    });

    it('pesquisa pela tecnologia', () => {
      const result = filterCourses(courses, { ...EMPTY_FILTERS, search: 'javascript' });
      expect(result).toHaveLength(3);
      expect(result.every((c) => c.technology.id === 'javascript')).toBe(true);
    });

    it('pesquisa pela descrição', () => {
      expect(slugs(filterCourses(courses, { ...EMPTY_FILTERS, search: 'media queries' }))).toEqual([
        'css-intermediario',
      ]);
    });

    it('pesquisa por palavras-chave', () => {
      expect(slugs(filterCourses(courses, { ...EMPTY_FILTERS, search: 'a11y' }))).toEqual([
        'html-avancado',
      ]);
    });

    it('ignora acentos, maiúsculas e espaços extras', () => {
      expect(normalizeText('  Lógica   de PROGRAMAÇÃO ')).toBe('logica de programacao');
      expect(slugs(filterCourses(courses, { ...EMPTY_FILTERS, search: 'formularios' }))).toContain(
        'html-intermediario',
      );
    });

    it('exige todos os termos, em qualquer ordem', () => {
      expect(slugs(filterCourses(courses, { ...EMPTY_FILTERS, search: 'grid css' }))).toEqual([
        'css-basico',
        'css-intermediario',
      ]);
    });

    it('retorna lista vazia quando nada corresponde', () => {
      expect(filterCourses(courses, { ...EMPTY_FILTERS, search: 'kubernetes' })).toEqual([]);
    });
  });

  it('filtra por tecnologia', () => {
    expect(slugs(filterCourses(courses, { ...EMPTY_FILTERS, technology: 'html' }))).toEqual([
      'html-basico',
      'html-intermediario',
      'html-avancado',
    ]);
  });

  it('filtra por dificuldade', () => {
    expect(slugs(filterCourses(courses, { ...EMPTY_FILTERS, level: 'avancado' }))).toEqual([
      'html-avancado',
      'css-avancado',
      'javascript-avancado',
    ]);
  });

  it('combina tecnologia, dificuldade e pesquisa', () => {
    expect(
      slugs(filterCourses(courses, { search: '', technology: 'css', level: 'intermediario' })),
    ).toEqual(['css-intermediario']);
    expect(
      filterCourses(courses, { search: 'flexbox', technology: 'javascript', level: null }),
    ).toEqual([]);
    expect(
      slugs(
        filterCourses(courses, { search: 'dom', technology: 'javascript', level: 'intermediario' }),
      ),
    ).toEqual(['javascript-intermediario']);
  });

  describe('ordenação', () => {
    it('ordena por nível, mantendo a ordem do catálogo nos empates', () => {
      expect(slugs(sortCourses(courses, 'nivel')).slice(0, 3)).toEqual([
        'html-basico',
        'css-basico',
        'javascript-basico',
      ]);
      expect(sortCourses(courses, 'nivel').map((c) => c.level.rank)).toEqual([
        1, 1, 1, 2, 2, 2, 3, 3, 3,
      ]);
    });

    it('ordena alfabeticamente', () => {
      const titles = sortCourses(courses, 'alfabetica').map((c) => c.title);
      expect(titles[0]).toBe('CSS Avançado');
      expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b, 'pt-BR')));
    });

    it('não altera a lista original', () => {
      const original = slugs(courses);
      sortCourses(courses, 'alfabetica');
      expect(slugs(courses)).toEqual(original);
    });

    it('só oferece "Mais recentes" quando há datas reais', () => {
      expect(getSortOptions(courses).map((o) => o.value)).toEqual(['nivel', 'alfabetica']);
      const dated = courses.map((c, i) => ({ ...c, publishedAt: `2026-01-0${i + 1}` }));
      expect(getSortOptions(dated).map((o) => o.value)).toContain('recentes');
      expect(sortCourses(dated, 'recentes')[0].slug).toBe(courses[8].slug);
    });
  });

  it('lista as tecnologias disponíveis sem repetição', () => {
    expect(getAvailableTechnologies(courses).map((t) => t.id)).toEqual([
      'html',
      'css',
      'javascript',
    ]);
  });

  it('só soma aulas quando todos os módulos as têm cadastradas', () => {
    const incomplete = { ...courses[0], modules: [moduleWith(1, 3), moduleWith(2, 0)] };
    expect(countLessons(incomplete)).toBeNull();
    expect(countLessons({ ...courses[0], modules: [] })).toBeNull();
    const withLessons = { ...courses[0], modules: [moduleWith(1, 3), moduleWith(2, 5)] };
    expect(countLessons(withLessons)).toBe(8);
  });
});

/** Módulo de teste com a quantidade de aulas informada. */
function moduleWith(number: number, lessonCount: number): CourseModule {
  return {
    number,
    title: `Módulo ${number}`,
    description: '',
    objectives: [],
    lessons: Array.from({ length: lessonCount }, (_, i) => ({
      number: i + 1,
      code: `${number}.${i + 1}`,
      slug: `aula-${i + 1}`,
      title: `Aula ${i + 1}`,
    })),
  };
}
