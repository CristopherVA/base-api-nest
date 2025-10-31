import {
  IsDateString,
  IsEmail,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateUserDto {
  @IsString()
  username?: string;

  @IsString()
  firstName?: string;

  @IsString()
  lastName?: string;

  @IsString()
  fullName?: string;

  @IsNumber()
  roleId?: number;

  @IsString()
  @IsOptional()
  address?: string;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsString()
  @IsOptional()
  identification?: string;

  @IsEmail()
  email?: string;

  @IsString()
  password?: string;

  @IsOptional()
  @IsDateString()
  birthday?: Date;

  @IsString()
  @IsOptional()
  profilePictureId?: string;
}
