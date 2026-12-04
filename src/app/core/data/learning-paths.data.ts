import { LearningPath } from '../models/learning-path.model';

export const LEARNING_PATHS: readonly LearningPath[] = [
  {
    id: 'fundamentos-da-web',
    title: 'Fundamentos da Web',
    objective: 'Entender como a web funciona e construir suas primeiras páginas.',
    description:
      'O ponto de partida para quem nunca programou: navegadores, estrutura de páginas e estilização.',
    levelRange: ['basico', 'basico'],
    technologies: ['html', 'css'],
    steps: [
      'Como a web funciona',
      'Estrutura com HTML',
      'Estilização com CSS',
      'Primeira página publicada',
    ],
  },
  {
    id: 'desenvolvedor-front-end',
    title: 'Desenvolvedor Front-end',
    objective: 'Formar a base completa para construir interfaces web profissionais.',
    description:
      'Une estrutura, estilo e interatividade em uma sequência pensada para quem busca a primeira vaga.',
    levelRange: ['basico', 'intermediario'],
    technologies: ['html', 'css', 'javascript'],
    steps: ['HTML semântico', 'Layouts responsivos', 'JavaScript e DOM', 'Projeto de portfólio'],
  },
  {
    id: 'javascript-profissional',
    title: 'JavaScript Profissional',
    objective: 'Aprofundar a linguagem e escrever código moderno, organizado e confiável.',
    description:
      'Para quem já conhece o básico e quer dominar os recursos que o mercado exige no dia a dia.',
    levelRange: ['intermediario', 'avancado'],
    technologies: ['javascript'],
    steps: ['Fundamentos sólidos', 'Assincronismo', 'Módulos e organização', 'Aplicação completa'],
  },
];
