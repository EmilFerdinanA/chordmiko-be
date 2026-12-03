import { IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateSongDto {
  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsUUID()
  @IsNotEmpty()
  artistId: string;

  @IsString()
  @IsOptional()
  originalKey?: string;

  @IsString()
  @IsNotEmpty()
  content: string;
}
