import { AuthService } from './service/auth.service';
import { AuthController } from './controller/auth.controller';
import { Module } from '@nestjs/common';
import { UserModule } from '../business/modules/user/user.module';
import { environment } from '../../enviroment/enviroment';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    UserModule,
    JwtModule.register({
      global: true,
      secret: environment.accessTokenExpiration,
      signOptions: { expiresIn: '60s' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
