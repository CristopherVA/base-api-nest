import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { typeOrmConfig } from './typeorm.config';
import { DataSourceOptions } from 'typeorm/browser';

const dataSource = new DataSource(typeOrmConfig as DataSourceOptions);

export default dataSource;
