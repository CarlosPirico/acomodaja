import { Injectable, BadRequestException } from '@nestjs/common';
import * as crypto from 'crypto';

@Injectable()
export class CustomerService {
  // Translate CI get_cc_cvc_encrypted($cvc, $token)
  getCcCvcEncrypted(cvc: string, token: string): { iv: string; tag: string; data: string } {
    if (!/^[0-9]{3,4}$/.test(cvc) || !token) {
      throw new BadRequestException('Invalid CVC or token');
    }
    // Derive a 32-byte key from token (PBKDF2)
    const salt = Buffer.from('minical-cvc-salt');
    const key = crypto.pbkdf2Sync(token, salt, 100000, 32, 'sha256');
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
    const enc = Buffer.concat([cipher.update(cvc, 'utf8'), cipher.final()]);
    const tag = cipher.getAuthTag();
    return {
      iv: iv.toString('base64'),
      tag: tag.toString('base64'),
      data: enc.toString('base64'),
    };
  }
}
