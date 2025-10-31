import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { createServer } from 'net';

@Injectable()
export class TcpService implements OnModuleInit {
  private readonly logger = new Logger(TcpService.name);

  onModuleInit() {
    const server = createServer((socket) => {
      const remote = `${socket.remoteAddress}:${socket.remotePort}`;
      this.logger.log(`Cliente conectado ${remote}`);

      socket.on('data', async (data) => {
        const msg = data.toString().trim();
        this.logger.log(`📨 Recibido: ${msg}`);

        // Respuesta opcional para trackers
        if (msg.startsWith('imei:')) {
          socket.write('OK\n');
        }

        // Aquí puedes llamar servicios de Nest para guardar en DB
      });

      socket.on('close', () => console.log('❌ Cliente desconectado'));
      socket.on('error', (err) =>
        console.log(`⚠️ Error socket: ${err.message}`),
      );
    });

    const tcpPort = process.env.TCP_PORT || 5000;

    server.listen(tcpPort, () => {
      console.log(`🚀 Servidor TCP escuchando en puerto ${tcpPort}`);
    });
  }
}
