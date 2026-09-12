import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PackageType, PackageStatus, BookingStatus, PaymentStatus } from '../common/enums';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getStats() {
    const [
      totalHajjPackages,
      totalUmrahPackages,
      activePackages,
      totalFlights,
      availableFlights,
      totalBookings,
      pendingBookings,
      confirmedBookings,
      paidBookings,
    ] = await Promise.all([
      this.prisma.package.count({ where: { type: PackageType.HAJJ } }),
      this.prisma.package.count({ where: { type: PackageType.UMRAH } }),
      this.prisma.package.count({
        where: {
          status: PackageStatus.PUBLISHED,
          isAvailable: true,
        },
      }),
      this.prisma.flight.count(),
      this.prisma.flight.count({ where: { isAvailable: true } }),
      this.prisma.booking.count(),
      this.prisma.booking.count({ where: { bookingStatus: BookingStatus.PENDING } }),
      this.prisma.booking.count({ where: { bookingStatus: BookingStatus.CONFIRMED } }),
      this.prisma.booking.findMany({
        where: {
          OR: [
            { paymentStatus: PaymentStatus.PAID },
            { paymentStatus: PaymentStatus.PARTIALLY_PAID },
            { bookingStatus: BookingStatus.CONFIRMED },
            { bookingStatus: BookingStatus.COMPLETED },
          ],
        },
        select: { totalAmount: true },
      }),
    ]);

    const totalRevenue = paidBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

    const recentBookings = await this.prisma.booking.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        package: { select: { title: true } },
      },
    });

    const recentAuditLogs = await this.prisma.auditLog.findMany({
      take: 6,
      orderBy: { createdAt: 'desc' },
    });

    return {
      totalHajjPackages,
      totalUmrahPackages,
      totalPackages: totalHajjPackages + totalUmrahPackages,
      activePackages,
      totalFlights,
      availableFlights,
      totalBookings,
      pendingBookings,
      confirmedBookings,
      totalRevenue,
      recentBookings,
      recentAuditLogs,
    };
  }
}
