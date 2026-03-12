import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class PayrollService {
  constructor(private readonly prisma: PrismaService) {}

  async createRecord(
    companyId: string,
    data: { employeeId: string; month: number; year: number; bonuses: number; deductions: number }
  ) {
    const employee = await this.prisma.employee.findFirst({ where: { id: data.employeeId, companyId } });
    if (!employee) throw new NotFoundException('Employee not found for this company');

    const baseSalary = Number(employee.salary);
    const netSalary = baseSalary + data.bonuses - data.deductions;

    return this.prisma.payroll.create({
      data: { ...data, companyId, baseSalary, netSalary }
    });
  }
}
