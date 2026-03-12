import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { PrismaService } from '../../database/prisma.service';
import { PasswordService } from '../../common/security/password.service';

@Module({
  controllers: [UsersController],
  providers: [UsersService, PrismaService, PasswordService]
})
export class UsersModule {}
