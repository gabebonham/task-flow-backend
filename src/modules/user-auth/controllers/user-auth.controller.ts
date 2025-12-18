import { Controller, Get } from '@nestjs/common';
import { UserAuthService } from '../services/user-auth.service';
import { UserAuth } from '../models/user-auth.model';

@Controller()
export class UserAuthController {
  constructor(private readonly userAuthService: UserAuthService) {}

  @Get()
  async getUsers(): Promise<UserAuth | null> {
    return await this.userAuthService.getUsers();
  }
}
