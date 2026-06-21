import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';

export interface LoginDto {
  email: string;
  passwordHash: string;
  companySlug: string;
}

export interface RegisterTenantDto {
  companyName: string;
  companySlug: string;
  adminEmail: string;
  passwordHash: string;
  firstName: string;
  lastName?: string;
}

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() body: LoginDto) {
    return this.authService.login(body.email, body.passwordHash, body.companySlug);
  }

  @Post('register-tenant')
  @HttpCode(HttpStatus.CREATED)
  async registerTenant(@Body() body: RegisterTenantDto) {
    return this.authService.registerTenant(body);
  }
}
