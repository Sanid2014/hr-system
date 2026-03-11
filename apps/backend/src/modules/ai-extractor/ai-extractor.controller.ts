import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { IsString } from 'class-validator';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { AiExtractorService } from './ai-extractor.service';

class ExtractContractDto {
  @IsString() text!: string;
}

@Controller('ai/contracts')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class AiExtractorController {
  constructor(private readonly aiExtractorService: AiExtractorService) {}

  @Post('extract')
  @Roles('ADMIN', 'HR_MANAGER')
  extract(@Body() dto: ExtractContractDto) {
    return this.aiExtractorService.extractContractDetails(dto.text);
  }
}
