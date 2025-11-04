import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Role } from '../entity/role.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { FindManyOptions, Repository } from 'typeorm';
import { CreateRoleDto } from '../dto/create.role.dto';
import { UpdateRoleDto } from '../dto/update.role.dto';
import { ViewService } from '../../view/services/view.service';
import { RoleView } from '../entity/role-view.entity';

export const ROLE_RELATIONS: FindManyOptions<Role>['relations'] = {
  roleViews: { view: true },
};

@Injectable()
export class RoleService {
  constructor(
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
    @InjectRepository(RoleView)
    private readonly roleViewRepository: Repository<RoleView>,
    private readonly viewService: ViewService,
  ) {}

  async getRoles() {
    return this.roleRepository.find({
      relations: ROLE_RELATIONS,
    });
  }

  async getRolesBy(options?: FindManyOptions<Role>) {}

  async getRoleBy(options: FindManyOptions<Role>) {
    return this.roleRepository.findOne({
      ...options,
      relations: ROLE_RELATIONS,
    });
  }

  async getRoleById(id: number) {
    return this.roleRepository.findOne({
      where: { id },
      relations: ROLE_RELATIONS,
    });
  }

  async createRole(createRoleDto: CreateRoleDto) {
    const role = await this.getRoleBy({ where: { name: createRoleDto.name } });

    if (role) {
      throw new BadRequestException('Role already exists');
    }

    const result = await this.roleRepository.save(
      this.roleRepository.create(createRoleDto),
    );

    const views = await this.viewService.getViews();

    for (const view of views) {
      const resultView = await this.roleViewRepository.save({
        role: result,
        view: view,
        canView: false,
        canEdit: false,
      });

      if (!resultView) {
        throw new BadRequestException('Error assigning views to role');
      }
    }

    return result;
  }

  async updateRole(id: number, payload: UpdateRoleDto) {
    const role = await this.getRoleById(id);

    if (!role) {
      throw new BadRequestException('Role not found');
    }

    const roleUpdated = await this.roleRepository.update(id, {
      name: payload.name,
    });

    await this.updateRoleViews(
      id,
      Array.isArray(payload.roleViews)
        ? (payload.roleViews as Partial<RoleView>[])
        : [],
    );

    return roleUpdated;
  }

  async updateRoleViews(roleId: number, payload: Partial<RoleView>[]) {
    console.log({ payload });

    // 🔒 Bloquear modificación del rol admin
    if (roleId === 1) {
      throw new BadRequestException(
        'El rol Administrador no puede ser modificado.',
      );
    }

    // ✅ Validar que el rol exista
    const role = await this.roleRepository.findOne({
      where: { id: roleId },
    });

    if (!role) {
      throw new NotFoundException('Rol no encontrado');
    }

    for (const roleView of payload) {
      console.log({ roleId, viewId: roleView.viewId });

      await this.roleViewRepository.update(
        { id: roleView.id, roleId: Number(roleId), viewId: roleView.viewId },
        {
          canView: roleView.canView,
          canEdit: roleView.canEdit,
        },
      );
    }
  }
}
