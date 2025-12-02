import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseProvider } from './database/database.provider';
import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { AvailabilityModule } from './modules/availability/availability.module';
import { BookingModule } from './modules/booking/booking.module';
import { RoomModule } from './modules/room/room.module';
import { PropertyModule } from './modules/property/property.module';
import { PlatformsModule } from './modules/platforms/platforms.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useClass: DatabaseProvider,
    }),
    UserModule,
    AuthModule,
    AvailabilityModule,
    BookingModule,
    RoomModule,
    PropertyModule,
    PlatformsModule,
  ],
})
export class AppModule {}
