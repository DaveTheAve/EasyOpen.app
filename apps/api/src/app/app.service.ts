import { Injectable } from '@nestjs/common';
import { Message } from '@easy-open/api-interfaces';

@Injectable()
export class AppService {
  getData(): Message {
    return { message: 'Welcome to api!' };
  }
}
