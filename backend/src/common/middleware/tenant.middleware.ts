import { Injectable, NestMiddleware, NotFoundException, BadRequestException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class TenantMiddleware implements NestMiddleware {
  constructor(private readonly prisma: PrismaService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const slug = req.headers['x-company-slug'] as string;

    // Skip verification for auth register-tenant or health-checks
    if (req.path.includes('/auth/register-tenant') || req.path.includes('/system/health')) {
      return next();
    }

    if (!slug) {
      throw new BadRequestException('Missing x-company-slug workspace header');
    }

    const company = await this.prisma.company.findUnique({
      where: { slug }
    });

    if (!company) {
      throw new NotFoundException(`Company workspace matching slug '${slug}' not found`);
    }

    // Attach tenant profile to request object
    (req as any).tenant = {
      id: company.id,
      name: company.name,
      slug: company.slug
    };

    next();
  }
}
