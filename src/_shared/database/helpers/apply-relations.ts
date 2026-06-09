import { FindOptionsRelations, ObjectLiteral, SelectQueryBuilder } from "typeorm";


//* pensado para añadir relaciones en cadena a findQB, pero por el momento no, demasiada complejidad
export function applyRelations<T extends ObjectLiteral>(
  qb: SelectQueryBuilder<T>,
  rootAlias: string,
  relations: FindOptionsRelations<T>,
  parentAlias?: string,
) {
  const currentAlias = parentAlias ?? rootAlias;

  Object.entries(relations).forEach(([key, value]) => {
    const relationAlias = `${currentAlias}_${key}`;

    qb.leftJoinAndSelect(`${currentAlias}.${key}`, relationAlias);

    if (value && typeof value === 'object') {
      applyRelations(qb, rootAlias, value as any, relationAlias);
    }
  });
}