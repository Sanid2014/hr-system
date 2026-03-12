import { BadRequestException, Body, Controller, Headers, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { CompaniesService } from './companies.service';

class CreateCompanyDto {
  @IsString() name!: string;
  @IsOptional() @IsString() domain?: string;
  @IsEmail() adminEmail!: string;
  @IsString() @MinLength(8) adminPassword!: string;
}

@Controller('companies')
export class CompaniesController {
  constructor(private readonly companiesService: CompaniesService) {}

  @Post('bootstrap')
  bootstrap(@Body() dto: CreateCompanyDto, @Headers('x-setup-key') setupKey?: string) {
    const expectedKey = process.env.SETUP_KEY;
    if (!expectedKey || !setupKey || setupKey !== expectedKey) {
      throw new BadRequestException('Invalid setup key');
    }
    return this.companiesService.create(dto);
  }

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN')
  create(@Body() dto: CreateCompanyDto) {
    return this.companiesService.create(dto);
  }
}
