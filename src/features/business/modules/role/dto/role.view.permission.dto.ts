import { IsArray, ValidateNested, IsBoolean, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

class RoleViewPermissionDto {
  @IsNumber()
  viewId: number;

  @IsBoolean()
  canView: boolean;

  @IsBoolean()
  canEdit: boolean;
}

export class RoleViewsDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RoleViewPermissionDto)
  roleViews: RoleViewPermissionDto[];
}
