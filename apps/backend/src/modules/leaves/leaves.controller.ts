import { Body, Controller, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { IsDateString, IsIn, IsString } from 'class-validator';
import { CurrentUser, AuthUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { LeavesService } from './leaves.service';

class RequestLeaveDto {
  @IsDateString() startDate!: string;
  @IsDateString() endDate!: string;
  @IsString() reason!: string;
}

class ReviewLeaveDto {
  @IsIn(['APPROVED', 'REJECTED']) status!: 'APPROVED' | 'REJECTED';
}

@Controller('leaves')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class LeavesController {
  constructor(private readonly leavesService: LeavesService) {}

  @Post('request')
  @Roles('EMPLOYEE')
  request(@CurrentUser() user: AuthUser, @Body() dto: RequestLeaveDto) {
    return this.leavesService.request(user.companyId, user.employeeId!, dto);
  }

  @Patch(':id/review')
  @Roles('ADMIN', 'HR_MANAGER')
  review(@CurrentUser() user: AuthUser, @Param('id') id: string, @Body() dto: ReviewLeaveDto) {
    return this.leavesService.review(user.companyId, id, user.sub, dto.status);
  }
}
