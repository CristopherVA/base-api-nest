import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DataSourceOptions } from 'typeorm';
import * as dotenv from 'dotenv';
import path from 'path';
import { environment } from '../../enviroment/enviroment';

dotenv.config();

export const typeOrmConfig: TypeOrmModuleOptions = {
  ...environment.database,
  type: 'mssql',
  entities: [
    path.join(__dirname, '../../features/**/entity/*.entity.{js,ts}'),
    path.join(__dirname, '../../**/entity/*.entity.{js,ts}'),
  ],
  migrations: [path.join(__dirname, './migrations/*{.ts,.js}')],
  synchronize: false,
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};
