import { Module } from '@nestjs/common';
import { TypeOrmModule } from "@nestjs/typeorm";

import { User } from './users/entities/user.entity';
import { LinkList } from "./link-lists/entities/link-list.entity";
import { LinkListLink } from "./link-lists/entities/link-list-link.entity";
import { LinkListFollow } from "./link-lists/entities/link-list-follow.entity";

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { LinkListsModule } from './link-lists/link-lists.module';

@Module({
  imports: [
    // { provider: 'sqlite', url: 'file:./app.db' },

    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: './app.db',
      entities: [User, LinkList, LinkListLink, LinkListFollow],
      // entities: [__dirname + '/../**/*.entity.ts'],
      synchronize: true,
    }),
    UsersModule,
    LinkListsModule
  ],
  controllers: [
    AppController
  ],
  providers: [AppService],
})
export class AppModule {}
