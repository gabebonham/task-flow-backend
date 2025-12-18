import { randomUUID } from 'crypto';
import { uuid } from 'drizzle-orm/pg-core';
import { pgTable, varchar, timestamp } from 'drizzle-orm/pg-core';

export const usersAuth = pgTable('users_auth', {
  id: uuid('id')
    .primaryKey()
    .$defaultFn(() => randomUUID()),
  email: varchar('email', { length: 255 }).notNull().unique(),
  username: varchar('username', { length: 255 }),
  password: varchar('password', { length: 255 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});
