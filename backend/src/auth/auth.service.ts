import { Injectable, UnauthorizedException, BadRequestException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService
  ) {}

  async login(email: string, passwordHash: string, companySlug: string) {
    const company = await this.prisma.company.findUnique({
      where: { slug: companySlug }
    });

    if (!company) {
      throw new UnauthorizedException('Invalid company workspace or credentials');
    }

    const user = await this.prisma.user.findUnique({
      where: {
        companyId_email: {
          companyId: company.id,
          email: email
        }
      },
      include: {
        role: true,
        employee: true
      }
    });

    if (!user || user.status !== 'ACTIVE') {
      throw new UnauthorizedException('Invalid company workspace or credentials');
    }

    const passwordMatch = await bcrypt.compare(passwordHash, user.passwordHash);
    if (!passwordMatch) {
      throw new UnauthorizedException('Invalid company workspace or credentials');
    }

    // Update last login
    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() }
    });

    const payload = {
      sub: user.id,
      email: user.email,
      companyId: user.companyId,
      role: user.role.name,
      employeeId: user.employeeId
    };

    return {
      accessToken: this.jwtService.sign(payload),
      refreshToken: this.jwtService.sign(payload, { expiresIn: '7d' }),
      user: {
        id: user.id,
        email: user.email,
        role: user.role.name,
        companyId: user.companyId,
        employee: user.employee ? {
          id: user.employee.id,
          firstName: user.employee.firstName,
          lastName: user.employee.lastName
        } : null
      }
    };
  }

  async registerTenant(dto: {
    companyName: string;
    companySlug: string;
    adminEmail: string;
    passwordHash: string;
    firstName: string;
    lastName?: string;
  }) {
    const existingCompany = await this.prisma.company.findUnique({
      where: { slug: dto.companySlug }
    });

    if (existingCompany) {
      throw new ConflictException('Company workspace slug already exists');
    }

    // Implement transaction to create Tenant + Role + Employee + User
    return this.prisma.$transaction(async (tx) => {
      // 1. Create company
      const company = await tx.company.create({
        data: {
          name: dto.companyName,
          slug: dto.companySlug
        }
      });

      // 2. Create default Admin Role
      const role = await tx.role.create({
        data: {
          companyId: company.id,
          name: 'ADMIN'
        }
      });

      // 3. Link all existing seeded permissions to this Admin role
      const allPermissions = await tx.permission.findMany();
      if (allPermissions.length > 0) {
        await tx.rolePermission.createMany({
          data: allPermissions.map(p => ({
            roleId: role.id,
            permissionId: p.id
          }))
        });
      }

      // 4. Create Employee Profile
      const employee = await tx.employee.create({
        data: {
          companyId: company.id,
          employeeCode: 'EMP-ADMIN-01',
          firstName: dto.firstName,
          lastName: dto.lastName || '',
          email: dto.adminEmail,
          hireDate: new Date(),
          status: 'ACTIVE'
        }
      });

      // 5. Hash Password & Create User account
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(dto.passwordHash, salt);

      const user = await tx.user.create({
        data: {
          companyId: company.id,
          roleId: role.id,
          employeeId: employee.id,
          email: dto.adminEmail,
          passwordHash: hashedPassword,
          status: 'ACTIVE'
        }
      });

      // Create initial audit log
      await tx.auditLog.create({
        data: {
          companyId: company.id,
          userId: user.id,
          action: 'CREATE',
          entity: 'Company',
          entityId: company.id,
          newValue: { name: company.name, admin: user.email }
        }
      });

      const payload = {
        sub: user.id,
        email: user.email,
        companyId: user.companyId,
        role: role.name,
        employeeId: employee.id
      };

      return {
        success: true,
        company: {
          id: company.id,
          name: company.name,
          slug: company.slug
        },
        tokens: {
          accessToken: this.jwtService.sign(payload),
          refreshToken: this.jwtService.sign(payload, { expiresIn: '7d' })
        }
      };
    });
  }
}
