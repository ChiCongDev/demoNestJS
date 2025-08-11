import { Body, Controller, Delete, Get, Post, Put } from "@nestjs/common";
import { BookQuery } from "../queries/book.query";
import { CreateBook, CreateBookParam } from "../actions/create-book";

@Controller('books')
export class BookController {
    constructor(
        private readonly books: BookQuery,
        private readonly createBook: CreateBook,
    ) { }

    @Get()
    async index() {
        return await this.books.findAll();
    }

    @Post()
    async store(@Body() body: CreateBookParam) {
        return await this.createBook.execute(body)
    }

    @Put()
    async update() {
        return 'update book'
    }

    @Delete()
    async destroy() {
        return 'delete book'
    }
}