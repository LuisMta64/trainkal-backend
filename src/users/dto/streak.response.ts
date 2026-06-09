import { ApiProperty } from "@nestjs/swagger";

export class StreakResponse {

  @ApiProperty({ description: 'Numero de dias en racha registrando comidas', example: '0' })
  streak!: number;

}
