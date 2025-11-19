import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class Booking1763586100265 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
            name: 'booking',
            columns: [
              {
                name: 'id',
                type: 'int',
                isPrimary: true,
                isGenerated: true,
                generationStrategy: 'increment',
              },
              {
                name: 'check_in_date',
                type: 'date',
                isNullable: false,
              },
              {
                name: 'check_out_date',
                type: 'date',
                isNullable: false,
              },
              {
                name: 'check_in_time',
                type: 'time',
                default: "'15:00:00'",
              },
              {
                name: 'check_out_time',
                type: 'time',
                default: "'11:00:00'",
              },
              {
                name: 'guest_name',
                type: 'varchar',
                length: '255',
                isNullable: false,
              },
              {
                name: 'guest_email',
                type: 'varchar',
                length: '255',
                isNullable: false,
              },
              {
                name: 'guest_phone',
                type: 'varchar',
                length: '50',
                isNullable: true,
              },
              {
                name: 'number_of_guests',
                type: 'int',
                default: 1,
              },
              {
                name: 'status',
                type: 'enum',
                enum: ['pending', 'confirmed', 'checked_in', 'checked_out', 'cancelled'],
                default: "'pending'",
              },
              {
                name: 'total_price',
                type: 'int',
                isNullable: false,
              },
              {
                name: 'notes',
                type: 'text',
                isNullable: true,
              },
              {
                name: 'room_id',
                type: 'int',
                isNullable: false,
              },
              {
                name: 'created_at',
                type: 'timestamp',
                default: 'now()',
              },
              {
                name: 'updated_at',
                type: 'timestamp',
                default: 'now()',
              },
            ],
          }),
          true,
        );
    
        await queryRunner.createForeignKey(
          'booking',
          new TableForeignKey({
            columnNames: ['room_id'],
            referencedColumnNames: ['id'],
            referencedTableName: 'room',
            onDelete: 'CASCADE',
          }),
        );
      }
    
      public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable('booking');
        if (table) {
          const roomForeignKey = table.foreignKeys.find(
            (fk) => fk.columnNames.indexOf('room_id') !== -1,
          );
          if (roomForeignKey) {
            await queryRunner.dropForeignKey('booking', roomForeignKey);
          }
        }
        await queryRunner.dropTable('booking');
      }

}
