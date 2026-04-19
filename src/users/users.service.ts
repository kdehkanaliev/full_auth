import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly authRepo: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}
  create(createUserDto: CreateUserDto) {
    return this.authRepo.save(createUserDto);
  }

  findAll() {
    return this.authRepo.find();
  }

  findOne(id: number) {
    return this.authRepo.findOneBy({ id });
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return this.authRepo.update(id, updateUserDto);
  }

  remove(id: number) {
    return this.authRepo.delete(id);
  }

  async tokenGenerate(userId: number) {
    let payload = { id: userId };
    let accesToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_ACCCES_KEY,
      expiresIn: '15m',
    });

    let refreshToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_REFRESH_KEY,
      expiresIn: '7d',
    });
    return {
      accesToken,
      refreshToken,
    };
  }
}
