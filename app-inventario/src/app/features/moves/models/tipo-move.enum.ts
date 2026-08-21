export enum TipoMoveEnum {
  INGRESO = 'INGRESO',
  EGRESO = 'EGRESO'
}

export const TipoMovimientoEtiqueta: Record<TipoMoveEnum, string> = {
  [TipoMoveEnum.INGRESO]: 'Ingreso (Entrada de Stock)',
  [TipoMoveEnum.EGRESO]: 'Egreso (Salida de Stock)'
};

