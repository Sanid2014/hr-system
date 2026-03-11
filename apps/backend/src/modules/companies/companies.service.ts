import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class CompaniesService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: { name: string; domain?: string }) {
    return this.prisma.company.create({ data });
  }
}
