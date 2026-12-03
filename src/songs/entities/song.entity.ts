import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
  UpdateDateColumn,
} from 'typeorm';
import { Artist } from '../../artists/entities/artist.entity.js';

@Entity({ name: 'songs' })
export class Song {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'text', unique: true })
  slug: string;

  @Column({ type: 'text' })
  title: string;

  @ManyToOne(() => Artist, (artist) => artist.songs, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'artist_id' })
  artist: Relation<Artist>;

  @Column({ name: 'original_key', type: 'text', nullable: true })
  originalKey: string;

  @Column({ name: 'content', type: 'text' })
  content: string;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamptz',
    update: false,
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamptz',
  })
  updatedAt: Date;
}
