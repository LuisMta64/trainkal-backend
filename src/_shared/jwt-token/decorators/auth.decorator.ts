import { applyDecorators, SetMetadata, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TypeGuard } from 'src/_shared/jwt-token';
import { UserType } from 'src/users/enums/user-type.enum';

export function Auth( typeRole?: UserType[] ) {
  return applyDecorators(
    SetMetadata('UserType', typeRole),
    UseGuards(AuthGuard('jwt'), TypeGuard)
  );
}
