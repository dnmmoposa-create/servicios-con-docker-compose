import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "./user.entity";

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  crear(datos: Partial<User>): Promise<User> {
    const nuevoUsuario = this.usersRepository.create(datos);
    return this.usersRepository.save(nuevoUsuario);
  }

  listarTodos(): Promise<User[]> {
    return this.usersRepository.find();
  }
}
