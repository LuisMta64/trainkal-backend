import { ApiProperty } from '@nestjs/swagger';
import { BaseResponse } from 'src/_shared/shared/dto/base.response';
import { User } from '../entities/user.entity';
import { UserType } from '../enums/user-type.enum';

export class UserResponse {
  @ApiProperty({ description: 'Identificador único del usuario', example: 'a1b2c3d4-5678-90ab-cdef-1234567890ab' })
  id!: string;

  @ApiProperty({ description: 'Nombre de usuario público', example: 'jdoe123' })
  username!: string;

  @ApiProperty({ description: 'Nombre completo del usuario', example: 'Juan Doe' })
  name!: string;

  @ApiProperty({ description: 'Correo electrónico registrado', example: 'juan.doe@example.com' })
  email!: string;


  @ApiProperty({ description: 'Numero de dias en racha registrando comidas', example: '0' })
  streak!: number;

  @ApiProperty()
  phone!: string;

  @ApiProperty({ description: 'Fecha de creación del registro', example: '2025-08-04T21:54:44.000Z' })
  createdAt!: Date;

  @ApiProperty({ description: 'Tipo de usuario asignado', enum: UserType, example: UserType.USER })
  userType!: UserType;
}

export class ResponseUserList extends BaseResponse<UserResponse[]> {
  @ApiProperty({ type: [UserResponse], description: 'Lista de usuarios devuelta en la consulta' })
  declare data: UserResponse[];

  @ApiProperty({ description: 'Cantidad total de elementos disponibles' })
  declare total: number;
}

export const userToResponse = (user: User): UserResponse => ({
  id: user.id,
  name: user.name,
  createdAt: user.createdAt,
  email: user.email,
  username: user.username,
  phone: user.phone,
  streak: user.streak,
  userType: user.userType,
})