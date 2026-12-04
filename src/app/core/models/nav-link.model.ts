export interface NavLink {
  label: string;
  /** Rota de destino. */
  path: string;
  /** Âncora (id da seção) dentro da rota, quando houver. */
  fragment?: string;
}
