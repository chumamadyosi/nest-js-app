import { Injectable } from '@nestjs/common';
//import { User } from './User';
import { UserDto } from './UserDto';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  getAll(): Promise<User[]> {
    return this.userRepository.find();
  }

  get(id: number): Promise<User | null> {
    return this.userRepository.findOneBy({ id });
  }

  create(payload: UserDto): Promise<User> {
    const user = this.userRepository.create(payload);
    return this.userRepository.save(user);
  }
}
