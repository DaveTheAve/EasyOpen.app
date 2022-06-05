import { Module } from '@nestjs/common';
import { TypeOrmModule } from "@nestjs/typeorm";

import { LinkList } from './entities/link-list.entity';
import { LinkListFollow } from "./entities/link-list-follow.entity";

import { LinkListsService } from './link-lists.service';
import { LinkListsController } from './link-lists.controller';

@Module({
  imports: [TypeOrmModule.forFeature([LinkList, LinkListFollow])],
  controllers: [LinkListsController],
  providers: [LinkListsService]
})
export class LinkListsModule {}
