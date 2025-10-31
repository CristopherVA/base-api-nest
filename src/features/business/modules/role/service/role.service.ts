import { BadRequestException, Injectable } from '@nestjs/common';
import { Role } from '../entity/role.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { FindManyOptions, Repository } from 'typeorm';
import { CreateRoleDto } from '../dto/create.role.dto';
import { UpdateRoleDto } from '../dto/update.role.dto';
import { ViewService } from '../../view/services/view.service';

@Injectable()
export class RoleService {
  constructor(
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
  ) {}

  async getRoles() {
    return this.roleRepository.find();
  }

  async getRolesBy(options?: FindManyOptions<Role>) {}

  async getRoleBy(options: FindManyOptions<Role>) {
    return this.roleRepository.findOne(options);
  }

  async getRoleById(id: number) {
    return this.roleRepository.findOne({ where: { id } });
  }

  async createRole(createRoleDto: CreateRoleDto) {
    const role = await this.getRoleBy({ where: { name: createRoleDto.name } });

    if (role) {
      throw new BadRequestException('Role already exists');
    }

    return this.roleRepository.save(this.roleRepository.create(createRoleDto));
  }

  async updateRole(id: number, payload: UpdateRoleDto) {
    const role = await this.getRoleById(id);

    if (!role) {
      throw new BadRequestException('Role not found');
    }

    return this.roleRepository.update(id, payload);
  }
}
