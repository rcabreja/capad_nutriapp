import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ) { }

    async create(createUserDto: CreateUserDto) {
        const { password, ...userData } = createUserDto;
        const hashedPassword = password ? await bcrypt.hash(password, 10) : undefined;

        const user = this.usersRepository.create({
            ...userData, // includes firstName, lastName
            password: hashedPassword,
        });
        return this.usersRepository.save(user);
    }

    findAll() {
        return this.usersRepository.find();
    }

    findOne(id: string) {
        return this.usersRepository.findOneBy({ id });
    }

    findByEmail(email: string) {
        return this.usersRepository.findOne({
            where: { email },
            select: ['id', 'email', 'password', 'isActive'] // Explicitly select password for auth check
        });
    }

    async update(id: string, updateUserDto: UpdateUserDto) {
        if (updateUserDto.password) {
            updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
        }
        return this.usersRepository.update(id, updateUserDto);
    }

    remove(id: string) {
        return this.usersRepository.delete(id);
    }
}
