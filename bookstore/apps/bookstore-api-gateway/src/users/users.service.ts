import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { USERS_CLIENT } from '../books/dto/constant';

@Injectable()
export class UsersService {

    // USERS_CLIENT nằm o apps/bookstore-api-gateway/src/users/users.module.ts
    constructor(@Inject(USERS_CLIENT) private usersClient: ClientProxy) {}

    findAll() {
        // users.findAll nam o apps/users/src/users.controller.ts @MessagePattern('users.findAll')
        return this.usersClient.send('users.findAll', {});
    }
}
