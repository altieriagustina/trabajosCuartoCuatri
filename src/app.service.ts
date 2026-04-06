import { Injectable } from '@nestjs/common';
import { User } from './Interface/User.interface';


@Injectable()
export class UsuarioService {

  private users: User[] = [
    { id: 1, name: 'Agus Altieri', age: 39 },
    { id: 2, name: 'Juan Pérez', age: 32 },
    { id: 3, name: 'Bob Esponja', age: 18 },
  ];


  getHelloService(): User[] {
    return this.users;
  }

  postHelloService(newUser: User): string {
    console.log("Nuevo usuario:", newUser);
    
    this.users.push(newUser);
    console.log("usuarios", this.users);
    
    return 'Usuario agregado con exito!  ✅';
  }

  deleteHelloService(idUser: number): string {
    const index = this.users.findIndex(user => user.id === idUser);
    if (index !== -1) {
      this.users.splice(index, 1);
      return 'Usuario eliminado con exito! ✅';
    }
    return 'Usuario no encontrado! ❌';
  }
  
  putHelloService(updateUser: User): string {
    const index = this.users.findIndex(user => user.id === updateUser.id);
    if (index !== -1) {
      this.users[index] = updateUser;
      return 'Usuario actualizado con exito! ✅';
    }
    return 'Usuario no encontrado! ❌';
  }

}