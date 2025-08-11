import { Module } from '@nestjs/common';
import { BookController } from './api/book.controller';
import { BookQuery } from './queries/book.query';
import { CreateBook, CreateBookParam } from './actions/create-book';

@Module({
  imports: [
    
  ],
  controllers: [
    BookController
  ],
  providers: [
    BookQuery,
    CreateBook,
    CreateBookParam
  ],
})
export class BookModule {}
