import { Module } from '@nestjs/common';
import { UserAuthRepository } from './repositories/user-auth.repository';
import { UserAuthController } from './controllers/user-auth.controller';
import { UserAuthService } from './services/user-auth.service';

@Module({
  imports: [],
  controllers: [UserAuthController],
  providers: [UserAuthRepository, UserAuthService],
  exports: [UserAuthService],
})
export class UserAuthModule {}
