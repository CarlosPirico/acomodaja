import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '@global/entity/base.entity';
import { Room } from '../../room/entities/room.entity';

export enum BookingStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
}

@Entity({ name: 'booking' })
export class Booking extends BaseEntity {
  @Column({ name: 'check_in_date', type: 'date' })
  checkInDate: Date;

  @Column({ name: 'check_out_date', type: 'date' })
  checkOutDate: Date;

  @Column({ name: 'check_in_time', type: 'time', default: '15:00:00' })
  checkInTime: string;

  @Column({ name: 'check_out_time', type: 'time', default: '11:00:00' })
  checkOutTime: string;

  @Column({ name: 'guest_name', type: 'varchar', length: 255 })
  guestName: string;

  @Column({ name: 'guest_email', type: 'varchar', length: 255 })
  guestEmail: string;

  @Column({ name: 'guest_phone', type: 'varchar', length: 50, nullable: true })
  guestPhone: string;

  @Column({ name: 'number_of_guests', type: 'int', default: 1 })
  numberOfGuests: number;

  @Column({
    name: 'status',
    type: 'enum',
    enum: BookingStatus,
    default: BookingStatus.PENDING,
  })
  status: BookingStatus;

  @Column({ name: 'total_price', type: 'decimal', precision: 10, scale: 2 })
  totalPrice: number;

  @Column({ name: 'notes', type: 'text', nullable: true })
  notes: string;

  @Column({ name: 'room_id', type: 'int' })
  roomId: number;

  @ManyToOne(() => Room, (room) => room.bookings)
  @JoinColumn({ name: 'room_id' })
  room: Room;
}
