import { TcpModule } from './tcp/tcp.module';
import { AuthModule } from './features/auth/auth.module';
import { BusinessModule } from './features/business/business.module';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TerminusModule } from '@nestjs/terminus';
import { typeOrmConfig } from './core/database/typeorm.config';

@Module({
  imports: [
    TcpModule,
    AuthModule,
    BusinessModule,
    ConfigModule.forRoot(),
    TerminusModule.forRoot(),
    TypeOrmModule.forRootAsync({ useFactory: () => ({ ...typeOrmConfig }) }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
