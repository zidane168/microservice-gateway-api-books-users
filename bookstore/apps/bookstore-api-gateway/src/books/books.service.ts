import { Inject, Injectable } from '@nestjs/common'; 
import { ClientProxy } from '@nestjs/microservices';
import { BOOKS_PATTERNS } from 'libs/contracts/books/books.patterns'; 
import { BookDto } from 'libs/contracts/books/book.dto';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

import { map } from 'rxjs';
import { BOOKS_CLIENT } from './dto/constant';

@Injectable()
export class BooksService {
  constructor(@Inject(BOOKS_CLIENT) private booksClient: ClientProxy) {}
  
  // neu truong hop modified cai DTO thì mình lam o day
  private mapBookDto(bookDto: BookDto): BookDto {
    return {
      id: bookDto.id,
      title: bookDto.title, 
    }
  }

  create(createBookDto: CreateBookDto) {
    // return this.booksClient.send(
    //   BOOKS_PATTERNS.CREATE, 
    //   createBookDto
    // )

    return this.booksClient.send<BookDto, CreateBookDto>(
      BOOKS_PATTERNS.CREATE, 
      createBookDto
    ).pipe(map(this.mapBookDto))
  }

  findAll() {
    // return this.booksClient.send<BookDto>(BOOKS_PATTERNS.FIND_ALL, {}).pipe(map(this.mapBookDto))
    console.log ('inside here')
    return this.booksClient.send<BookDto>(BOOKS_PATTERNS.FIND_ALL, {})
  }

  findOne(id: number) {
     console.log ('findOne here')
    return this.booksClient.send<BookDto>(BOOKS_PATTERNS.FIND_ONE, id);
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    return this.booksClient.send<BookDto, {id: number, dto: UpdateBookDto}>(
      BOOKS_PATTERNS.UPDATE, 
      { 
        id, 
        dto: updateBookDto 
      } 
    )
  }

  remove(id: number) {
    return this.booksClient.send<BookDto>(BOOKS_PATTERNS.REMOVE, id)
  }
}
