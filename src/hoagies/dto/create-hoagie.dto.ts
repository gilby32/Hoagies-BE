import { IsArray, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateHoagieDto {
  @IsString()
  @MinLength(2)
  name: string;

  @IsArray()
  @IsString({ each: true })
  ingredients: string[];

  @IsOptional()
  @IsString()
  picture?: string;
}


