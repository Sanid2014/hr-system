import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class LeavesService {
  constructor(private readonly prisma: PrismaService) {}

  request(companyId: string, employeeId: string, data: { startDate: string; endDate: string; reason: string }) {
    return this.prisma.leaveRequest.create({
      data: {
        companyId,
        employeeId,
        reason: data.reason,
        startDate: new Date(data.startDate),
        endDate: new Date(data.endDate)
      }
    });
  }

  async review(companyId: string, leaveId: string, reviewerId: string, status: 'APPROVED' | 'REJECTED') {
    const leave = await this.prisma.leaveRequest.findFirst({ where: { id: leaveId, companyId } });
    if (!leave) throw new NotFoundException('Leave request not found for this company');

    return this.prisma.leaveRequest.update({
      where: { id: leaveId },
      data: { status, reviewedBy: reviewerId, reviewedAt: new Date() }
    });
  }
}
