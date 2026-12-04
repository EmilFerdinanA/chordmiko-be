import { Module } from '@nestjs/common';
import { SongsService } from './songs.service.js';
import { SongsController } from './songs.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Song } from './entities/song.entity.js';
import { Artist } from '../artists/entities/artist.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Song, Artist])],
  controllers: [SongsController],
  providers: [SongsService],
})
export class SongsModule {}
