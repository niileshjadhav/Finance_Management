import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1752050000000 implements MigrationInterface {
  name = 'InitialSchema1752050000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP EXTENSION IF EXISTS "uuid-ossp";`);
  }
}