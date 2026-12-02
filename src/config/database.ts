import { ConfigService } from '@nestjs/config';
import { join } from 'path';

export default (configService: ConfigService) => ({
  type: 'postgres' as const,
  host: configService.get('database.host'),
  port: +configService.get('database.port'),
  username: configService.get('database.username'),
  password: configService.get('database.password'),
  database: configService.get('database.database'),
  entities: [join(import.meta.dirname, '../**/*.entity{.ts,.js}')],
  synchronize: false,
});
