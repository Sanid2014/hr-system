import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class DocumentsService {
  constructor(private readonly prisma: PrismaService) {}

  create(companyId: string, data: any) {
    return this.prisma.document.create({ data: { ...data, companyId } });
  }
}
