import { Controller, Post, Body } from '@nestjs/common';
import { BookingService } from './booking.service';

@Controller('booking')
export class BookingController {
  constructor(private readonly service: BookingService) {}

  @Post('update')
  update(@Body() body: { bookingId: number; state?: string; color?: string }) {
    return this.service.updateBookingStateColor(body.bookingId, body.state, body.color);
  }

  @Post('balance/recalculate')
  recalc(@Body() body: { bookingId: number }) {
    return this.service.updateBookingBalance(body.bookingId);
  }

  @Post('payments')
  addPayments(@Body() body: { payments: Array<{ bookingId: number; amount: number; method: string; at?: string }> }) {
    return this.service.insertPayments(body.payments || []);
  }
}
