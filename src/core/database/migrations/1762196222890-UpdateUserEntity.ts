import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateUserEntity1762196222890 implements MigrationInterface {
    name = 'UpdateUserEntity1762196222890'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "roles" DROP CONSTRAINT "FK_c8db5603420d119933bbc5c398c"`);
        await queryRunner.query(`ALTER TABLE "roles" DROP COLUMN "userId"`);
        await queryRunner.query(`ALTER TABLE "role_views" DROP CONSTRAINT "FK_3d30891576b55f035c29a45b78d"`);
        await queryRunner.query(`ALTER TABLE "role_views" DROP CONSTRAINT "FK_7182427ae79400e5f14a732b255"`);
        await queryRunner.query(`ALTER TABLE "role_views" ALTER COLUMN "roleId" int NOT NULL`);
        await queryRunner.query(`ALTER TABLE "role_views" ALTER COLUMN "viewId" int NOT NULL`);
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "REL_368e146b785b574f42ae9e53d5" ON "users" ("roleId") WHERE "roleId" IS NOT NULL`);
        await queryRunner.query(`ALTER TABLE "role_views" ADD CONSTRAINT "FK_3d30891576b55f035c29a45b78d" FOREIGN KEY ("roleId") REFERENCES "roles"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "role_views" ADD CONSTRAINT "FK_7182427ae79400e5f14a732b255" FOREIGN KEY ("viewId") REFERENCES "views"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "FK_368e146b785b574f42ae9e53d5e" FOREIGN KEY ("roleId") REFERENCES "roles"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "FK_368e146b785b574f42ae9e53d5e"`);
        await queryRunner.query(`ALTER TABLE "role_views" DROP CONSTRAINT "FK_7182427ae79400e5f14a732b255"`);
        await queryRunner.query(`ALTER TABLE "role_views" DROP CONSTRAINT "FK_3d30891576b55f035c29a45b78d"`);
        await queryRunner.query(`DROP INDEX "REL_368e146b785b574f42ae9e53d5" ON "users"`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email")`);
        await queryRunner.query(`ALTER TABLE "role_views" ALTER COLUMN "viewId" int`);
        await queryRunner.query(`ALTER TABLE "role_views" ALTER COLUMN "roleId" int`);
        await queryRunner.query(`ALTER TABLE "role_views" ADD CONSTRAINT "FK_7182427ae79400e5f14a732b255" FOREIGN KEY ("viewId") REFERENCES "views"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "role_views" ADD CONSTRAINT "FK_3d30891576b55f035c29a45b78d" FOREIGN KEY ("roleId") REFERENCES "roles"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "roles" ADD "userId" int`);
        await queryRunner.query(`ALTER TABLE "roles" ADD CONSTRAINT "FK_c8db5603420d119933bbc5c398c" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
