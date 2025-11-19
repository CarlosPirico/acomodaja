import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseProvider } from './database/database.provider';
import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { AvailabilityModule } from './modules/availability/availability.module';
import { BookingModule } from './modules/booking/booking.module';
import { CompanyModule } from './modules/company/company.module';
import { CurrencyModule } from './modules/currency/currency.module';
import { CustomerModule } from './modules/customer/customer.module';
import { ExtrasModule } from './modules/extras/extras.module';
import { InventoryModule } from './modules/inventory/inventory.module';
import { InvoiceModule } from './modules/invoice/invoice.module';
import { PaymentModule } from './modules/payment/payment.module';
import { RatesModule } from './modules/rates/rates.module';
import { RoomModule } from './modules/room/room.module';
import { TaxModule } from './modules/tax/tax.module';
import { PropertyModule } from './modules/property/property.module';
import { PlataformsModule } from './modules/plataforms/plataforms.module';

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
    CompanyModule,
    CurrencyModule,
    CustomerModule,
    ExtrasModule,
    InventoryModule,
    InvoiceModule,
    PaymentModule,
    RatesModule,
    RoomModule,
    TaxModule,
    PropertyModule,
    PlataformsModule,
  ],
})
export class AppModule {}
