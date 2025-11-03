import { Controller, Get, Logger } from '@nestjs/common';
import { BookstoreApiGatewayService } from './bookstore-api-gateway.service';
import { CorrelationId } from './decorators/Correlation';

@Controller()
export class BookstoreApiGatewayController {
  constructor( 
    private readonly bookstoreApiGatewayService: BookstoreApiGatewayService) {}

  private logger:Logger = new Logger(BookstoreApiGatewayController.name);

  @Get()
  getHello(): string {
    return this.bookstoreApiGatewayService.getHello();
  }

  @Get('/:id')
  getParam(@CorrelationId() id: string): string {
      this.logger.debug({ id: id})
      return id
  }
}
