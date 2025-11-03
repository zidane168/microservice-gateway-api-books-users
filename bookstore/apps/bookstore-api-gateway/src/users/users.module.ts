import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { USERS_CLIENT } from '../books/dto/constant';

// @Module({
//   providers: [UsersService],
//   controllers: [UsersController]
// })
// export class UsersModule {}

@Module({
  imports: [
    ClientsModule.register([
      {
        name: USERS_CLIENT,
        transport: Transport.TCP,
        options: { port : 3001 }, // PORT NAY: phai giong voi apps/users/src/main.ts nha, ko la bug ko biet duong nào lần
      }
    ]),
  ],
  providers: [UsersService],
  controllers: [UsersController],
})

export class UsersModule {}
