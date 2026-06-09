import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsPhoneNumber, IsString } from "class-validator";
import { ApiHideProperty, ApiProperty } from "@nestjs/swagger";
import { UserType } from "../enums/user-type.enum";
// import { UserType } from "../entities/user.entity";
import { PartialType } from '@nestjs/swagger';

export class CreateUserDto {

  @ApiProperty({
    description: 'Nombre de usuario único para iniciar sesión',
    example: 'jdoe123',
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  username!: string;

  @ApiProperty({
    description: 'Nombre completo del usuario',
    example: 'Juan Doe',
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    description: 'Correo electrónico válido del usuario',
    example: 'juan.doe@example.com',
    required: true,
  })
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @ApiProperty({
    description: 'Número de teléfono del usuario en formato internacional',
    example: '+5215512345678',
    required: true,
  })
  @IsPhoneNumber()
  @IsNotEmpty()
  phone!: string;

  @ApiProperty({
    description: 'Contraseña segura para el usuario',
    example: 'P@ssw0rd!',
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  password!: string;

  @ApiProperty({
    description: 'Tipo de usuario que define permisos y rol',
    enum: UserType,
    example: UserType.USER,
    required: true,
  })
  @IsEnum( UserType )
  @IsOptional()
  userType: UserType = UserType.USER;
}





export class UpdateUserDto extends PartialType(CreateUserDto) {}
