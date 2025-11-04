import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindManyOptions, FindOneOptions, Or, Repository } from 'typeorm';
import { CreateUserDto } from '../dto/create.user.dto';
import { User } from '../entity/user.entity';
import { UpdateUserDto } from '../dto/update.user.dto';
import bcrypt from 'bcrypt';

export const USER_RELATIONS: FindManyOptions<User>['relations'] = {
  role: { roleViews: { view: true } },
};

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async getUserByEmail(email: string) {
    const user = await this.userRepository.findOne({
      where: { email },
      relations: USER_RELATIONS,
    });

    return user;
  }

  async getUserByOptions(options: FindOneOptions<User>) {
    const user = await this.userRepository.findOne({
      ...options,
      relations: USER_RELATIONS,
    });

    return user;
  }

  async getUserBy(options: FindOneOptions<User>) {
    const user = await this.userRepository.findOne({
      ...options,
      relations: USER_RELATIONS,
    });

    return user;
  }

  async create(payload: CreateUserDto) {
    const user = await this.getUserBy({
      where: [{ email: payload.email }, { username: payload.username }],
    });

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

  async getUsers() {
    return this.userRepository.find({ relations: USER_RELATIONS });
  }

  async getUserById(id: number) {
    const user = await this.userRepository.findOne({
      where: { id },
      relations: USER_RELATIONS,
    });

    console.log('Retrieved user:', user);

    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.getUserById(id);

    if (!user) {
      throw new BadRequestException('User not found');
    }

    return this.userRepository.update(id, updateUserDto);
  }
}
