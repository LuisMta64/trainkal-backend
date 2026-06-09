import { Body, Controller, Get, Post } from '@nestjs/common';
import { GeminiAiService } from './services/gemini-ai.service';
import { CalculateMacrosDto } from './dto/calculate-macros.dto';
import { ApiBearerAuth, ApiCreatedResponse } from '@nestjs/swagger';
import { RecomendatedMacrosResponse } from './dto/recomendated-macros.response';
import * as jwtToken from 'src/_shared/jwt-token';
import { CalculateMacrosByAlimentDto } from './dto/calculate-macros-by-note.dto';
import { CalculatedEatedAiResponse } from './dto/calculated-aliment-by-ai.response';

@ApiBearerAuth('access-token')
@jwtToken.ApiDefaultErrorResponses()
@Controller('ai')
export class GeminiAiController {
  constructor(private readonly geminiAiService: GeminiAiService) {}


  @ApiCreatedResponse({ type: RecomendatedMacrosResponse })
  @jwtToken.Auth()
  @Post('calculate-consume')
  async calcular(
    @Body() body: CalculateMacrosDto,
    @jwtToken.GetPayload() payload: jwtToken.TokenPayload
  ) {
    return this.geminiAiService.calculateConsume(body, payload);
  }



  @ApiCreatedResponse({ type: CalculatedEatedAiResponse })
  @jwtToken.Auth()
  @Post('calculate-eated/note')
  async calcularByNote(
    @Body() body: CalculateMacrosByAlimentDto
  ) {
    return this.geminiAiService.calculateConsumedByNoteAi(body);
  }


  @ApiCreatedResponse({ type: RecomendatedMacrosResponse })
  @jwtToken.Auth()
  @Get('lastRecomendation')
  async getLastRecomendation(
    @jwtToken.GetPayload() payload: jwtToken.TokenPayload
  ) {
    return this.geminiAiService.getLastRecomendation(payload);
  }
}
