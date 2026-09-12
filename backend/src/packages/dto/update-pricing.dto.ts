import { IsOptional, IsNumber, IsString } from 'class-validator';

export class UpdatePricingDto {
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
