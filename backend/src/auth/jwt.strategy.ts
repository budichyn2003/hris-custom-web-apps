import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from '../prisma.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'stackplus-secret-key-1234567890'
    });
  }

  async validate(payload: any) {
    // Verify user is still active in database
    const user = await this.prisma.user.findUnique({
      where: { id: payload.sub }
    });

    if (!user || user.status !== 'ACTIVE') {
      throw new UnauthorizedException('Session user is inactive or deleted');
    }

    return {
      id: payload.sub,
      email: payload.email,
      companyId: payload.companyId,
      role: payload.role,
      employeeId: payload.employeeId
    };
  }
}
