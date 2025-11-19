import { Column, Entity, OneToMany } from 'typeorm';
import { BaseEntity } from '@global/entity/base.entity';
import { Room } from '../../room/entities/room.entity';

@Entity({ name: 'property' })
export class Property extends BaseEntity {
  @Column({ name: 'name', type: 'varchar', length: 255 })
  name: string;

  @Column({ name: 'address', type: 'varchar', length: 500, nullable: true })
  address: string;

  @Column({ name: 'description', type: 'text', nullable: true })
  description: string;

  @Column({ name: 'active', type: 'boolean', default: true })
  active: boolean;

  @OneToMany(() => Room, (room) => room.property)
  rooms: Room[];
}
