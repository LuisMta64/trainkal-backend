import { ApiProperty } from "@nestjs/swagger";
import { UserResponse } from "src/users/dto/user.response";

export class LoginResponse{
    @ApiProperty({ type: UserResponse, description: 'Datos del usuario autenticado' })
    user!: UserResponse;

    @ApiProperty({ description: 'Token JWT de autenticación', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' })
    token!: string;
}