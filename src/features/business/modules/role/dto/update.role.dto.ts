import { CreateRoleDto } from './create.role.dto';
import { RoleViewsDto } from './role.view.permission.dto';

export class UpdateRoleDto extends CreateRoleDto {
  roleViews?: RoleViewsDto;
}
