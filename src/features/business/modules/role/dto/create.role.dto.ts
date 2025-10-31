import { Transform } from 'class-transformer';
import { IsString } from 'class-validator';

export class CreateRoleDto {
  @IsString()
  name?: string;

  @IsString({ each: true })
  @Transform(({ value }) => (Array.isArray(value) ? value.map(Number) : []))
  permissionViews?: number[];
}
