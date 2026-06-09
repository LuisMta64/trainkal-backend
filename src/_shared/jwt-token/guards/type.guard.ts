import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { User } from 'src/users/entities/user.entity';
import { UserType } from 'src/users/enums/user-type.enum';
import { TokenPayload } from '../interfaces/jwt-payload.interface';

@Injectable()
export class TypeGuard implements CanActivate {

  constructor(
    private readonly reflector: Reflector
  ){}

  canActivate( context: ExecutionContext ): boolean | Promise<boolean> | Observable<boolean> {
    const type = this.reflector.get<UserType[]>('UserType', context.getHandler())
    if(!type) return true

    const user = context.switchToHttp().getRequest().user as TokenPayload
    if( type.includes(user.userType) ){
      return true
    }else{
      throw new ForbiddenException(`The user ${ user.username } have no access to this route`)
    }
  }
}
