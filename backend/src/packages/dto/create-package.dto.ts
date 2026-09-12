import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { PackageType, PackageStatus, InclusionType } from '../../common/enums';

export class PackagePriceInputDto {
  @IsOptional()
  @IsString()
  currency?: string;

  @IsOptional()
  @IsNumber()
  basePrice?: number;

  @IsOptional()
  @IsNumber()
  discountPrice?: number;

  @IsOptional()
  @IsNumber()
  sharingRoomPrice?: number;

  @IsOptional()
  @IsNumber()
  quadRoomPrice?: number;

  @IsOptional()
  @IsNumber()
  tripleRoomPrice?: number;

  @IsOptional()
  @IsNumber()
  doubleRoomPrice?: number;

  @IsOptional()
  @IsNumber()
  singleRoomPrice?: number;

  @IsOptional()
  @IsNumber()
  adultPrice?: number;

  @IsOptional()
  @IsNumber()
  childPrice?: number;

  @IsOptional()
  @IsNumber()
  infantPrice?: number;

  @IsOptional()
  @IsNumber()
  specialPrice?: number;
}

export class PackageHotelInputDto {
  @IsOptional()
  @IsString()
  hotelId?: string;

  @IsOptional()
  @IsString()
  hotelName?: string;

  @IsNotEmpty()
  @IsString()
  city: string; // Makkah | Madinah

  @IsOptional()
  @IsNumber()
  nights?: number;

  @IsOptional()
  @IsString()
  roomType?: string;

  @IsOptional()
  @IsString()
  distanceText?: string;
}

export class PackageInclusionInputDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsOptional()
  @IsEnum(InclusionType)
  type?: InclusionType;

  @IsOptional()
  @IsNumber()
  sortOrder?: number;
}

export class CreatePackageDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  slug?: string;

  @IsOptional()
  @IsString()
  code?: string;

  @IsOptional()
  @IsString()
  groupCode?: string;

  @IsOptional()
  @IsEnum(PackageType)
  type?: PackageType; // HAJJ | UMRAH

  @IsOptional()
  @IsString()
  shortDescription?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber()
  price?: number;

  @IsOptional()
  @IsNumber()
  originalPrice?: number;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsOptional()
  @IsNumber()
  durationDays?: number;

  @IsOptional()
  @IsNumber()
  durationNights?: number;

  @IsOptional()
  @IsString()
  departureCity?: string;

  @IsOptional()
  @IsString()
  arrivalCity?: string;

  @IsOptional()
  @IsString()
  departureDate?: string;

  @IsOptional()
  @IsString()
  returnDate?: string;

  @IsOptional()
  @IsString()
  airline?: string;

  @IsOptional()
  @IsString()
  hotelMakkah?: string;

  @IsOptional()
  @IsString()
  hotelMadinah?: string;

  @IsOptional()
  @IsNumber()
  makkahNights?: number;

  @IsOptional()
  @IsNumber()
  madinahNights?: number;

  @IsOptional()
  @IsString()
  roomType?: string;

  @IsOptional()
  @IsBoolean()
  mealIncluded?: boolean;

  @IsOptional()
  @IsBoolean()
  transportIncluded?: boolean;

  @IsOptional()
  @IsBoolean()
  visaIncluded?: boolean;

  @IsOptional()
  @IsBoolean()
  ziyaratIncluded?: boolean;

  @IsOptional()
  @IsBoolean()
  flightIncluded?: boolean;

  @IsOptional()
  @IsString()
  featuredImage?: string;

  @IsOptional()
  @IsString()
  galleryImages?: string;

  @IsOptional()
  @IsEnum(PackageStatus)
  status?: PackageStatus; // DRAFT | PUBLISHED | ARCHIVED

  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;

  @IsOptional()
  @IsBoolean()
  isAvailable?: boolean;

  @IsOptional()
  @IsNumber()
  availableSeats?: number;

  @IsOptional()
  @IsNumber()
  sortOrder?: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => PackagePriceInputDto)
  prices?: PackagePriceInputDto;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => PackageHotelInputDto)
  hotels?: PackageHotelInputDto[];

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => PackageInclusionInputDto)
  inclusions?: PackageInclusionInputDto[];
}
