import { Module } from '@nestjs/common';
import { BooksService } from './books.service';
import { BooksController } from './books.controller';
import { ClientProxyFactory, ClientsModule, Transport } from '@nestjs/microservices';
import { BOOKS_CLIENT } from './dto/constant';
import { ClientConfigModule } from '../client-config/client-config.module';
import { ConfigService } from '@nestjs/config';
import { ClientConfigService } from '../client-config/client-config.service';

// @Module({
//   controllers: [BooksController],
//   providers: [BooksService],
// })
// export class BooksModule {}


// @Module({
//   imports: [
//     ClientsModule.register([
//       {
//         name: BOOKS_CLIENT,
//         transport: Transport.TCP,
//         options: { 
//           port: 3002
//         }
//       }
//     ])
//   ],
//   controllers: [BooksController],
//   providers: [BooksService]
// })

// export class BooksModule {}





@Module({
  imports: [ ClientConfigModule],
  controllers: [BooksController],
  providers: [
    BooksService,
    {
      provide: BOOKS_CLIENT, 
      useFactory: (ConfigService: ClientConfigService) => {
        const ClientOptions = ConfigService.booksClientOptions
        return ClientProxyFactory.create(ClientOptions)
      },
      inject: [ClientConfigService]
    }
  ]
})

export class BooksModule {}