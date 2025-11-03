import { Injectable } from '@nestjs/common'; 
import { BookDto } from 'libs/contracts/books/book.dto';
import { CreateBookDto } from 'libs/contracts/books/create-book.dto';
import { UpdateBookDto } from 'libs/contracts/books/update-book.dto';

@Injectable()
export class BooksService {

  private books: BookDto[] = [
    {
      id: 1, 
      title: "The secret of Good Habits",
      author: "Vi Ly Huu",
      rating: 3.9
    },
    {
      id: 2, 
      title: "1% Improve everyday will make you different",
      author: "Vi Ly Huu",
      rating: 3.9
    }
  ]


  create(createBookDto: CreateBookDto) {
    const newBook: BookDto = {
      ...createBookDto,
      id: this.books.length + 1
    }
    
    this.books.push(newBook)
    return newBook
  }

  findAll() {
    return this.books
  }

  findOne(id: number) {
    return `This action returns a #${id} book`;
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    return `This action updates a #${id} book`;
  }

  remove(id: number) {
    return `This action removes a #${id} book`;
  }
}
