import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { IsInt, IsNumber, IsString, Max, Min } from 'class-validator';
import { CurrentUser, AuthUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { PayrollService } from './payroll.service';

class CreatePayrollDto {
  @IsString() employeeId!: string;
  @IsInt() @Min(1) @Max(12) month!: number;
  @IsInt() year!: number;
  @IsNumber() bonuses!: number;
  @IsNumber() deductions!: number;
}

@Controller('payroll')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class PayrollController {
  constructor(private readonly payrollService: PayrollService) {}

  @Post()
  @Roles('ADMIN', 'HR_MANAGER')
  create(@CurrentUser() user: AuthUser, @Body() dto: CreatePayrollDto) {
    return this.payrollService.createRecord(user.companyId, dto);
  }
}
