import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { FlightType, CabinClass } from '../../common/enums';

export class CreateFlightDto {
  @IsNotEmpty()
  @IsString()
  airline: string;

  @IsOptional()
  @IsString()
  airlineLogo?: string;

  @IsNotEmpty()
  @IsString()
  flightNumber: string;

  @IsNotEmpty()
  @IsString()
  departureAirport: string;

  @IsNotEmpty()
  @IsString()
  arrivalAirport: string;

  @IsNotEmpty()
  @IsString()
  departureCity: string;

  @IsNotEmpty()
  @IsString()
  arrivalCity: string;

  @IsNotEmpty()
  @IsString()
  departureDate: string;

  @IsOptional()
  @IsString()
  departureTime?: string;

  @IsOptional()
  @IsString()
  arrivalDate?: string;

  @IsOptional()
  @IsString()
  arrivalTime?: string;

  @IsOptional()
  @IsEnum(FlightType)
  flightType?: FlightType;

  @IsOptional()
  @IsEnum(CabinClass)
  cabinClass?: CabinClass;

  @IsOptional()
  @IsString()
  baggageAllowance?: string;

  @IsNotEmpty()
  @IsNumber()
  adultPrice: number;

  @IsOptional()
  @IsNumber()
  childPrice?: number;

  @IsOptional()
  @IsNumber()
  infantPrice?: number;

  @IsOptional()
  @IsNumber()
  availableSeats?: number;

  @IsOptional()
  @IsBoolean()
  isAvailable?: boolean;

  @IsOptional()
  @IsString()
  status?: string;
}
