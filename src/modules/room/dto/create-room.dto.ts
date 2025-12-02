import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsInt, IsBoolean, IsNumber, Min, MaxLength } from 'class-validator';

export class CreateRoomDto {
  @ApiProperty({
    example: 'room name'
  })
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  name: string;

  @ApiProperty({
    example: 'room number/name'
  })
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  roomNumber: string;

  @ApiProperty({
    example: 'some description'
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    example: 5
  })
  @IsNotEmpty()
  @IsInt()
  @Min(1)
  capacity: number;

  @ApiProperty({
    example: 15000
  })
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  pricePerNight: number;

  @ApiProperty({
    example: 1
  })
  @IsNotEmpty()
  @IsInt()
  propertyId: number;
}
