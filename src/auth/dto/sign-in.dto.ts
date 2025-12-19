import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class SignInDto {
  @IsEmail({}, { message: 'Email must be a valid email' })
  email: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;
}


