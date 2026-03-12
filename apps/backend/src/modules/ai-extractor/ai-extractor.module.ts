import { Module } from '@nestjs/common';
import { AiExtractorController } from './ai-extractor.controller';
import { AiExtractorService } from './ai-extractor.service';

@Module({ controllers: [AiExtractorController], providers: [AiExtractorService] })
export class AiExtractorModule {}
