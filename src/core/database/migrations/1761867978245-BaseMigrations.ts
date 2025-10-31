import { MigrationInterface, QueryRunner } from "typeorm";

export class BaseMigrations1761867978245 implements MigrationInterface {
    name = 'BaseMigrations1761867978245'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "users" ("id" int NOT NULL IDENTITY(1,1), "username" nvarchar(255), "firstName" nvarchar(255), "lastName" nvarchar(255), "fullName" nvarchar(255), "address" nvarchar(255), "phone" nvarchar(255), "identification" nvarchar(255), "email" nvarchar(255) NOT NULL, "password" nvarchar(255), "birthday" datetime, "profilePictureId" text, "roleId" int, "createdAt" datetime2 NOT NULL CONSTRAINT "DF_204e9b624861ff4a5b268192101" DEFAULT getdate(), "updatedAt" datetime2 NOT NULL CONSTRAINT "DF_0f5cbe00928ba4489cc7312573b" DEFAULT getdate(), "sessionToken" nvarchar(255), CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_fe0bb3f6520ee0469504521e71" ON "users" ("username") `);
        await queryRunner.query(`CREATE INDEX "IDX_97672ac88f789774dd47f7c8be" ON "users" ("email") `);
        await queryRunner.query(`CREATE TABLE "roles" ("id" int NOT NULL IDENTITY(1,1), "name" nvarchar(255), "createdAt" datetime2 NOT NULL CONSTRAINT "DF_4d018866397b1e7e78d03b45662" DEFAULT getdate(), "updatedAt" datetime2 NOT NULL CONSTRAINT "DF_c13070745ded32a88c920015f7e" DEFAULT getdate(), "userId" int, CONSTRAINT "PK_c1433d71a4838793a49dcad46ab" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "role_views" ("id" int NOT NULL IDENTITY(1,1), "canView" bit NOT NULL CONSTRAINT "DF_906ef936f59a67a3a075b927889" DEFAULT 0, "canEdit" bit NOT NULL CONSTRAINT "DF_a3343bfcf92160f06237d41ee95" DEFAULT 0, "createdAt" datetime2 NOT NULL CONSTRAINT "DF_e8ae3337a528194d02104dbbc54" DEFAULT getdate(), "updatedAt" datetime2 NOT NULL CONSTRAINT "DF_0ed2ec2ac954d079c113d87fcc5" DEFAULT getdate(), "roleId" int, "viewId" int, CONSTRAINT "PK_7f7c121ce9fd66774595727e427" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "views" ("id" int NOT NULL, "name" nvarchar(255), "key" nvarchar(255), "url" nvarchar(255), "createdAt" datetime2 NOT NULL CONSTRAINT "DF_a8b7f725007cb9ddd8098a71813" DEFAULT getdate(), "updatedAt" datetime2 NOT NULL CONSTRAINT "DF_04f7f71efc2398d52010a4ab30e" DEFAULT getdate(), CONSTRAINT "PK_ae7537f375649a618fff0fb2cb6" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "roles" ADD CONSTRAINT "FK_c8db5603420d119933bbc5c398c" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "role_views" ADD CONSTRAINT "FK_3d30891576b55f035c29a45b78d" FOREIGN KEY ("roleId") REFERENCES "roles"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "role_views" ADD CONSTRAINT "FK_7182427ae79400e5f14a732b255" FOREIGN KEY ("viewId") REFERENCES "views"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "role_views" DROP CONSTRAINT "FK_7182427ae79400e5f14a732b255"`);
        await queryRunner.query(`ALTER TABLE "role_views" DROP CONSTRAINT "FK_3d30891576b55f035c29a45b78d"`);
        await queryRunner.query(`ALTER TABLE "roles" DROP CONSTRAINT "FK_c8db5603420d119933bbc5c398c"`);
        await queryRunner.query(`DROP TABLE "views"`);
        await queryRunner.query(`DROP TABLE "role_views"`);
        await queryRunner.query(`DROP TABLE "roles"`);
        await queryRunner.query(`DROP INDEX "IDX_97672ac88f789774dd47f7c8be" ON "users"`);
        await queryRunner.query(`DROP INDEX "IDX_fe0bb3f6520ee0469504521e71" ON "users"`);
        await queryRunner.query(`DROP TABLE "users"`);
    }

}
