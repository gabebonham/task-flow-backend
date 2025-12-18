import { UUID } from 'crypto';

export class UserClient {
  id: UUID;
  userAuthId: UUID;
  username: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
  constructor(props: UserClient) {
    this.id = props.id;
    this.username = props.username;
    this.userAuthId = props.userAuthId;
    this.email = props.email;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }
}
