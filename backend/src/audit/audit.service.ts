import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuditService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: { entityType?: string; limit?: number }) {
    const limit = Math.max(1, Math.min(200, Number(query.limit) || 50));
    const where: any = {};
    if (query.entityType) where.entityType = query.entityType;

    return this.prisma.auditLog.findMany({
      where,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { id: true, name: true, username: true, role: true } },
      },
    });
  }
}
