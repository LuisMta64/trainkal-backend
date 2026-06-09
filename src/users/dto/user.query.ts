import { IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { ApiProperty, IntersectionType } from "@nestjs/swagger";
import { Pagination } from "src/_shared/shared/dto/pagination.dto";
import { isAllNullOrUndefined } from "src/_shared/shared/utils/is-all-object-null";
import { UserType } from "../enums/user-type.enum";

export class SearchUserDto {

  @ApiProperty({ required: false, description: 'Identificador o nombre de usuario para buscar', example: 'jdoe123' })
  @IsOptional()
  @IsString()
  identifier?: string;


  @ApiProperty({ required: false, description: 'Tipo de usuario a buscar', example: UserType.ADMIN, enum: UserType })
  @IsOptional()
  @IsEnum(UserType)
  userType?: UserType;
}

export class GetUsersQueryDto extends IntersectionType(
  Pagination,
  SearchUserDto,
) { }

export const extractSearchUsers = (original: GetUsersQueryDto): SearchUserDto | undefined => {
  const toReturn: SearchUserDto = {
    identifier: original.identifier,
    userType: original.userType,
  } 
  return !isAllNullOrUndefined(toReturn) ? toReturn: undefined;
} 