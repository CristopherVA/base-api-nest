import { TcpService } from './services/tcp.service';
/*
https://docs.nestjs.com/modules
*/

import { Module } from '@nestjs/common';

@Module({
  imports: [],
  controllers: [],
  providers: [TcpService],
})
export class TcpModule {}
