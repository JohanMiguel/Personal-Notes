import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

interface User {
  id: number;
  username: string;
  password: string;
}

@Injectable()
export class AuthService {
  private users: User[] = [];
  private idCounter = 1;

  constructor(private readonly jwtService: JwtService) {}

  async register(username: string, password: string) {
    if (this.users.find(u => u.username === username)) {
      throw new ConflictException('Username already exists');
    }
    const user: User = { id: this.idCounter++, username, password };
    this.users.push(user);
    return { message: 'User registered successfully' };
  }

  async login(username: string, password: string) {
    const user = this.users.find(u => u.username === username && u.password === password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const payload = { username: user.username, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
