import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateArtistDto } from './dto/create-artist.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Artist } from './entities/artist.entity.js';
import { QueryArtistDto } from './dto/query-artist.dto.js';

@Injectable()
export class ArtistsService {
  constructor(
    @InjectRepository(Artist)
    private artistsRepository: Repository<Artist>,
  ) {}

  create(createArtistDto: CreateArtistDto) {
    const artist = this.artistsRepository.create(createArtistDto);
    return this.artistsRepository.save(artist);
  }

  async findAll(query: QueryArtistDto) {
    const { page, limit, skip, name } = query;

    const qb = this.artistsRepository.createQueryBuilder('artist');

    if (name) {
      qb.where('artist.name ILIKE :name', {
        name: `%${name}%`,
      });
    }

    const [data, total] = await qb
      .orderBy('artist.createdAt', 'DESC')
      .limit(limit)
      .offset(skip)
      .getManyAndCount();

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  findOne(id: string): Promise<Artist | null> {
    return this.artistsRepository.findOneBy({ id });
  }

  async remove(id: string): Promise<void> {
    const artist = await this.artistsRepository.findOneBy({ id });

    if (!artist) {
      throw new NotFoundException(`Artist with id ${id} not found`);
    }

    await this.artistsRepository.delete({ id });
  }
}
