import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class AttendanceService {
  constructor(private readonly prisma: PrismaService) {}

  checkIn(companyId: string, employeeId: string) {
    return this.prisma.attendance.create({ data: { companyId, employeeId, checkInAt: new Date() } });
  }

  checkOut(companyId: string, employeeId: string) {
    return this.prisma.attendance.updateMany({
      where: { companyId, employeeId, checkOutAt: null },
      data: { checkOutAt: new Date() }
    });
  }
}
