import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { User } from '../user/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.userService.findOne(email);
    if (user && await this.userService.validatePassword(password, user.password)) {
      const { password: _, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    };
  }

  async register(userData: {
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
  }) {
    const user = await this.userService.create(userData);
    const { password: _, ...userWithoutPassword } = user;
    return this.login(userWithoutPassword);
  }

  async validateToken(token: string): Promise<User | null> {
    try {
      const decoded = this.jwtService.verify(token);
      return await this.userService.findById(decoded.sub);
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }
}