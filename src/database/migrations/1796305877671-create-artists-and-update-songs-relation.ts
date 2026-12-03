import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateArtistsAndUpdateSongsRelation1796305877671 implements MigrationInterface {
    name = 'CreateArtistsAndUpdateSongsRelation1796305877671'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "songs" RENAME COLUMN "artist" TO "artist_id"`);
        await queryRunner.query(`CREATE TABLE "artist" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" text NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_dd5a88442cd2e068463fa03e496" UNIQUE ("name"), CONSTRAINT "PK_55b76e71568b5db4d01d3e394ed" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "songs" DROP COLUMN "artist_id"`);
        await queryRunner.query(`ALTER TABLE "songs" ADD "artist_id" uuid NOT NULL`);
        await queryRunner.query(`ALTER TABLE "songs" ADD CONSTRAINT "FK_999ba7dd3c94dd5f9649944a5c6" FOREIGN KEY ("artist_id") REFERENCES "artist"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "songs" DROP CONSTRAINT "FK_999ba7dd3c94dd5f9649944a5c6"`);
        await queryRunner.query(`ALTER TABLE "songs" DROP COLUMN "artist_id"`);
        await queryRunner.query(`ALTER TABLE "songs" ADD "artist_id" text NOT NULL`);
        await queryRunner.query(`DROP TABLE "artist"`);
        await queryRunner.query(`ALTER TABLE "songs" RENAME COLUMN "artist_id" TO "artist"`);
    }

}
