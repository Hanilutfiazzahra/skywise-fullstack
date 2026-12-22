import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const email = registerDto.email.trim().toLowerCase();

    const sudahAda = await this.prisma.user.findUnique({ where: { email } });
    if (sudahAda) {
      throw new ConflictException('Email sudah terdaftar.');
    }

    const password = await bcrypt.hash(registerDto.password, 10);
    const user = await this.prisma.user.create({
      data: { name: registerDto.name.trim(), email, password },
    });

    return this.tanpaPassword(user);
  }

  async login(loginDto: LoginDto) {
    const email = loginDto.email.trim().toLowerCase();

    const user = await this.prisma.user.findUnique({ where: { email } });
    const passwordCocok = user
      ? await bcrypt.compare(loginDto.password, user.password)
      : false;

    if (!user || !passwordCocok) {
      throw new UnauthorizedException('Email atau password salah.');
    }

    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return { accessToken, user: this.tanpaPassword(user) };
  }

  private tanpaPassword(user: {
    id: string;
    name: string;
    email: string;
    password: string;
    role: string;
    createdAt: Date;
  }) {
    const { password, ...data } = user;
    return data;
  }
}
