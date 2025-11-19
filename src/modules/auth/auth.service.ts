import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UserService,
    private jwtService: JwtService,
  ) {}

  async register(input: RegisterDto) {
    return await this.usersService.create(input);
  }

  async login(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    // Ajeitar
    const full = await (this.usersService as any)['repo']
      .createQueryBuilder('u')
      .addSelect('u.passwordHash')
      .where('u.email = :email', { email })
      .getOne();

    if (!full) throw new UnauthorizedException('Invalid credentials');
    const ok = await bcrypt.compare(password, full.passwordHash);
    if (!ok) throw new UnauthorizedException('Invalid credentials');

    const payload = {
      sub: full.id,
      email: full.email,
      roles: full.roles ?? ['user'],
    };
    const access_token = await this.jwtService.signAsync(payload);
    return { access_token };
  }
}
