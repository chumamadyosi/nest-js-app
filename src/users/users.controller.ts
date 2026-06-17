import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import * as User from './User';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Get()
  getAll() {
    return this.userService.getAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.get(Number(id));
  }
  @Post('Add')
  createUser(@Body() payload: User.User) {
    return this.userService.create(payload);
  }
}
