import { PrismaClient } from '@prisma/client';
import { Role, PackageType, PackageStatus, InclusionType } from '../src/common/enums';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('--- Starting Sacred Steps Journeys ERP Database Seed ---');

  // 1. Create Initial SUPER_ADMIN
  const adminEmail = process.env.INITIAL_ADMIN_EMAIL || 'admin@sacredsteps.pk';
  const adminUsername = process.env.INITIAL_ADMIN_USERNAME || 'admin';
  const adminPassword = process.env.INITIAL_ADMIN_PASSWORD || 'AdminPassword2026!';
  const adminName = process.env.INITIAL_ADMIN_NAME || 'ERP Super Admin';

  const existingAdmin = await prisma.user.findFirst({
    where: {
      OR: [{ email: adminEmail }, { username: adminUsername }],
    },
  });

  let superAdmin;
  if (!existingAdmin) {
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(adminPassword, salt);

    superAdmin = await prisma.user.create({
      data: {
        name: adminName,
        username: adminUsername,
        email: adminEmail,
        passwordHash,
        role: Role.SUPER_ADMIN,
        isActive: true,
      },
    });
    console.log(`✓ Super Admin created: Username: "${adminUsername}", Email: "${adminEmail}"`);
  } else {
    superAdmin = existingAdmin;
    console.log(`✓ Super Admin already exists: "${existingAdmin.username}"`);
  }

  // 2. Create Standard Hotels
  const hotelMakkah1 = await prisma.hotel.upsert({
    where: { id: 'hotel-makkah-1' },
    update: {},
    create: {
      id: 'hotel-makkah-1',
      name: 'HOTEL NUMBER ONE 3',
      city: 'Makkah',
      starRating: 3,
      distanceFromHaram: 'Shuttle Service Ibrahim Khalil Road',
      description: 'Comfortable air-conditioned hotel with regular 24/7 shuttle service directly to King Abdulaziz Gate.',
    },
  });

  const hotelMakkah2 = await prisma.hotel.upsert({
    where: { id: 'hotel-makkah-2' },
    update: {},
    create: {
      id: 'hotel-makkah-2',
      name: 'MIRA SHAEB / FRONT ROW',
      city: 'Makkah',
      starRating: 4,
      distanceFromHaram: '450 Meter Haram Facing Front Row Gaza Side',
      description: 'Walking distance hotel on Gaza side with quick access to the Haram courtyard.',
    },
  });

  const hotelMadinah1 = await prisma.hotel.upsert({
    where: { id: 'hotel-madinah-1' },
    update: {},
    create: {
      id: 'hotel-madinah-1',
      name: 'RETAJ AL MADINA OR SIMILAR',
      city: 'Madinah',
      starRating: 3,
      distanceFromMasjidNabawi: '1200 Meter Shuttle Awali Side',
      description: 'Modern property with frequent transfers to Masjid An-Nabawi.',
    },
  });

  const hotelMadinah2 = await prisma.hotel.upsert({
    where: { id: 'hotel-madinah-2' },
    update: {},
    create: {
      id: 'hotel-madinah-2',
      name: 'SHAZA HIJRA / MUNAWRA',
      city: 'Madinah',
      starRating: 4,
      distanceFromMasjidNabawi: '850 Meter Shahrah Salam Side',
      description: 'Walking distance property situated close to the Rawdah access gate.',
    },
  });

  console.log('✓ Verified Hotels in Makkah and Madinah created.');

  // 3. Create Sample Flights
  const flightAirBlue = await prisma.flight.upsert({
    where: { id: 'fl-pa-980' },
    update: {},
    create: {
      id: 'fl-pa-980',
      airline: 'AirBlue',
      flightNumber: 'PA-980',
      departureAirport: 'KHI',
      arrivalAirport: 'JED',
      departureCity: 'Karachi',
      arrivalCity: 'Jeddah',
      departureDate: '2026-09-13',
      departureTime: '08:30 AM',
      arrivalDate: '2026-09-13',
      arrivalTime: '11:45 AM',
      flightType: 'DIRECT',
      cabinClass: 'ECONOMY',
      baggageAllowance: '30kg + 7kg',
      adultPrice: 110000,
      availableSeats: 45,
      isAvailable: true,
    },
  });

  const flightFlyJinnah = await prisma.flight.upsert({
    where: { id: 'fl-9p-1307' },
    update: {},
    create: {
      id: 'fl-9p-1307',
      airline: 'Fly Jinnah',
      flightNumber: '9P-1307',
      departureAirport: 'KHI',
      arrivalAirport: 'JED',
      departureCity: 'Karachi',
      arrivalCity: 'Jeddah',
      departureDate: '2026-09-27',
      departureTime: '10:15 AM',
      arrivalDate: '2026-09-27',
      arrivalTime: '01:30 PM',
      flightType: 'DIRECT',
      cabinClass: 'ECONOMY',
      baggageAllowance: '30kg + 7kg',
      adultPrice: 105000,
      availableSeats: 30,
      isAvailable: true,
    },
  });

  console.log('✓ Flights catalog created.');

  // 4. Seed Initial Umrah Packages
  const umrahSeedData = [
    {
      id: 'UP-101224',
      code: 'UP-101224',
      groupCode: 'UG-100789',
      title: 'PKG 980 | PA-AIRBLUE | 13SEP-02OCT | KHI-JED-KHI',
      slug: 'pkg-980-airblue-13sep-khi-jed',
      type: PackageType.UMRAH,
      price: 209599,
      originalPrice: 225000,
      currency: 'PKR',
      durationDays: 20,
      durationNights: 19,
      departureCity: 'Karachi',
      arrivalCity: 'Jeddah',
      departureDate: '2026-09-13',
      returnDate: '02 Oct 2026',
      airline: 'AirBlue',
      hotelMakkah: 'HOTEL NUMBER ONE 3',
      hotelMadinah: 'RETAJ AL MADINA OR SIMILAR',
      makkahNights: 12,
      madinahNights: 8,
      roomType: 'Quad Sharing',
      mealIncluded: false,
      transportIncluded: true,
      visaIncluded: true,
      ziyaratIncluded: true,
      flightIncluded: true,
      availableSeats: 14,
      isAvailable: true,
      isFeatured: true,
      status: PackageStatus.PUBLISHED,
      sortOrder: 1,
      prices: {
        sharing: 209599,
        quad: 212999,
        triple: 218599,
        double: 229899,
        infant: 78000,
      },
      ziyarat: ['Taif Ziyarat', 'Umrah from Taif', 'Makkah Ziyarat', 'Madina Ziyarat'],
    },
    {
      id: 'UP-101057',
      code: 'UP-101057',
      groupCode: 'UG-100678',
      title: 'PKG 1307 | FLY-JINNAH | 27SEP-17OCT | KHI-JED-KHI',
      slug: 'pkg-1307-fly-jinnah-27sep-khi-jed',
      type: PackageType.UMRAH,
      price: 209599,
      originalPrice: 220000,
      currency: 'PKR',
      durationDays: 20,
      durationNights: 19,
      departureCity: 'Karachi',
      arrivalCity: 'Jeddah',
      departureDate: '2026-09-27',
      returnDate: '17 Oct 2026',
      airline: 'Fly Jinnah',
      hotelMakkah: 'HOTEL NUMBER ONE 3',
      hotelMadinah: 'RETAJ AL MADINA OR SIMILAR',
      makkahNights: 12,
      madinahNights: 8,
      roomType: 'Quad Sharing',
      mealIncluded: false,
      transportIncluded: true,
      visaIncluded: true,
      ziyaratIncluded: true,
      flightIncluded: true,
      availableSeats: 18,
      isAvailable: true,
      isFeatured: true,
      status: PackageStatus.PUBLISHED,
      sortOrder: 2,
      prices: {
        sharing: 209599,
        quad: 212999,
        triple: 218599,
        double: 229899,
        infant: 78000,
      },
      ziyarat: ['Taif Ziyarat', 'Umrah from Taif', 'Makkah Ziyarat', 'Madina Ziyarat'],
    },
    {
      id: 'UP-100457',
      code: 'UP-100457',
      groupCode: 'UG-100409',
      title: 'PKG 521 | AIR BLUE | 16SEP-05OCT | KHI -JED / JED-KHI',
      slug: 'pkg-521-air-blue-16sep-khi-jed',
      type: PackageType.UMRAH,
      price: 241699,
      originalPrice: 260000,
      currency: 'PKR',
      durationDays: 19,
      durationNights: 18,
      departureCity: 'Karachi',
      arrivalCity: 'Jeddah',
      departureDate: '2026-09-16',
      returnDate: '05 Oct 2026',
      airline: 'AirBlue',
      hotelMakkah: 'MIRA SHAEB OR SIMILAR',
      hotelMadinah: 'MAHAD AL MADINA 2 OR SIMILAR',
      makkahNights: 11,
      madinahNights: 8,
      roomType: 'Quad Sharing',
      mealIncluded: false,
      transportIncluded: true,
      visaIncluded: true,
      ziyaratIncluded: true,
      flightIncluded: true,
      availableSeats: 12,
      isAvailable: true,
      isFeatured: false,
      status: PackageStatus.PUBLISHED,
      sortOrder: 3,
      prices: {
        sharing: 241699,
        quad: 245999,
        triple: 260599,
        double: 289999,
        infant: 78000,
      },
      ziyarat: ['Taif Ziyarat', 'Umrah from Taif', 'Makkah Ziyarat', 'Madina Ziyarat'],
    },
  ];

  for (const item of umrahSeedData) {
    const pkg = await prisma.package.upsert({
      where: { id: item.id },
      update: {
        price: item.price,
        title: item.title,
        airline: item.airline,
      },
      create: {
        id: item.id,
        code: item.code,
        groupCode: item.groupCode,
        title: item.title,
        slug: item.slug,
        type: item.type,
        price: item.price,
        originalPrice: item.originalPrice,
        currency: item.currency,
        durationDays: item.durationDays,
        durationNights: item.durationNights,
        departureCity: item.departureCity,
        arrivalCity: item.arrivalCity,
        departureDate: item.departureDate,
        returnDate: item.returnDate,
        airline: item.airline,
        hotelMakkah: item.hotelMakkah,
        hotelMadinah: item.hotelMadinah,
        makkahNights: item.makkahNights,
        madinahNights: item.madinahNights,
        roomType: item.roomType,
        mealIncluded: item.mealIncluded,
        transportIncluded: item.transportIncluded,
        visaIncluded: item.visaIncluded,
        ziyaratIncluded: item.ziyaratIncluded,
        flightIncluded: item.flightIncluded,
        availableSeats: item.availableSeats,
        isAvailable: item.isAvailable,
        isFeatured: item.isFeatured,
        status: item.status,
        sortOrder: item.sortOrder,
        createdBy: superAdmin.id,
        prices: {
          create: {
            currency: item.currency,
            basePrice: item.price,
            discountPrice: item.originalPrice,
            sharingRoomPrice: item.prices.sharing,
            quadRoomPrice: item.prices.quad,
            tripleRoomPrice: item.prices.triple,
            doubleRoomPrice: item.prices.double,
            infantPrice: item.prices.infant,
          },
        },
        inclusions: {
          create: item.ziyarat.map((z, idx) => ({
            title: z,
            type: InclusionType.INCLUSION,
            sortOrder: idx,
          })),
        },
      },
    });
  }
  console.log('✓ Initial Umrah Packages seeded.');

  // 5. Seed Initial Hajj Packages
  const hajjPackage = await prisma.package.upsert({
    where: { id: 'HP-2026-EXECUTIVE' },
    update: {},
    create: {
      id: 'HP-2026-EXECUTIVE',
      code: 'HP-2026-01',
      groupCode: 'HG-2026',
      title: 'Executive Hajj Package 2026 | 5-Star Front Row | Shifted / Non-Shifted',
      slug: 'executive-hajj-package-2026',
      type: PackageType.HAJJ,
      shortDescription: 'All-inclusive premium Hajj journey with VIP Maktab A tents in Mina & Arafat, buffet meals, and Haramain bullet train.',
      description: 'Experience a spiritually profound and dignified Hajj pilgrimage with Sacred Steps Journeys. Featuring Clock Tower 5-star hotel in Makkah, luxury air-conditioned European tents in Mina Zone A, private luxury coaches, Haramain high-speed rail, full Ziyarat, and dedicated scholar guidance throughout.',
      price: 1850000,
      originalPrice: 1950000,
      currency: 'PKR',
      durationDays: 21,
      durationNights: 20,
      departureCity: 'Lahore',
      arrivalCity: 'Jeddah',
      departureDate: '2026-05-20',
      returnDate: '10 Jun 2026',
      airline: 'Saudia',
      hotelMakkah: 'Swissotel Al Maqam Makkah (5-Star)',
      hotelMadinah: 'Dar Al Taqwa Hotel Madinah (5-Star)',
      makkahNights: 10,
      madinahNights: 6,
      roomType: 'Executive Quad',
      mealIncluded: true,
      transportIncluded: true,
      visaIncluded: true,
      ziyaratIncluded: true,
      flightIncluded: true,
      availableSeats: 25,
      isAvailable: true,
      isFeatured: true,
      status: PackageStatus.PUBLISHED,
      sortOrder: 1,
      createdBy: superAdmin.id,
      prices: {
        create: {
          currency: 'PKR',
          basePrice: 1850000,
          discountPrice: 1950000,
          sharingRoomPrice: 1850000,
          quadRoomPrice: 1850000,
          tripleRoomPrice: 1950000,
          doubleRoomPrice: 2150000,
          singleRoomPrice: 2550000,
          infantPrice: 250000,
        },
      },
      inclusions: {
        create: [
          { title: 'VIP Maktab A Tents in Mina & Arafat with Sofa-beds', type: InclusionType.INCLUSION, sortOrder: 1 },
          { title: 'Full Board 3-Time Buffet Meals by Professional Chefs', type: InclusionType.INCLUSION, sortOrder: 2 },
          { title: 'Haramain High-Speed Train Tickets Included', type: InclusionType.INCLUSION, sortOrder: 3 },
          { title: 'Hajj E-Visa and Health Insurance processing', type: InclusionType.INCLUSION, sortOrder: 4 },
          { title: 'Experienced Ulama / Scholars & Medical Doctors accompanying group', type: InclusionType.INCLUSION, sortOrder: 5 },
          { title: 'Luxury Air-Conditioned Private Buses for all transfers', type: InclusionType.INCLUSION, sortOrder: 6 },
        ],
      },
    },
  });
  console.log(`✓ Initial Hajj Package seeded: "${hajjPackage.title}"`);

  // 6. Seed Sample Booking for Dashboard KPI demonstration
  await prisma.booking.upsert({
    where: { bookingReference: 'SSJ-102931-482' },
    update: {},
    create: {
      bookingReference: 'SSJ-102931-482',
      customerName: 'Muhammad Tariq',
      customerEmail: 'tariq.pilgrim@gmail.com',
      customerPhone: '+92 300 1234567',
      packageId: 'UP-101224',
      numberOfAdults: 2,
      numberOfChildren: 0,
      numberOfInfants: 0,
      totalAmount: 425998,
      currency: 'PKR',
      bookingStatus: 'CONFIRMED',
      paymentStatus: 'PAID',
      notes: 'Requested quad sharing with relatives in PKG 980.',
    },
  });

  console.log('✓ Sample confirmed booking seeded for dashboard revenue calculation.');
  console.log('--- Seed Completed Successfully! ---');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
