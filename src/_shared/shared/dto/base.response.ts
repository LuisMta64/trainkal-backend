import { ApiProperty } from "@nestjs/swagger"
export class BaseResponse<T>{
    @ApiProperty({ description: 'Datos devueltos en la respuesta', type: Object })
    data: T;

    @ApiProperty({ description: 'Número total de resultados disponibles' })
    total: number;
}