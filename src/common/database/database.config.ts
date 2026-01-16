import * as dotenv from 'dotenv';
import { Dialect } from 'sequelize/types';
import { IDatabaseConfig } from './dbConfig.interfaces';

dotenv.config();
console.log('MYSQL_USER', process.env.MYSQL_USER);
console.log('MYSQL_PASSWORD', process.env.MYSQL_PASSWORD);
console.log('MYSQL_DATABASE', process.env.MYSQL_DATABASE);
console.log('MYSQL_HOST', process.env.MYSQL_HOST);
console.log('MYSQL_PORT', process.env.MYSQL_PORT);
console.log('DB_DIALECT', process.env.DB_DIALECT);
export const databaseConfig: IDatabaseConfig = {
  dev: {
    username: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    host: process.env.MYSQL_HOST,
    port: +process.env.MYSQL_PORT,
    dialect: process.env.DB_DIALECT as Dialect,
    logging: false,
  },
  stage: {
    username: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    host: process.env.MYSQL_HOST,
    port: +process.env.MYSQL_PORT,
    dialect: process.env.DB_DIALECT as Dialect,
  },
  prod: {
    username: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    host: process.env.MYSQL_HOST,
    port: +process.env.MYSQL_PORT,
    dialect: process.env.DB_DIALECT as Dialect,
  },
};
