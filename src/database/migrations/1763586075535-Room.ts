import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class Room1763586075535 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
            name: 'room',
            columns: [
              {
                name: 'id',
                type: 'int',
                isPrimary: true,
                isGenerated: true,
                generationStrategy: 'increment',
              },
              {
                name: 'name',
                type: 'varchar',
                length: '100',
                isNullable: false,
              },
              {
                name: 'room_number',
                type: 'varchar',
                length: '50',
                isNullable: false,
              },
              {
                name: 'description',
                type: 'text',
                isNullable: true,
              },
              {
                name: 'capacity',
                type: 'int',
                default: 2,
              },
              {
                name: 'price_per_night',
                type: 'int',
                isNullable: false,
              },
              {
                name: 'active',
                type: 'boolean',
                default: true,
              },
              {
                name: 'property_id',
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
          'room',
          new TableForeignKey({
            columnNames: ['property_id'],
            referencedColumnNames: ['id'],
            referencedTableName: 'property',
            onDelete: 'CASCADE',
          }),
        );
      }
    
      public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable('room');
        if (table) {
          const foreignKey = table.foreignKeys.find(
            (fk) => fk.columnNames.indexOf('property_id') !== -1,
          );
          if (foreignKey) {
            await queryRunner.dropForeignKey('room', foreignKey);
          }
        }
        await queryRunner.dropTable('room');
      }

}
