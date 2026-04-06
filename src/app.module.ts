import { Module } from '@nestjs/common';
import { UsuarioController } from './app.controller';
import { UsuarioService } from './app.service';

@Module({
  imports: [],
  controllers: [UsuarioController],
  providers: [UsuarioService],
})
export class AppModule {}