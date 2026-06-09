import { ApiProperty } from "@nestjs/swagger";

export class ErrorResponseDto {
  @ApiProperty({ example: 'Internal Server Error' })
  error: string;

  @ApiProperty({ example: 'Some server error occurs' })
  message: string | string[];

  @ApiProperty({ example: '2025-08-04T21:54:44.000Z' })
  timestamp: string;

  @ApiProperty({ example: '/api/some' })
  path: string;
}
