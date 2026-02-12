import {
    Body,
    Controller,
    Get,
    Param,
    ParseIntPipe,
    Post,
    UseGuards,
    UsePipes,
    ValidationPipe,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dtos/Createuser.dto';
import {
    ApiBearerAuth,
    ApiBody,
    ApiOperation,
    ApiParam,
    ApiResponse,
    ApiTags,
} from '@nestjs/swagger';
import { LoginUserDto } from './dtos/Loginuser.dto';
import { JwtAuthGuard } from './Authguard';

@ApiTags('Users')
@Controller('users')
@ApiBearerAuth()
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Post('register')
    @ApiOperation({ summary: 'Register a new user' })
    @ApiBody({ type: CreateUserDto })
    @ApiResponse({ status: 201, description: 'User registered successfully' })
    @ApiResponse({ status: 400, description: 'Validation error' })
    @UsePipes(new ValidationPipe({ whitelist: true }))
    register(@Body() createuserdto: CreateUserDto) {
        return this.usersService.register(createuserdto);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get user by ID' })
    @ApiParam({
        name: 'id',
        type: Number,
        example: 1,
    })
    @ApiResponse({ status: 200, description: 'User found' })
    @ApiResponse({ status: 404, description: 'User not found' })
    @UseGuards(JwtAuthGuard)
    getUserById(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.findByUserId(id);
    }

    @Post('login')
    @ApiOperation({ summary: 'Login a user' })
    @ApiBody({ type: LoginUserDto })
    @ApiResponse({ status: 200, description: 'User logged in successfully' })
    @ApiResponse({ status: 400, description: 'Invalid credentials' })
    login(@Body() createuserdto: LoginUserDto) {
        return this.usersService.login(createuserdto);
    }
}
