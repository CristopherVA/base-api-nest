import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { CreateUserDto } from '../dto/create.user.dto';
import { UserService } from '../services/user.service';
import { UpdateUserDto } from '../dto/update.user.dto';

@Controller('user')
export class UserController {
  constructor(private userService: UserService) {}

  @Get()
  getUsers(@Param('search') search?: string) {
    return this.userService.getUsers({ where: { fullName: search } });
  }

  @Get(':id')
  getUserById(@Param('id') id: number) {
    return this.userService.getUserById(id);
  }

  @Post()
  createUser(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Put(':id')
  updateUser(@Param('id') id: number, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(id, updateUserDto);
  }
}
