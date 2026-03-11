import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class LeavesService {
  constructor(private readonly prisma: PrismaService) {}

  request(companyId: string, employeeId: string, data: { startDate: string; endDate: string; reason: string }) {
    return this.prisma.leaveRequest.create({
      data: { companyId, employeeId, reason: data.reason, startDate: new Date(data.startDate), endDate: new Date(data.endDate) }
    });
  }

  review(companyId: string, leaveId: string, reviewerId: string, status: 'APPROVED' | 'REJECTED') {
    return this.prisma.leaveRequest.update({
      where: { id: leaveId, companyId },
      data: { status, reviewedBy: reviewerId, reviewedAt: new Date() }
    });
  }
}
