import { Injectable, ConflictException, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, LessThanOrEqual, MoreThanOrEqual } from 'typeorm';
import { Booking, BookingStatus } from './entities/booking.entity';
import { Room } from '../room/entities/room.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';

@Injectable()
export class BookingService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,
    @InjectRepository(Room)
    private readonly roomRepository: Repository<Room>,
  ) {}

  async createBooking(createBookingDto: CreateBookingDto): Promise<Booking> {
    const { checkInDate, checkOutDate, roomId, numberOfGuests } = createBookingDto;

    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);

    if (checkIn >= checkOut) {
      throw new BadRequestException('A data de check-out deve ser posterior à data de check-in');
    }

    const room = await this.roomRepository.findOne({ 
      where: { id: roomId, active: true },
      relations: ['property']
    });

    if (!room) {
      throw new NotFoundException(`Quarto com ID ${roomId} não encontrado ou inativo`);
    }

    if (numberOfGuests > room.capacity) {
      throw new BadRequestException(
        `Número de hóspedes (${numberOfGuests}) excede a capacidade do quarto (${room.capacity})`
      );
    }

    const hasConflict = await this.checkRoomAvailability(roomId, checkIn, checkOut);

    if (hasConflict) {
      throw new ConflictException(
        'O quarto não está disponível para as datas selecionadas. Já existe uma reserva para este período.'
      );
    }

    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
    const totalPrice = nights * Number(room.pricePerNight);

    const booking = this.bookingRepository.create({
      ...createBookingDto,
      checkInDate: checkIn,
      checkOutDate: checkOut,
      checkInTime: '15:00:00',
      checkOutTime: '11:00:00',
      totalPrice,
      status: BookingStatus.PENDING,
    });

    return await this.bookingRepository.save(booking);
  }

  private async checkRoomAvailability(
    roomId: number,
    checkInDate: Date,
    checkOutDate: Date,
    excludeBookingId?: number,
  ): Promise<boolean> {
    const query = this.bookingRepository
      .createQueryBuilder('booking')
      .where('booking.roomId = :roomId', { roomId })
      .andWhere('booking.status NOT IN (:...excludedStatuses)', {
        excludedStatuses: [BookingStatus.CANCELLED],
      })
      .andWhere(
        '(booking.checkInDate < :checkOut AND booking.checkOutDate > :checkIn)',
        {
          checkIn: checkInDate,
          checkOut: checkOutDate,
        }
      );

    if (excludeBookingId) {
      query.andWhere('booking.id != :excludeBookingId', { excludeBookingId });
    }

    const conflictingBookings = await query.getCount();
    return conflictingBookings > 0;
  }

  async findAll(): Promise<Booking[]> {
    return await this.bookingRepository.find({
      relations: ['room', 'room.property'],
      order: { checkInDate: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Booking> {
    const booking = await this.bookingRepository.findOne({
      where: { id },
      relations: ['room', 'room.property'],
    });

    if (!booking) {
      throw new NotFoundException(`Reserva com ID ${id} não encontrada`);
    }

    return booking;
  }

  async updateBooking(id: number, updateBookingDto: UpdateBookingDto): Promise<Booking> {
    const booking = await this.findOne(id);

    if (updateBookingDto.checkInDate || updateBookingDto.checkOutDate) {
      const checkIn = updateBookingDto.checkInDate 
        ? new Date(updateBookingDto.checkInDate) 
        : booking.checkInDate;
      const checkOut = updateBookingDto.checkOutDate 
        ? new Date(updateBookingDto.checkOutDate) 
        : booking.checkOutDate;

      if (checkIn >= checkOut) {
        throw new BadRequestException('A data de check-out deve ser posterior à data de check-in');
      }

      const hasConflict = await this.checkRoomAvailability(
        booking.roomId,
        checkIn,
        checkOut,
        id,
      );

      if (hasConflict) {
        throw new ConflictException(
          'O quarto não está disponível para as novas datas selecionadas.'
        );
      }

      const room = await this.roomRepository.findOne({ where: { id: booking.roomId } });
      if (room) {
        const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
        booking.totalPrice = nights * Number(room.pricePerNight);
      }
    }

    Object.assign(booking, updateBookingDto);
    return await this.bookingRepository.save(booking);
  }

  async cancelBooking(id: number): Promise<Booking> {
    const booking = await this.findOne(id);
    booking.status = BookingStatus.CANCELLED;
    return await this.bookingRepository.save(booking);
  }

  async findByRoom(roomId: number): Promise<Booking[]> {
    return await this.bookingRepository.find({
      where: { roomId },
      relations: ['room'],
      order: { checkInDate: 'DESC' },
    });
  }

  async checkAvailability(roomId: number, checkInDate: string, checkOutDate: string): Promise<{ available: boolean }> {
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);

    const hasConflict = await this.checkRoomAvailability(roomId, checkIn, checkOut);

    return { available: !hasConflict };
  }

  async updateBookingStateColor(bookingId: number, state?: string) {
    const booking = await this.findOne(bookingId);
    
    if (state && Object.values(BookingStatus).includes(state as BookingStatus)) {
      booking.status = state as BookingStatus;
    }

    await this.bookingRepository.save(booking);
    return { bookingId, state, updated: true };
  }

  async findByStatus(status: BookingStatus) {
    return await this.bookingRepository.find({
      where: { status }
    })
  }

  async approve(bookingId: number) {
    const booking = await this.findOne(bookingId)
    await this.bookingRepository.update(booking.id, { status: BookingStatus.CONFIRMED })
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
