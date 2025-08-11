import { Controller, Get, Body, Post } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  async index() {
    return 'Running ...'
  }
}
