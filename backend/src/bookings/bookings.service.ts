import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto, UpdateBookingStatusDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  private generateBookingRef(): string {
    const prefix = 'SSJ';
    const timestamp = Date.now().toString().slice(-6);
    const rand = Math.floor(100 + Math.random() * 900);
    return `${prefix}-${timestamp}-${rand}`;
  }

  async findAll(query: { status?: any; search?: string; page?: number; limit?: number }) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.max(1, Math.min(100, Number(query.limit) || 20));
    const skip = (page - 1) * limit;

    const where: any = {};
    if (query.status) where.bookingStatus = query.status;
    if (query.search) {
      where.OR = [
        { bookingReference: { contains: query.search } },
        { customerName: { contains: query.search } },
        { customerEmail: { contains: query.search } },
        { customerPhone: { contains: query.search } },
      ];
    }

    const [total, items] = await Promise.all([
      this.prisma.booking.count({ where }),
      this.prisma.booking.findMany({
        where,
        skip,
        take: limit,
        include: {
          package: {
            select: { id: true, title: true, type: true, price: true, airline: true },
          },
          flight: {
            select: { id: true, flightNumber: true, airline: true, departureCity: true, arrivalCity: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return {
      items,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
      include: {
        package: true,
        flight: true,
      },
    });

    if (!booking) throw new NotFoundException(`Booking ${id} not found`);
    return booking;
  }

  async create(dto: CreateBookingDto) {
    let totalAmount = dto.totalAmount ?? 0;

    // If packageId is provided and totalAmount is 0, compute from package price
    if (dto.packageId && totalAmount === 0) {
      const pkg = await this.prisma.package.findUnique({
        where: { id: dto.packageId },
        include: { prices: true },
      });
      if (pkg) {
        const adults = dto.numberOfAdults ?? 1;
        const children = dto.numberOfChildren ?? 0;
        const infants = dto.numberOfInfants ?? 0;

        const basePrice = pkg.prices?.[0]?.quadRoomPrice ?? pkg.price;
        const childPrice = pkg.prices?.[0]?.childPrice ?? basePrice * 0.85;
        const infantPrice = pkg.prices?.[0]?.infantPrice ?? 78000;

        totalAmount = adults * basePrice + children * childPrice + infants * infantPrice;
      }
    }

    const booking = await this.prisma.booking.create({
      data: {
        bookingReference: this.generateBookingRef(),
        customerName: dto.customerName,
        customerEmail: dto.customerEmail.toLowerCase().trim(),
        customerPhone: dto.customerPhone,
        packageId: dto.packageId,
        flightId: dto.flightId,
        numberOfAdults: dto.numberOfAdults ?? 1,
        numberOfChildren: dto.numberOfChildren ?? 0,
        numberOfInfants: dto.numberOfInfants ?? 0,
        totalAmount,
        currency: dto.currency || 'PKR',
        notes: dto.notes,
      },
      include: {
        package: { select: { title: true, type: true } },
        flight: { select: { flightNumber: true, airline: true } },
      },
    });

    await this.prisma.auditLog.create({
      data: {
        action: 'BOOKING_CREATED',
        entityType: 'BOOKING',
        entityId: booking.id,
        details: `Created booking inquiry ${booking.bookingReference} for ${booking.customerName}`,
      },
    });

    return booking;
  }

  async updateStatus(id: string, dto: UpdateBookingStatusDto, userId?: string) {
    const booking = await this.findOne(id);

    const updated = await this.prisma.booking.update({
      where: { id },
      data: dto,
    });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'BOOKING_STATUS_CHANGED',
        entityType: 'BOOKING',
        entityId: id,
        details: `Updated booking ${booking.bookingReference}: Status=${updated.bookingStatus}, Payment=${updated.paymentStatus}`,
      },
    });

    return updated;
  }
}
