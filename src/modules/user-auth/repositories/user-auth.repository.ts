import {
  Inject,
  Injectable,
  UnprocessableEntityException,
} from '@nestjs/common';
import { UserAuth } from '../models/user-auth.model';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { usersAuth } from '../../database/schema';
import { eq } from 'drizzle-orm';

@Injectable()
export class UserAuthRepository {
  constructor(
    @Inject()
    private readonly db: NodePgDatabase<typeof import('../../database/schema')>,
  ) {}
  async getUsers(): Promise<UserAuth | null> {
    const user = await this.db.select().from(usersAuth);
    try {
      return UserAuth.fromDb(user);
    } catch (e) {
      throw new UnprocessableEntityException('Mapping from DB error.');
    }
  }
  async getUserByEmail(email: string): Promise<UserAuth | null> {
    const user = await this.db
      .select()
      .from(usersAuth)
      .where(eq(usersAuth.email, email));
    try {
      return UserAuth.fromDb(user);
    } catch (e) {
      throw new UnprocessableEntityException('Mapping from DB error.');
    }
  }
}
