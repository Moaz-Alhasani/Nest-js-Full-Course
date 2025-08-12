import { IsOptional, IsString, Length } from 'class-validator';

export class UpdatePostDto {
  @IsOptional()
  @IsString({ message: 'Title must be a string' })
  @Length(3, 100, { message: 'Title must be between 3 and 100 characters' })
  title?: string;

  @IsOptional()
  @IsString({ message: 'Content must be a string' })
  @Length(10, 1000, { message: 'Content must be between 10 and 1000 characters' })
  content?: string;

  @IsOptional()
  @IsString({ message: 'Author name must be a string' })
  @Length(2, 50, { message: 'Author name must be between 2 and 50 characters' })
  authorName?: string;
}
