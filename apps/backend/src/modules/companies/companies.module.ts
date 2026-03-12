import { Module } from '@nestjs/common';
import { CompaniesController } from './companies.controller';
import { CompaniesService } from './companies.service';
import { PrismaService } from '../../database/prisma.service';
import { PasswordService } from '../../common/security/password.service';

@Module({ controllers: [CompaniesController], providers: [CompaniesService, PrismaService, PasswordService] })
export class CompaniesModule {}
