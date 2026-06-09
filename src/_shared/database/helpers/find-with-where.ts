import { FindOptionsWhere, ObjectLiteral, Repository, SelectQueryBuilder } from "typeorm";
import { prepareQuery } from "./prepare-query";
import { Pagination } from "../../shared/dto/pagination.dto";
import { FindOptionsRelations } from "typeorm";

//* ESTE METODO NOS SIMPLIFICA LA PAGINACION A UN REPOSITOY, NOS AHORRA ESTAR HACIENDO EL CALCULO DE LIMIT-OFFSET
//* SE USA EN BASE QUERY SERVICE, Y SIEMPRE NOS TRAE LOS DATOS Y EL TOTAL ENCONTRADOS AUNQUE ESTE PAGINADO
export const findWithWhere =  async <T extends ObjectLiteral>(
  repository: Repository<T>,
  where: FindOptionsWhere<T> | FindOptionsWhere<T>[] = {},
  pagination?: Pagination,
  relations?: FindOptionsRelations<T>
): Promise<{ data: T[], total: number }> => {

  //* USAMOS EL HELPER PREPARE QUERY PARA HACER EL CALCULO DE PAGE-LIMIT A LIMIT-OFFSET NECESARIO PARA BASE DE DATOS
  //* ADEMAS USAMOS POR DEFECTO EL CREATEDAT ORDER BY DESC 
  const parameters = prepareQuery(pagination);

  const [data, total] = await repository.findAndCount({
    where,
    relations,
    ...parameters
  });
  return { data, total }
}


//* SE USA EN BASE QUERY SERVICE, MISMA SITUACION, NOS ABSTRAE DE FORMA SENSILLA EL WHERE Y RELATIONS
export const findOneWithWhere =  async <T extends ObjectLiteral>(
  repository: Repository<T>,
  where: FindOptionsWhere<T> | FindOptionsWhere<T>[] = {},
  relations?: FindOptionsRelations<T>
): Promise< T | null> => {
  const data = await repository.findOne({
    where,
    relations,
  });
  return  data ;
}

export const findWithQB = async <T extends ObjectLiteral>(
  repository: Repository<T>,
  alias: string,
  callbackWhere?: (qb: SelectQueryBuilder<T>, alias: string) => void,
  pagination?: Pagination,
  relations?: FindOptionsRelations<T>,
): Promise<{ data: T[]; total: number }> => {

  //* CREAMOS EL QUERY BUILDER
  const qb = repository.createQueryBuilder(alias);

  //* CREAMOS LOS JOINS DE LAS RELACIONES
  if(relations){
    Object.keys(relations).forEach((key) => {
      qb.leftJoinAndSelect(`${alias}.${key}`, key);
    });
  }
  

  //* EJECUTAMOS EL CALLBACK DONDE AGREGAMOS LOS WHERE
  if (callbackWhere) {
    callbackWhere(qb, alias);
  }

  //* PAGINAMOS LA CONSULTA SI EXISTE PAGINACION
  if (pagination) {
    const params = prepareQuery(pagination);
    qb.skip(params.skip).take(params.take)
    if (pagination?.field) {
      qb.orderBy(`${alias}.${pagination.field}`, (pagination.order ?? 'ASC') as 'ASC' | 'DESC');
    }
  }

  //* RETORNO DEL CONTEO Y LOS DATOS
  const [data, total] = await qb.getManyAndCount();
  return { data, total };
};
