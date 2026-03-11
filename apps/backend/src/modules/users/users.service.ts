import { Injectable } from '@nestjs/common';
import { Role } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { PasswordService } from '../../common/security/password.service';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly passwordService: PasswordService
  ) {}

  create(companyId: string, payload: { email: string; password: string; role: Role; employeeId?: string }) {
    const passwordHash = this.passwordService.hashPassword(payload.password);
    return this.prisma.user.create({
      data: {
        email: payload.email,
        role: payload.role,
        employeeId: payload.employeeId,
        passwordHash,
        companyId
      }
    });
  }
}
