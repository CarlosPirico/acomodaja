import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private users: UserService, private jwt: JwtService) {}

  async register(email: string, password: string) {
    const user = this.users.create(email, password);
    return { id: user.id, email: user.email };
  }

  async login(email: string, password: string) {
    const user = await this.users.findByEmail(email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    // need passwordHash, re-fetch with select
    const full = await (this.users as any)['repo'].createQueryBuilder('u')
      .addSelect('u.passwordHash')
      .where('u.email = :email', { email })
      .getOne();

    if (!full) throw new UnauthorizedException('Invalid credentials');
    const ok = await bcrypt.compare(password, full.passwordHash);
    if (!ok) throw new UnauthorizedException('Invalid credentials');

    const payload = { sub: full.id, email: full.email, roles: full.roles ?? ['user'] };
    const access_token = await this.jwt.signAsync(payload);
    return { access_token };
  }
}
