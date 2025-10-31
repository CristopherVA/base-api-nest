import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { RoleService } from '../service/role.service';
import { CreateRoleDto } from '../dto/create.role.dto';
import { UpdateRoleDto } from '../dto/update.role.dto';
import { AuthGuard } from '../../../../auth/guard/auth.guard';

@UseGuards(AuthGuard)
@Controller('role')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Get()
  async getRoles() {
    return this.roleService.getRoles();
  }

  @Get(':id')
  async getRoleById(@Param('id') id: number) {
    return this.roleService.getRoleById(id);
  }

  @Post()
  async createRole(@Body() payload: CreateRoleDto) {
    return this.roleService.createRole(payload);
  }

  @Put(':id')
  async updateRole(@Param('id') id: number, @Body() payload: UpdateRoleDto) {
    return this.roleService.updateRole(id, payload);
  }
}
