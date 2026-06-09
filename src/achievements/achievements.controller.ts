import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { ApiDefaultErrorResponses } from 'src/_shared/jwt-token';

@ApiBearerAuth('access-token')
@ApiDefaultErrorResponses()
@Controller('achievements')
export class AchievementsController {
  constructor() {}

}
