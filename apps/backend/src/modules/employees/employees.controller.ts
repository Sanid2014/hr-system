import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { IsDateString, IsEmail, IsNumber, IsOptional, IsString } from 'class-validator';
import { CurrentUser, AuthUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { EmployeesService } from './employees.service';

class CreateEmployeeDto {
  @IsString() firstName!: string;
  @IsString() lastName!: string;
  @IsEmail() email!: string;
  @IsString() jobTitle!: string;
  @IsOptional() @IsString() departmentId?: string;
  @IsNumber() salary!: number;
  @IsString() contractType!: string;
  @IsDateString() contractStartAt!: string;
}

@Controller('employees')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  @Get()
  @Roles('ADMIN', 'HR_MANAGER')
  findAll(@CurrentUser() user: AuthUser) {
    return this.employeesService.findAll(user.companyId);
  }

  @Post()
  @Roles('ADMIN', 'HR_MANAGER')
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateEmployeeDto) {
    return this.employeesService.create(user.companyId, dto);
  }
}
