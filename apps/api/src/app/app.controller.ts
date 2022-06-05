import {ClassSerializerInterceptor, Controller, Get, UseInterceptors} from '@nestjs/common';

import { Message } from '@easy-open/api-interfaces';

import { AppService } from './app.service';
import {ApiTags} from "@nestjs/swagger";

@Controller()
@ApiTags('root')
@UseInterceptors(ClassSerializerInterceptor)
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('')
  getRoot(): Message {
    return this.appService.getData();
  }

  @Get('hello')
  getData(): Message {
    return this.appService.getData();
  }
}
