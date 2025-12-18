import { UUID } from 'crypto';

export class UserAuth {
  id: UUID;
  username: string;
  password: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
  constructor(props: UserAuth) {
    this.id = props.id;
    this.username = props.username;
    this.password = props.password;
    this.email = props.email;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }
  static fromDb(userDb: any) {
    return new UserAuth({
      id: userDb.id,
      username: userDb.username,
      password: userDb.password,
      email: userDb.email,
      createdAt: userDb.createdAt,
      updatedAt: userDb.updatedAt,
    });
  }
}
