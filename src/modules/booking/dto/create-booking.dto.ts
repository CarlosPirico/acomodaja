import { IsNotEmpty, IsString, IsEmail, IsInt, IsOptional, IsDateString, Min, IsEnum } from 'class-validator';
import { BookingStatus } from '../entities/booking.entity';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBookingDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsDateString()
  checkInDate: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsDateString()
  checkOutDate: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsInt()
  roomId: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  guestName: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsEmail()
  guestEmail: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  guestPhone?: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsInt()
  @Min(1)
  numberOfGuests: number;
}
