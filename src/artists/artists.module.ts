import { Module } from '@nestjs/common';
import { ArtistsService } from './artists.service.js';
import { ArtistsController } from './artists.controller.js';
import { Artist } from './entities/artist.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Artist])],
  controllers: [ArtistsController],
  providers: [ArtistsService],
})
export class ArtistsModule {}
