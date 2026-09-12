import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto, UpdateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async create(dto: CreateUserDto, currentUserId?: string) {
    const existing = await this.prisma.user.findFirst({
      where: {
        OR: [
          { email: dto.email.toLowerCase().trim() },
          { username: dto.username.trim() },
        ],
      },
    });

    if (existing) {
      throw new BadRequestException('Email or username already in use');
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(dto.password, salt);

    const user = await this.prisma.user.create({
      data: {
        name: dto.name,
        username: dto.username.trim(),
        email: dto.email.toLowerCase().trim(),
        passwordHash,
        role: dto.role || 'STAFF',
        isActive: dto.isActive !== undefined ? dto.isActive : true,
      },
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });

    await this.prisma.auditLog.create({
      data: {
        userId: currentUserId,
        action: 'USER_CREATED',
        entityType: 'USER',
        entityId: user.id,
        details: `Created user ${user.username} with role ${user.role}`,
      },
    });

    return user;
  }

  async update(id: string, dto: UpdateUserDto, currentUserId?: string) {
    await this.findOne(id);

    const data: any = { ...dto };
    if (dto.password) {
      const salt = await bcrypt.genSalt(10);
      data.passwordHash = await bcrypt.hash(dto.password, salt);
      delete data.password;
    }

    if (dto.email) {
      data.email = dto.email.toLowerCase().trim();
    }

    const updated = await this.prisma.user.update({
      where: { id },
      data,
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        role: true,
        isActive: true,
        updatedAt: true,
      },
    });

    await this.prisma.auditLog.create({
      data: {
        userId: currentUserId,
        action: 'USER_UPDATED',
        entityType: 'USER',
        entityId: id,
        details: `Updated user ${updated.username}`,
      },
    });

    return updated;
  }

  async remove(id: string, currentUserId?: string) {
    const user = await this.findOne(id);
    await this.prisma.user.delete({ where: { id } });

    await this.prisma.auditLog.create({
      data: {
        userId: currentUserId,
        action: 'USER_DELETED',
        entityType: 'USER',
        entityId: id,
        details: `Deleted user ${user.username}`,
      },
    });

    return { message: 'User deleted successfully' };
  }
}
