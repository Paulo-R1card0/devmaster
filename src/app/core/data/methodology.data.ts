import { MethodologyStep } from '../models/course.model';

/** Abordagem de ensino adotada em todos os cursos da plataforma. */
export const METHODOLOGY: readonly MethodologyStep[] = [
  {
    title: 'Explicações teóricas',
    description:
      'Cada conceito é apresentado em linguagem direta, explicando por que ele existe antes de mostrar como usá-lo.',
  },
  {
    title: 'Exemplos práticos',
    description:
      'Trechos de código curtos e comentados mostram o conceito aplicado em situações próximas do dia a dia.',
  },
  {
    title: 'Exercícios',
    description: 'Atividades curtas ao fim das aulas ajudam a fixar o conteúdo antes de avançar.',
  },
  {
    title: 'Desafios',
    description:
      'Problemas mais abertos exigem combinar o que foi aprendido em diferentes aulas e módulos.',
  },
  {
    title: 'Projetos aplicados',
    description:
      'Projetos completos reúnem o conteúdo do curso e podem fazer parte do seu portfólio.',
  },
];
