import { Injectable } from '@nestjs/common';
import { Role } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { PasswordService } from '../../common/security/password.service';

@Injectable()
export class CompaniesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly passwordService: PasswordService
  ) {}

  create(data: { name: string; domain?: string; adminEmail: string; adminPassword: string }) {
    const passwordHash = this.passwordService.hashPassword(data.adminPassword);

    return this.prisma.company.create({
      data: {
        name: data.name,
        domain: data.domain,
        users: {
          create: {
            email: data.adminEmail,
            passwordHash,
            role: Role.ADMIN
          }
        }
      },
      include: {
        users: {
          select: { id: true, email: true, role: true }
        }
      }
    });
  }
}
