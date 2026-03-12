import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async overview(companyId: string) {
    const [employees, pendingLeaves, payroll] = await Promise.all([
      this.prisma.employee.count({ where: { companyId } }),
      this.prisma.leaveRequest.count({ where: { companyId, status: 'PENDING' } }),
      this.prisma.payroll.aggregate({ where: { companyId }, _sum: { netSalary: true } })
    ]);

    return {
      employees,
      pendingLeaves,
      totalNetPayroll: payroll._sum.netSalary || 0
    };
  }
}
