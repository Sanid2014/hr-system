import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class PayrollService {
  constructor(private readonly prisma: PrismaService) {}

  createRecord(companyId: string, data: { employeeId: string; month: number; year: number; bonuses: number; deductions: number }) {
    return this.prisma.employee.findFirstOrThrow({ where: { id: data.employeeId, companyId } }).then((employee) => {
      const baseSalary = Number(employee.salary);
      const netSalary = baseSalary + data.bonuses - data.deductions;
      return this.prisma.payroll.create({
        data: { ...data, companyId, baseSalary, netSalary }
      });
    });
  }
}
