import { Module } from '@nestjs/common';
import { View } from './entity/view.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ViewService } from './services/view.service';
import { ViewController } from './controller/view.controller';
import { RoleView } from '../role/entity/role-view.entity';

@Module({
  imports: [TypeOrmModule.forFeature([View, RoleView])],
  controllers: [ViewController],
  providers: [ViewService],
  exports: [ViewService, TypeOrmModule],
})
export class ViewModule {}
