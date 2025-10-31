import { config } from 'dotenv';

config();

const env = process.env;

export const environment = {
  isDevelopment: env.NODE_ENV !== 'production',
  port: Number(env.PORT) || 8000,
  accessTokenSecret: env.ACCESS_TOKEN_SECRET,
  accessTokenExpiration: env.ACCESS_TOKEN_EXPIRATION,
  refreshTokenSecret: env.REFRESH_TOKEN_SECRET,
  refreshTokenExpiration: env.REFRESH_TOKEN_EXPIRATION,

  database: {
    host: env.DB_HOST || 'localhost',
    username: env.DB_USER || 'sa',
    password: env.DB_PASSWORD || 'YourStrong!Passw0rd',
    database: env.DB_NAME || 'pn',
    port: env.DB_PORT ? parseInt(env.DB_PORT, 10) : 1433,
  },
};
