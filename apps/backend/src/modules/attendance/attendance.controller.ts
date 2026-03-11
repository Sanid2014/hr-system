import { BadRequestException, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser, AuthUser } from '../../common/decorators/current-user.decorator';
import { AttendanceService } from './attendance.service';

@Controller('attendance')
@UseGuards(AuthGuard('jwt'))
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post('check-in')
  checkIn(@CurrentUser() user: AuthUser) {
    if (!user.employeeId) throw new BadRequestException('Employee account required for attendance check-in');
    return this.attendanceService.checkIn(user.companyId, user.employeeId);
  }

  @Post('check-out')
  checkOut(@CurrentUser() user: AuthUser) {
    if (!user.employeeId) throw new BadRequestException('Employee account required for attendance check-out');
    return this.attendanceService.checkOut(user.companyId, user.employeeId);
  }
}
