import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateHotelDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  city: string; // Makkah | Madinah

  @IsOptional()
  @IsNumber()
  starRating?: number;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsString()
  distanceFromHaram?: string;

  @IsOptional()
  @IsString()
  distanceFromMasjidNabawi?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  featuredImage?: string;

  @IsOptional()
  @IsString()
  galleryImages?: string;
}
