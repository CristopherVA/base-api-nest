/*
https://docs.nestjs.com/providers#services
*/

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../../business/modules/user/services/user.service';
import { JwtService, JwtSignOptions, JwtVerifyOptions } from '@nestjs/jwt';
import { environment } from '../../../enviroment/enviroment';
import { User } from '../../business/modules/user/entity/user.entity';

export interface Token {
  sub: number;
  username: string;
}

export interface TokenResponse {
  id: number;
  username: string;
  email: string;
  access_token: string;
  refresh_token: string;
}

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  async validate(username: string, password: string) {
    const user = await this.userService.getUserBy({ where: { username } });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    if (!(await user.validatePassword(password))) {
      throw new UnauthorizedException('Incorrect password');
    }

    return user;
  }

  async login(
    user: User,
    isGenerateRefreshToken = true,
  ): Promise<TokenResponse> {
    const payload: Token = {
      sub: Number(user.id),
      username: user.username,
    };

    let refresh_token: string = '';

    if (environment.accessTokenExpiration && isGenerateRefreshToken) {
      const refreshTokenOptions = this.getRefreshTokenOptions(user);

      refresh_token = await this.jwtService.signAsync(
        payload,
        refreshTokenOptions,
      );
    }

    const accessTokenOptions = this.getAccessTokenOptions(user);

    const accessToken = await this.jwtService.signAsync(
      payload,
      accessTokenOptions,
    );

    return {
      id: Number(user.id),
      username: user.username,
      email: user.email,
      refresh_token,
      access_token: accessToken,
    };
  }

  async loginWithRefreshToken(refreshToken: string) {
    try {
      const decoded = this.jwtService.decode(refreshToken) as Token;

      if (!decoded) {
        throw new UnauthorizedException('Invalid token');
      }

      const user = await this.userService.getUserById(decoded.sub);

      await this.jwtService.verifyAsync<Token>(
        refreshToken,
        this.getRefreshTokenOptions(user as User) as JwtVerifyOptions,
      );

      return this.login(user as User, false);
    } catch {
      throw new UnauthorizedException('Invalid token');
    }
  }

  getRefreshTokenOptions(user: User): JwtSignOptions {
    return this.getTokenOptions('refresh', user);
  }

  getAccessTokenOptions(user: User): JwtSignOptions {
    return this.getTokenOptions('access', user);
  }

  private getTokenOptions(type: 'refresh' | 'access', user: User) {
    type Key = keyof typeof environment;

    const options: JwtSignOptions = {
      secret: environment[`${type}TokenSecret` as Key] + user.sessionToken,
    };

    const expiration = environment[`${type}TokenExpiration` as Key];

    if (expiration) {
      options.expiresIn = expiration as JwtSignOptions['expiresIn'];
    }

    return options;
  }
}
