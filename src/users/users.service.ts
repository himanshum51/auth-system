import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/entity/user';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dtos/Createuser.dto';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { ConfigService } from '@nestjs/config';
import { LoginUserDto } from './dtos/Loginuser.dto';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        private readonly configService: ConfigService
    ) { }

    async register(createuserdto: CreateUserDto) {
        const { password, ...rest } = createuserdto;
        //hash pwd 
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = this.userRepository.create({
            ...rest,
            password: hashedPassword
        })

        return this.userRepository.save(newUser);
    }

    async findByUserId(id: number) {
        return this.userRepository.findOneBy({ id });
    }

    async login(createuserdto: LoginUserDto) {
        const { email, password } = createuserdto;

        const user = await this.userRepository.findOne({
            where: { email },
            select: ['id', 'email', 'password'],
        });


        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid Password');
        }

        const token = this.generateJwtToken(email, password);

        return { token };
    }

    private generateJwtToken(email: string, password: string) {

        const payload = { email, password };
        const secret = this.configService.get('JWT_SECRET')
        const expiresIn = '1h';

        return jwt.sign(payload, secret, { expiresIn });
    }
}
