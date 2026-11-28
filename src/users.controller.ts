import { Controller, Get, Post, Body } from "@nestjs/common";
import { UsersService } from "./users.service";
import { User } from "./user.entity";

@Controller("usuarios")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  registrar(@Body() datos: Partial<User>) {
    return this.usersService.crear(datos);
  }

  @Get()
  obtenerTodos() {
    return this.usersService.listarTodos();
  }
}
