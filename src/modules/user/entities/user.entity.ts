import { BeforeInsert, BeforeUpdate, Column, Entity } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { BaseEntity } from '@global/entity/base.entity';

@Entity({ name: 'user' })
export class User extends BaseEntity {
  @Column({ name: 'name', type: 'varchar2' })
  name: string;

  @Column({ name: 'email', type: 'varchar2' })
  email: string;

  @Column({ name: 'password', type: 'varchar2', select: false })
  password: string;

  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    this.password = await bcrypt.hash(this.password, 10);
  }
}
