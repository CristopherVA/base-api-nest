import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindManyOptions, FindOneOptions, Repository } from 'typeorm';
import { CreateUserDto } from '../dto/create.user.dto';
import { User } from '../entity/user.entity';
import { UpdateUserDto } from '../dto/update.user.dto';
import bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async getUserByEmail(email: string) {
    const user = await this.userRepository.findOne({ where: { email } });

    return user;
  }

  async getUserByOptions(options: FindOneOptions<User>) {
    const user = await this.userRepository.findOne({ ...options });

    return user;
  }

  async getUserBy(options: FindOneOptions<User>) {
    const user = await this.userRepository.findOne({ ...options });

    return user;
  }

  async create(payload: CreateUserDto) {
    const user = await this.getUserByEmail(String(payload?.email));

    if (user) {
      throw new BadRequestException('User already exists');
    }

    const hashedPassword = await bcrypt.hash(String(payload?.password), 10);

    const newUser = this.userRepository.create({
      ...payload,
      password: hashedPassword,
    });

    return this.userRepository.save(newUser);
  }

  async getUsers(options?: FindManyOptions<User>) {
    return this.userRepository.find({ ...options });
  }

  async getUserById(id: number) {
    return this.userRepository.findOne({ where: { id } });
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.getUserById(id);

    if (!user) {
      throw new BadRequestException('User not found');
    }

    return this.userRepository.update(id, updateUserDto);
  }
}
