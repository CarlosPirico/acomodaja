import { Column, Entity, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { BaseEntity } from '@global/entity/base.entity';
import { Property } from '../../property/entities/property.entity';
import { Booking } from '../../booking/entities/booking.entity';

@Entity({ name: 'room' })
export class Room extends BaseEntity {
  @Column({ name: 'name', type: 'varchar', length: 100 })
  name: string;

  @Column({ name: 'room_number', type: 'varchar', length: 50 })
  roomNumber: string;

  @Column({ name: 'description', type: 'text', nullable: true })
  description: string;

  @Column({ name: 'capacity', type: 'int', default: 2 })
  capacity: number;

  @Column({ name: 'price_per_night', type: 'integer' })
  pricePerNight: number;// price per person

  @Column({ name: 'active', type: 'boolean', default: true })
  active: boolean;

  @Column({ name: 'property_id', type: 'int' })
  propertyId: number;

  @ManyToOne(() => Property, (property) => property.rooms)
  @JoinColumn({ name: 'property_id' })
  property: Property;

  @OneToMany(() => Booking, (booking) => booking.room)
  bookings: Booking[];
}
