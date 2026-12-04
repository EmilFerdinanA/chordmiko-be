import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSongDto } from './dto/create-song.dto.js';
import { UpdateSongDto } from './dto/update-song.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Song } from './entities/song.entity.js';
import { Repository } from 'typeorm';
import { Artist } from '../artists/entities/artist.entity.js';

@Injectable()
export class SongsService {
  constructor(
    @InjectRepository(Song)
    private songRepository: Repository<Song>,

    @InjectRepository(Artist)
    private artistRepository: Repository<Artist>,
  ) {}

  async create(createSongDto: CreateSongDto) {
    const artist = await this.artistRepository.findOneBy({
      id: createSongDto.artistId,
    });

    if (!artist) {
      throw new NotFoundException('Artist not found');
    }

    const song = this.songRepository.create({
      slug: createSongDto.slug,
      title: createSongDto.title,
      originalKey: createSongDto.originalKey,
      content: createSongDto.content,
      artist,
    });
    return this.songRepository.save(song);
  }

  findAll() {
    return `This action returns all songs`;
  }

  findOne(id: number) {
    return `This action returns a #${id} song`;
  }

  update(id: number, updateSongDto: UpdateSongDto) {
    return `This action updates a #${id} song`;
  }

  remove(id: number) {
    return `This action removes a #${id} song`;
  }
}
