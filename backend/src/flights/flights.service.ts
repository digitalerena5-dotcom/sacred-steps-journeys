import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFlightDto } from './dto/create-flight.dto';

@Injectable()
export class FlightsService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: { departureCity?: string; arrivalCity?: string; date?: string; isAvailable?: boolean }) {
    const where: any = {};
    if (query.departureCity) where.departureCity = { contains: query.departureCity };
    if (query.arrivalCity) where.arrivalCity = { contains: query.arrivalCity };
    if (query.date) where.departureDate = { contains: query.date };
    if (query.isAvailable !== undefined) where.isAvailable = query.isAvailable;

    return this.prisma.flight.findMany({
      where,
      include: {
        packageFlights: {
          include: {
            package: {
              select: { id: true, title: true, type: true },
            },
          },
        },
      },
      orderBy: { departureDate: 'asc' },
    });
  }

  async findOne(id: string) {
    const flight = await this.prisma.flight.findUnique({
      where: { id },
      include: {
        packageFlights: {
          include: {
            package: { select: { id: true, title: true, type: true } },
          },
        },
      },
    });

    if (!flight) throw new NotFoundException(`Flight ${id} not found`);
    return flight;
  }

  async create(dto: CreateFlightDto, userId?: string) {
    const flight = await this.prisma.flight.create({
      data: {
        airline: dto.airline,
        airlineLogo: dto.airlineLogo,
        flightNumber: dto.flightNumber,
        departureAirport: dto.departureAirport,
        arrivalAirport: dto.arrivalAirport,
        departureCity: dto.departureCity,
        arrivalCity: dto.arrivalCity,
        departureDate: dto.departureDate,
        departureTime: dto.departureTime,
        arrivalDate: dto.arrivalDate,
        arrivalTime: dto.arrivalTime,
        flightType: dto.flightType || 'DIRECT',
        cabinClass: dto.cabinClass || 'ECONOMY',
        baggageAllowance: dto.baggageAllowance || '30kg + 7kg',
        adultPrice: dto.adultPrice,
        childPrice: dto.childPrice,
        infantPrice: dto.infantPrice,
        availableSeats: dto.availableSeats ?? 50,
        isAvailable: dto.isAvailable ?? true,
        status: dto.status || 'Active',
      },
    });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'FLIGHT_CREATED',
        entityType: 'FLIGHT',
        entityId: flight.id,
        details: `Created flight ${flight.airline} ${flight.flightNumber}`,
      },
    });

    return flight;
  }

  async update(id: string, dto: Partial<CreateFlightDto>, userId?: string) {
    await this.findOne(id);
    const updated = await this.prisma.flight.update({
      where: { id },
      data: dto,
    });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'FLIGHT_UPDATED',
        entityType: 'FLIGHT',
        entityId: id,
        details: `Updated flight ${updated.airline} ${updated.flightNumber}`,
      },
    });

    return updated;
  }

  async remove(id: string, userId?: string) {
    const flight = await this.findOne(id);
    await this.prisma.flight.delete({ where: { id } });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'FLIGHT_DELETED',
        entityType: 'FLIGHT',
        entityId: id,
        details: `Deleted flight ${flight.flightNumber}`,
      },
    });

    return { message: 'Flight deleted successfully' };
  }

  async linkToPackage(packageId: string, flightId: string, userId?: string) {
    const existing = await this.prisma.packageFlight.findFirst({
      where: { packageId, flightId },
    });
    if (existing) return existing;

    const link = await this.prisma.packageFlight.create({
      data: { packageId, flightId },
    });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'FLIGHT_LINKED_TO_PACKAGE',
        entityType: 'PACKAGE_FLIGHT',
        entityId: link.id,
        details: `Linked flight ${flightId} to package ${packageId}`,
      },
    });

    return link;
  }

  async unlinkFromPackage(packageId: string, flightId: string, userId?: string) {
    await this.prisma.packageFlight.deleteMany({
      where: { packageId, flightId },
    });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'FLIGHT_UNLINKED_FROM_PACKAGE',
        entityType: 'PACKAGE_FLIGHT',
        entityId: `${packageId}-${flightId}`,
        details: `Unlinked flight ${flightId} from package ${packageId}`,
      },
    });

    return { message: 'Flight unlinked from package' };
  }
}
