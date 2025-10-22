import { Injectable } from '@nestjs/common';

/**
 * Translation targets from CI Booking controller:
 * - update_booking({ state, color, booking_id })
 * - update_booking_balance(booking_id)
 * - insert_payments(new_payments[])
 */
@Injectable()
export class BookingService {
  async updateBookingStateColor(bookingId: number, state?: string, color?: string) {
    // TODO: map to Booking entity repository update
    return { bookingId, state, color, updated: true };
  }

  async updateBookingBalance(bookingId: number) {
    // TODO: recalc balance by summing charges - payments
    return { bookingId, balanceUpdated: true };
  }

  async insertPayments(payments: Array<{ bookingId: number; amount: number; method: string; at?: string }>) {
    // TODO: persist payments via Payment entity
    return { count: payments?.length ?? 0, inserted: true };
  }
}
