import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './database/prisma.service';
import { AuthModule } from './modules/auth/auth.module';
import { CompaniesModule } from './modules/companies/companies.module';
import { EmployeesModule } from './modules/employees/employees.module';
import { AttendanceModule } from './modules/attendance/attendance.module';
import { PayrollModule } from './modules/payroll/payroll.module';
import { LeavesModule } from './modules/leaves/leaves.module';
import { DocumentsModule } from './modules/documents/documents.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { AiExtractorModule } from './modules/ai-extractor/ai-extractor.module';
import { UsersModule } from './modules/users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    CompaniesModule,
    EmployeesModule,
    AttendanceModule,
    PayrollModule,
    LeavesModule,
    DocumentsModule,
    DashboardModule,
    AiExtractorModule,
    UsersModule
  ],
  providers: [PrismaService]
})
export class AppModule {}
