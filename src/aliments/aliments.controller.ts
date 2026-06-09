import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { AlimentsLogicService } from './services/aliments.logic.service';
import { CreateAlimentDto } from './dto/aliment.dto';
import { ApiBearerAuth, ApiOkResponse } from '@nestjs/swagger';
import { AlimentResponse, ResponseAlimentList } from './dto/aliment.response';
import { extractSearchAliments, GetAlimentQueryDto } from './dto/aliment.query';
import { extractPagination } from 'src/_shared/database/helpers/extract-pagination';
import { ApiDefaultErrorResponses, Auth } from 'src/_shared/jwt-token';
import { UserType } from 'src/users/enums/user-type.enum';

@Controller('aliments')
@ApiBearerAuth('access-token')
@ApiDefaultErrorResponses()
export class AlimentsController {
  constructor(private readonly alimentsService: AlimentsLogicService) {}

  @Get()
  @Auth()
  @ApiOkResponse({ type: ResponseAlimentList })
  async get(
    @Query() getAlimentQueryDto: GetAlimentQueryDto
  ) {
    const pagination = extractPagination(getAlimentQueryDto)
    const search = extractSearchAliments(getAlimentQueryDto)
    return await this.alimentsService.getAliments(pagination, search);
  }

  @Post()
  @Auth([ UserType.ADMIN ])
  @ApiOkResponse({ type: AlimentResponse })
  async create(
    @Body() createAlimentDto: CreateAlimentDto
  ) {
    return await this.alimentsService.createAliment(createAlimentDto);
  }

  @Post('many')
  @Auth([ UserType.ADMIN ])
  @ApiOkResponse({ type: ResponseAlimentList })
  async createMany(
    @Body() createAlimentDto: CreateAlimentDto[]
  ) {
    return await this.alimentsService.createAlimentMany(createAlimentDto);
  }
}
