import { Pagination } from "../../shared/dto/pagination.dto";
import { FindManyOptions, FindOptionsOrder } from 'typeorm';


//* PARA HACER EL CALCULO DE PAGE-LIMIT A LIMIT-OFFSET NECESARIO PARA BASE DE DATOS
//* TAMBIEN NOS DA UN OBJETO YA HECHO SOLO PARA DESESCTRUCTURAR A LA HORA DE HACER UNA CONSULTA A UN REPOSITORY
export const prepareQuery= <T>(
  pagination?: Pagination,
  defaultField: string = 'createdAt'
): Partial<FindManyOptions<T>> => {
  if (!pagination) return {};

  const skip = pagination.limit * (pagination.page - 1);
  const take = pagination.limit;
  const order = { [pagination.field ?? defaultField]: pagination.order as 'ASC' | 'DESC' } as FindOptionsOrder<T>;

  return { skip, take, order };
};
