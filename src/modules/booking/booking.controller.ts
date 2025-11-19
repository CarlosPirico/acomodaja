import { Controller, Post, Get, Body, Param, Patch, Delete, Query, ParseIntPipe, HttpCode, HttpStatus } from '@nestjs/common';
import { BookingService } from './booking.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { BookingStatus } from './entities/booking.entity';
import { ApiExcludeEndpoint } from '@nestjs/swagger';

@Controller('booking')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post()
  create(@Body() createBookingDto: CreateBookingDto) {
    return this.bookingService.createBooking(createBookingDto);
  }

  @Get()
  findAll() {
    return this.bookingService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingService.findOne(id);
  }

  @ApiExcludeEndpoint()
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBookingDto: UpdateBookingDto,
  ) {
    return this.bookingService.updateBooking(id, updateBookingDto);
  }

  @ApiExcludeEndpoint()
  @Delete(':id')
  cancel(@Param('id', ParseIntPipe) id: number) {
    return this.bookingService.cancelBooking(id);
  }

  @ApiExcludeEndpoint()
  @Get('room/:roomId')
  findByRoom(@Param('roomId', ParseIntPipe) roomId: number) {
    return this.bookingService.findByRoom(roomId);
  }

  @ApiExcludeEndpoint()
  @Get('availability/check')
  checkAvailability(
    @Query('roomId', ParseIntPipe) roomId: number,
    @Query('checkInDate') checkInDate: string,
    @Query('checkOutDate') checkOutDate: string,
  ) {
    return this.bookingService.checkAvailability(roomId, checkInDate, checkOutDate);
  }

  @Get('status/:status')
  async findByStatus(
    @Param('status') status: BookingStatus
  ) {
    return await this.bookingService.findByStatus(status)
  }

  @Patch('approve/:bookingId')
  @HttpCode(HttpStatus.OK)
  async approve(
    @Param('bookingId') bookingId: string
  ) {
    return await this.bookingService.approve(+bookingId)
  }

  @ApiExcludeEndpoint()
  @Post('update')
  update_legacy(@Body() body: { bookingId: number; state?: string; color?: string }) {
    return this.bookingService.updateBookingStateColor(body.bookingId, body.state);
  }

  @ApiExcludeEndpoint()
  @Post('balance/recalculate')
  recalc(@Body() body: { bookingId: number }) {
    return this.bookingService.updateBookingBalance(body.bookingId);
  }

  @ApiExcludeEndpoint()
  @Post('payments')
  addPayments(@Body() body: { payments: Array<{ bookingId: number; amount: number; method: string; at?: string }> }) {
    return this.bookingService.insertPayments(body.payments || []);
  }
}
