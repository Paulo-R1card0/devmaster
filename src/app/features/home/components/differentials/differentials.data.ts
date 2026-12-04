import { IconName } from '../../../../shared/components/icon/icons';

export interface Differential {
  icon: IconName;
  title: string;
  description: string;
}

export const DIFFERENTIALS: readonly Differential[] = [
  {
    icon: 'unlock',
    title: 'Ensino gratuito',
    description:
      'Todo o conteúdo é aberto. Sem mensalidades, sem barreiras para começar a estudar.',
  },
  {
    icon: 'progress',
    title: 'Aprendizado progressivo',
    description: 'Conteúdos organizados do básico ao avançado, cada etapa preparando a próxima.',
  },
  {
    icon: 'terminal',
    title: 'Exercícios práticos',
    description: 'Fixe cada conceito escrevendo código, com desafios pensados para cada tópico.',
  },
  {
    icon: 'layers',
    title: 'Projetos reais',
    description: 'Construa aplicações completas que demonstram suas habilidades no portfólio.',
  },
  {
    icon: 'briefcase',
    title: 'Foco no mercado de trabalho',
    description: 'Conteúdo alinhado às tecnologias e práticas exigidas pelas empresas.',
  },
];
