import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from '../service/auth.service';
import { AuthGuard } from '../guard/auth.guard';
import { User } from '../../business/modules/user/entity/user.entity';
import { LoginDto } from '../dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  // @AuthNotRequired()
  async login(@Body() payload: LoginDto) {
    const user = await this.authService.validate(
      payload.username,
      payload.password,
    );

    console.log({ user });

    return this.authService.login(user);
  }

  @UseGuards(AuthGuard)
  @Get('me')
  getMe(@Request() req: Request & { user: User }) {
    return req.user;
  }

  @Post('refresh-token')
  // @AuthNotRequired()
  async refreshToken(@Body('refreshToken') refreshToken: string) {
    return this.authService.loginWithRefreshToken(refreshToken);
  }
}
