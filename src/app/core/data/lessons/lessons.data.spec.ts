import { highlight } from '../../../shared/components/code-block/highlight';
import { parseRichText } from '../../../shared/components/rich-text/rich-text';
import { ContentBlock, LessonContent } from '../../models/lesson-content.model';
import { COURSE_RECORDS } from '../courses.data';
import { toCourse } from '../../services/course.service';
import { LESSON_CONTENT_LOADERS } from './index';
import { PUBLISHED_LESSONS } from './published-lessons';

/** Todos os trechos de código de uma aula. */
function samplesOf(content: LessonContent) {
  const fromBlocks = content.body.flatMap((block: ContentBlock) =>
    block.type === 'code'
      ? [block.sample]
      : block.type === 'example' && block.sample
        ? [block.sample]
        : [],
  );
  const fromMistakes = content.mistakes.flatMap((m) => (m.sample ? [m.sample] : []));
  return [...fromBlocks, ...fromMistakes];
}

/** Todos os textos com formatação simples (`código` e **destaque**). */
function richTextsOf(content: LessonContent): string[] {
  const texts: string[] = [...content.introduction, ...content.objectives, ...content.summary];
  for (const block of content.body) {
    if (block.type === 'paragraph' || block.type === 'heading') texts.push(block.text);
    if (block.type === 'list') texts.push(...block.items);
    if (block.type === 'callout') texts.push(block.text);
    if (block.type === 'code') texts.push(...(block.explanation ?? []));
    if (block.type === 'example') texts.push(block.text, ...(block.explanation ?? []));
  }
  for (const mistake of content.mistakes) texts.push(mistake.title, mistake.description);
  return texts;
}

describe('Conteúdo das aulas', () => {
  it('should have a content loader for every course and nothing else', () => {
    expect(Object.keys(LESSON_CONTENT_LOADERS).sort()).toEqual(
      COURSE_RECORDS.map((r) => r.slug).sort(),
    );
  });

  describe.each(COURSE_RECORDS.map((r) => [r.slug, toCourse(r)] as const))('%s', (slug, record) => {
    let content: Awaited<ReturnType<(typeof LESSON_CONTENT_LOADERS)[string]>>;

    beforeAll(async () => {
      content = await LESSON_CONTENT_LOADERS[slug]();
    });

    it('should list exactly the published lessons in PUBLISHED_LESSONS', () => {
      expect([...(PUBLISHED_LESSONS[slug] ?? [])].sort()).toEqual(Object.keys(content).sort());
    });

    it('should only have content for lessons that exist in the curriculum', () => {
      const slugs = new Set(record.modules.flatMap((m) => m.lessons.map((l) => l.slug)));
      for (const key of Object.keys(content)) expect(slugs.has(key), key).toBe(true);
    });

    it('should have complete content for every lesson of module 1', () => {
      for (const lesson of record.modules[0].lessons) {
        expect(content[lesson.slug], lesson.slug).toBeDefined();
      }
    });

    it('should follow the lesson structure', () => {
      for (const [lesson, c] of Object.entries(content)) {
        expect(c.introduction.length, lesson).toBeGreaterThanOrEqual(1);
        expect(c.objectives.length, lesson).toBeGreaterThanOrEqual(3);
        expect(
          c.body.some((b) => b.type === 'heading'),
          lesson,
        ).toBe(true);
        expect(samplesOf(c).length, lesson).toBeGreaterThanOrEqual(1);
        expect(c.mistakes.length, lesson).toBeGreaterThanOrEqual(2);
        expect(c.summary.length, lesson).toBeGreaterThanOrEqual(3);
        expect(c.references.length, lesson).toBeGreaterThanOrEqual(1);
        for (const ref of c.references) {
          expect(ref.url, lesson).toMatch(/^https:\/\/[^\s]+$/);
          expect(ref.title.trim(), lesson).not.toBe('');
          expect(ref.source.trim(), lesson).not.toBe('');
        }
      }
    });

    it('should highlight every code sample without losing characters', () => {
      for (const c of Object.values(content)) {
        for (const sample of samplesOf(c)) {
          expect(sample.code.trim()).not.toBe('');
          expect(sample.code).toBe(sample.code.trim());
          expect(
            highlight(sample.code, sample.language)
              .map((t) => t.text)
              .join(''),
          ).toBe(sample.code);
        }
      }
    });

    it('should not leave unbalanced formatting marks in the text', () => {
      for (const [lesson, c] of Object.entries(content)) {
        for (const text of richTextsOf(c)) {
          const leftovers = parseRichText(text).filter(
            (s) => s.kind === 'text' && (s.text.includes('`') || s.text.includes('**')),
          );
          expect(leftovers, `${lesson}: ${text}`).toEqual([]);
        }
      }
    });
  });
});
