import 'dotenv/config';
import { join } from 'path';
import { DataSource } from 'typeorm';

export default new DataSource({
  type: 'postgres' as const,
  host: process.env.DATABASE_HOST,
  port: +process.env.DATABASE_PORT! || 5432,
  username: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  entities: [join(import.meta.dirname, '../**/*.entity{.ts,.js}')],
  migrations: [join(import.meta.dirname, '/migrations/**/*{.js,.ts}')],
});
