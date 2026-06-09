import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class LoginDto{
    
    @ApiProperty({ description: 'Correo electrónico o nombre de usuario para iniciar sesión', example: 'juan.doe@example.com' })
    @IsString()
    identifier!: string;

    @ApiProperty({ description: 'Contraseña del usuario', example: 'P@ssw0rd!' })
    @IsString()
    password!: string;
}