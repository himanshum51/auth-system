import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class CreateUserDto {
    @ApiProperty({
        example: 'john@example.com',
        description: 'User email address',
    })
    @IsEmail()
    email: string;

    @ApiProperty({
        example: 'password123',
        minLength: 6,
    })
    @IsNotEmpty()
    @MinLength(6)
    password: string;

    @ApiProperty({
        example: 'John',
        minLength: 2,
    })
    @IsNotEmpty()
    firstName: string;
    @ApiProperty({
        example: 'Doe',
        minLength: 2,
    })              
    @IsNotEmpty()
    lastName: string;

    @ApiProperty({
        example: '1234567890',
    })
    @IsNotEmpty()
    number: string;
}
