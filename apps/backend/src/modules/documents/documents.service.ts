import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class DocumentsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(companyId: string, data: { employeeId: string; name: string; type: string; fileUrl: string; uploadedBy: string }) {
    const employee = await this.prisma.employee.findFirst({ where: { id: data.employeeId, companyId } });
    if (!employee) throw new NotFoundException('Employee not found for this company');

    return this.prisma.document.create({ data: { ...data, companyId } });
  }
}
