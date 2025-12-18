import { Inject, Injectable } from '@nestjs/common';
import { UserAuth } from '../models/user-auth.model';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { UserAuthRepository } from '../repositories/user-auth.repository';

@Injectable()
export class UserAuthService {
  constructor(
    @Inject()
    private readonly userAuthRepository: UserAuthRepository,
  ) {}
  async getUsers(): Promise<UserAuth | null> {
    return await this.userAuthRepository.getUsers();
  }
}
