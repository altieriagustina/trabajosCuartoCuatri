import { Body, Controller, Delete, Get, Post, Put } from '@nestjs/common';
import { UsuarioService } from './app.service';
import type { User } from './Interface/User.interface';
import { Param } from '@nestjs/common';


@Controller('/usuarios')
export class UsuarioController {
  
  private readonly usuarioService: UsuarioService;

  constructor(usuarioService: UsuarioService) {
    this.usuarioService = usuarioService;
  }

  @Get()//obtener
  getHelloController(): User[] {
    return this.usuarioService.getHelloService();
  }

  @Post()//agregar
  postHelloController(@Body() newUser: User): string {
    return this.usuarioService.postHelloService(newUser);
  }

  @Delete(':id')//eliminar
  deleteHelloController(@Param('id') idUser: number): string {
    return this.usuarioService.deleteHelloService(Number(idUser)); //convierte el parámetro a número antes de pasarlo al servicio
  }

  @Put(':id')//modificar
  putHelloController(@Param('id') idUser: number, @Body() updateUser: User): string {
    return this.usuarioService.putHelloService(updateUser);
  }
}