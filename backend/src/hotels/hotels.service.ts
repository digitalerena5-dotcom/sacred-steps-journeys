import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateHotelDto } from './dto/create-hotel.dto';

@Injectable()
export class HotelsService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: { city?: string; search?: string }) {
    const where: any = {};
    if (query.city) where.city = { contains: query.city };
    if (query.search) {
      where.OR = [
        { name: { contains: query.search } },
        { address: { contains: query.search } },
        { description: { contains: query.search } },
      ];
    }

    return this.prisma.hotel.findMany({
      where,
      orderBy: { starRating: 'desc' },
    });
  }

  async findOne(id: string) {
    const hotel = await this.prisma.hotel.findUnique({
      where: { id },
      include: {
        packageHotels: {
          include: {
            package: {
              select: { id: true, title: true, type: true, price: true },
            },
          },
        },
      },
    });

    if (!hotel) throw new NotFoundException(`Hotel ${id} not found`);
    return hotel;
  }

  async create(dto: CreateHotelDto, userId?: string) {
    const hotel = await this.prisma.hotel.create({
      data: {
        name: dto.name,
        city: dto.city,
        starRating: dto.starRating ?? 3,
        address: dto.address,
        distanceFromHaram: dto.distanceFromHaram,
        distanceFromMasjidNabawi: dto.distanceFromMasjidNabawi,
        description: dto.description,
        featuredImage: dto.featuredImage,
        galleryImages: dto.galleryImages,
      },
    });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'HOTEL_CREATED',
        entityType: 'HOTEL',
        entityId: hotel.id,
        details: `Created hotel ${hotel.name} in ${hotel.city}`,
      },
    });

    return hotel;
  }

  async update(id: string, dto: Partial<CreateHotelDto>, userId?: string) {
    await this.findOne(id);
    const updated = await this.prisma.hotel.update({
      where: { id },
      data: dto,
    });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'HOTEL_UPDATED',
        entityType: 'HOTEL',
        entityId: id,
        details: `Updated hotel ${updated.name}`,
      },
    });

    return updated;
  }

  async remove(id: string, userId?: string) {
    const hotel = await this.findOne(id);
    await this.prisma.hotel.delete({ where: { id } });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'HOTEL_DELETED',
        entityType: 'HOTEL',
        entityId: id,
        details: `Deleted hotel ${hotel.name}`,
      },
    });

    return { message: 'Hotel deleted successfully' };
  }
}
