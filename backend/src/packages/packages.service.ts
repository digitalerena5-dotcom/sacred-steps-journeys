import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePackageDto } from './dto/create-package.dto';
import { UpdatePricingDto } from './dto/update-pricing.dto';
import { PackageQueryDto } from './dto/package-query.dto';
import { PackageStatus } from '../common/enums';

@Injectable()
export class PackagesService {
  constructor(private prisma: PrismaService) {}

  private slugify(title: string): string {
    return (
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '') +
      '-' +
      Math.floor(1000 + Math.random() * 9000)
    );
  }

  async findPublic(query: PackageQueryDto) {
    const { type, departureCity, airline, search, isFeatured } = query;
    const where: any = {
      status: PackageStatus.PUBLISHED,
      isAvailable: true,
    };

    if (type) where.type = type;
    if (departureCity) {
      where.departureCity = { contains: departureCity };
    }
    if (airline) {
      where.airline = { contains: airline };
    }
    if (isFeatured !== undefined) {
      where.isFeatured = isFeatured;
    }
    if (search) {
      where.OR = [
        { title: { contains: search } },
        { airline: { contains: search } },
        { hotelMakkah: { contains: search } },
        { hotelMadinah: { contains: search } },
      ];
    }

    const packages = await this.prisma.package.findMany({
      where,
      include: {
        prices: true,
        hotels: { include: { hotel: true } },
        inclusions: { orderBy: { sortOrder: 'asc' } },
        flights: { include: { flight: true } },
      },
      orderBy: [{ isFeatured: 'desc' }, { sortOrder: 'asc' }, { createdAt: 'desc' }],
    });

    return packages;
  }

  async findAdmin(query: PackageQueryDto) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.max(1, Math.min(100, Number(query.limit) || 20));
    const skip = (page - 1) * limit;

    const where: any = {};
    if (query.type) where.type = query.type;
    if (query.status) where.status = query.status;
    if (query.isAvailable !== undefined) where.isAvailable = query.isAvailable;
    if (query.isFeatured !== undefined) where.isFeatured = query.isFeatured;
    if (query.departureCity) where.departureCity = { contains: query.departureCity };

    if (query.search) {
      where.OR = [
        { title: { contains: query.search } },
        { code: { contains: query.search } },
        { airline: { contains: query.search } },
        { hotelMakkah: { contains: query.search } },
        { hotelMadinah: { contains: query.search } },
      ];
    }

    const [total, items] = await Promise.all([
      this.prisma.package.count({ where }),
      this.prisma.package.findMany({
        where,
        skip,
        take: limit,
        include: {
          prices: true,
          hotels: { include: { hotel: true } },
          inclusions: { orderBy: { sortOrder: 'asc' } },
          flights: { include: { flight: true } },
        },
        orderBy: {
          [query.sortBy || 'createdAt']: query.sortOrder || 'desc',
        },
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

  async findOne(idOrSlug: string) {
    const pkg = await this.prisma.package.findFirst({
      where: {
        OR: [{ id: idOrSlug }, { slug: idOrSlug }],
      },
      include: {
        prices: true,
        hotels: { include: { hotel: true } },
        inclusions: { orderBy: { sortOrder: 'asc' } },
        flights: { include: { flight: true } },
      },
    });

    if (!pkg) throw new NotFoundException(`Package '${idOrSlug}' not found`);
    return pkg;
  }

  async create(dto: CreatePackageDto, userId?: string) {
    const slug = dto.slug || this.slugify(dto.title);

    const price = dto.price ?? dto.prices?.basePrice ?? 0;

    const newPackage = await this.prisma.package.create({
      data: {
        title: dto.title,
        slug,
        code: dto.code || `PKG-${Date.now().toString().slice(-6)}`,
        groupCode: dto.groupCode,
        type: dto.type || 'UMRAH',
        shortDescription: dto.shortDescription,
        description: dto.description,
        price,
        originalPrice: dto.originalPrice ?? dto.prices?.discountPrice,
        currency: dto.currency || dto.prices?.currency || 'PKR',
        durationDays: dto.durationDays ?? 15,
        durationNights: dto.durationNights ?? 14,
        departureCity: dto.departureCity || 'Karachi',
        arrivalCity: dto.arrivalCity || 'Jeddah',
        departureDate: dto.departureDate,
        returnDate: dto.returnDate,
        airline: dto.airline,
        hotelMakkah: dto.hotelMakkah,
        hotelMadinah: dto.hotelMadinah,
        makkahNights: dto.makkahNights ?? 7,
        madinahNights: dto.madinahNights ?? 7,
        roomType: dto.roomType || 'Quad Sharing',
        mealIncluded: dto.mealIncluded ?? false,
        transportIncluded: dto.transportIncluded ?? true,
        visaIncluded: dto.visaIncluded ?? true,
        ziyaratIncluded: dto.ziyaratIncluded ?? true,
        flightIncluded: dto.flightIncluded ?? true,
        featuredImage: dto.featuredImage,
        galleryImages: dto.galleryImages,
        status: dto.status || 'PUBLISHED',
        isFeatured: dto.isFeatured ?? false,
        isAvailable: dto.isAvailable ?? true,
        availableSeats: dto.availableSeats ?? 30,
        sortOrder: dto.sortOrder ?? 0,
        createdBy: userId,
        prices: dto.prices
          ? {
              create: {
                currency: dto.prices.currency || dto.currency || 'PKR',
                basePrice: dto.prices.basePrice ?? price,
                discountPrice: dto.prices.discountPrice,
                sharingRoomPrice: dto.prices.sharingRoomPrice,
                quadRoomPrice: dto.prices.quadRoomPrice,
                tripleRoomPrice: dto.prices.tripleRoomPrice,
                doubleRoomPrice: dto.prices.doubleRoomPrice,
                singleRoomPrice: dto.prices.singleRoomPrice,
                adultPrice: dto.prices.adultPrice,
                childPrice: dto.prices.childPrice,
                infantPrice: dto.prices.infantPrice,
                specialPrice: dto.prices.specialPrice,
              },
            }
          : undefined,
        hotels: dto.hotels?.length
          ? {
              create: dto.hotels.map((h) => ({
                hotelId: h.hotelId,
                hotelName: h.hotelName,
                city: h.city,
                nights: h.nights ?? 7,
                roomType: h.roomType,
                distanceText: h.distanceText,
              })),
            }
          : undefined,
        inclusions: dto.inclusions?.length
          ? {
              create: dto.inclusions.map((inc, index) => ({
                title: inc.title,
                type: inc.type || 'INCLUSION',
                sortOrder: inc.sortOrder ?? index,
              })),
            }
          : undefined,
      },
      include: {
        prices: true,
        hotels: true,
        inclusions: true,
      },
    });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'PACKAGE_CREATED',
        entityType: 'PACKAGE',
        entityId: newPackage.id,
        details: `Created package "${newPackage.title}" [${newPackage.type}]`,
      },
    });

    return newPackage;
  }

  async update(id: string, dto: Partial<CreatePackageDto>, userId?: string) {
    await this.findOne(id);

    const data: any = {
      ...dto,
      updatedBy: userId,
    };

    delete data.prices;
    delete data.hotels;
    delete data.inclusions;

    if (dto.price !== undefined) {
      data.price = dto.price;
    }

    const updated = await this.prisma.package.update({
      where: { id },
      data,
    });

    // Handle prices if passed
    if (dto.prices) {
      await this.updatePricing(id, dto.prices, userId);
    }

    // Handle inclusions if passed
    if (dto.inclusions) {
      await this.prisma.packageInclusion.deleteMany({ where: { packageId: id } });
      await this.prisma.packageInclusion.createMany({
        data: dto.inclusions.map((inc, i) => ({
          packageId: id,
          title: inc.title,
          type: inc.type || 'INCLUSION',
          sortOrder: inc.sortOrder ?? i,
        })),
      });
    }

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'PACKAGE_UPDATED',
        entityType: 'PACKAGE',
        entityId: id,
        details: `Updated package details for "${updated.title}"`,
      },
    });

    return this.findOne(id);
  }

  async updatePricing(id: string, dto: UpdatePricingDto, userId?: string) {
    const pkg = await this.findOne(id);
    const existingPrice = pkg.prices?.[0];

    let updatedPrice;
    if (existingPrice) {
      updatedPrice = await this.prisma.packagePrice.update({
        where: { id: existingPrice.id },
        data: {
          currency: dto.currency ?? existingPrice.currency,
          basePrice: dto.basePrice ?? existingPrice.basePrice,
          discountPrice: dto.discountPrice ?? existingPrice.discountPrice,
          sharingRoomPrice: dto.sharingRoomPrice ?? existingPrice.sharingRoomPrice,
          quadRoomPrice: dto.quadRoomPrice ?? existingPrice.quadRoomPrice,
          tripleRoomPrice: dto.tripleRoomPrice ?? existingPrice.tripleRoomPrice,
          doubleRoomPrice: dto.doubleRoomPrice ?? existingPrice.doubleRoomPrice,
          singleRoomPrice: dto.singleRoomPrice ?? existingPrice.singleRoomPrice,
          adultPrice: dto.adultPrice ?? existingPrice.adultPrice,
          childPrice: dto.childPrice ?? existingPrice.childPrice,
          infantPrice: dto.infantPrice ?? existingPrice.infantPrice,
          specialPrice: dto.specialPrice ?? existingPrice.specialPrice,
        },
      });
    } else {
      updatedPrice = await this.prisma.packagePrice.create({
        data: {
          packageId: id,
          currency: dto.currency || 'PKR',
          basePrice: dto.basePrice || pkg.price,
          discountPrice: dto.discountPrice,
          sharingRoomPrice: dto.sharingRoomPrice,
          quadRoomPrice: dto.quadRoomPrice,
          tripleRoomPrice: dto.tripleRoomPrice,
          doubleRoomPrice: dto.doubleRoomPrice,
          singleRoomPrice: dto.singleRoomPrice,
          adultPrice: dto.adultPrice,
          childPrice: dto.childPrice,
          infantPrice: dto.infantPrice,
          specialPrice: dto.specialPrice,
        },
      });
    }

    // Sync base price to main package record
    if (dto.basePrice !== undefined || dto.quadRoomPrice !== undefined) {
      const primaryPrice = dto.basePrice ?? dto.quadRoomPrice ?? pkg.price;
      await this.prisma.package.update({
        where: { id },
        data: { price: primaryPrice },
      });
    }

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'PACKAGE_PRICE_CHANGED',
        entityType: 'PACKAGE',
        entityId: id,
        details: `Updated package pricing: Base=${dto.basePrice}, Quad=${dto.quadRoomPrice}, Sharing=${dto.sharingRoomPrice}`,
      },
    });

    return updatedPrice;
  }

  async updateStatus(
    id: string,
    body: { status?: PackageStatus; isAvailable?: boolean; isFeatured?: boolean },
    userId?: string,
  ) {
    const pkg = await this.findOne(id);
    const updated = await this.prisma.package.update({
      where: { id },
      data: {
        status: body.status !== undefined ? body.status : pkg.status,
        isAvailable: body.isAvailable !== undefined ? body.isAvailable : pkg.isAvailable,
        isFeatured: body.isFeatured !== undefined ? body.isFeatured : pkg.isFeatured,
        updatedBy: userId,
      },
    });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'PACKAGE_STATUS_CHANGED',
        entityType: 'PACKAGE',
        entityId: id,
        details: `Changed package status: status=${updated.status}, isAvailable=${updated.isAvailable}`,
      },
    });

    return updated;
  }

  async remove(id: string, userId?: string) {
    const pkg = await this.findOne(id);
    await this.prisma.package.delete({ where: { id } });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'PACKAGE_DELETED',
        entityType: 'PACKAGE',
        entityId: id,
        details: `Deleted package "${pkg.title}"`,
      },
    });

    return { message: 'Package deleted successfully' };
  }
}
