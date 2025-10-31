import { Module } from '@nestjs/common';
import { UserModule } from './modules/user/user.module';
import { RoleModule } from './modules/role/role.module';
import { ViewModule } from './modules/view/view.module';

@Module({
  imports: [UserModule, RoleModule, ViewModule],
  exports: [UserModule, RoleModule, ViewModule],
})
export class BusinessModule {}
