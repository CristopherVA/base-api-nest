import { Module } from '@nestjs/common';
import { Role } from './entity/role.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoleService } from './service/role.service';
import { RoleController } from './controller/role.controller';
import { ViewModule } from '../view/view.module';

@Module({
  imports: [TypeOrmModule.forFeature([Role]), ViewModule],
  controllers: [RoleController],
  providers: [RoleService],
  exports: [RoleService],
})
export class RoleModule {}
