import { Injectable } from '@nestjs/common';
import { randomBytes, scryptSync, timingSafeEqual } from 'crypto';

@Injectable()
export class PasswordService {
  hashPassword(password: string) {
    const salt = randomBytes(16).toString('hex');
    const hash = scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${hash}`;
  }

  verifyPassword(password: string, storedValue: string) {
    const [salt, savedHash] = storedValue.split(':');
    if (!salt || !savedHash) return false;

    const hashBuffer = scryptSync(password, salt, 64);
    const savedHashBuffer = Buffer.from(savedHash, 'hex');

    if (hashBuffer.length !== savedHashBuffer.length) return false;
    return timingSafeEqual(hashBuffer, savedHashBuffer);
  }
}
