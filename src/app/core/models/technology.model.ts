/**
 * Áreas de conhecimento da plataforma.
 * Novas áreas (ex.: 'back-end', 'banco-de-dados') entram aqui e em AREAS.
 */
export type AreaId = 'front-end';

export interface Area {
  id: AreaId;
  name: string;
}

/** Tecnologias com cursos cadastrados. */
export type TechnologyId = 'html' | 'css' | 'javascript';

export interface Technology {
  id: TechnologyId;
  name: string;
  /** Papel da tecnologia, ex.: "Estrutura Web". */
  category: string;
  /** Sigla curta usada na identificação visual. */
  badge: string;
  areaId: AreaId;
}
