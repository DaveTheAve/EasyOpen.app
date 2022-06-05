import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  ClassSerializerInterceptor
} from '@nestjs/common';

import { LinkListsService } from './link-lists.service';
import { CreateLinkListDto } from './dto/create-link-list.dto';
import { UpdateLinkListDto } from './dto/update-link-list.dto';
import {ApiTags} from "@nestjs/swagger";

@Controller('link-lists')
@ApiTags('link-lists')
@UseInterceptors(ClassSerializerInterceptor)
export class LinkListsController {
  constructor(private readonly linkListsService: LinkListsService) {}

  @Post()
  create(@Body() createLinkListDto: CreateLinkListDto) {
    return this.linkListsService.create(createLinkListDto);
  }

  @Get()
  findAll() {
    return this.linkListsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.linkListsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateLinkListDto: UpdateLinkListDto) {
    return this.linkListsService.update(+id, updateLinkListDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.linkListsService.remove(+id);
  }

  @Get('following')
  following() {
    let userId: number = 1; // @ToDo: Get userId from token

    return this.linkListsService.findAllFollows(userId);
  }

  @Post(':id/follow')
  follow(@Param('id') id: string) {
    let userId: number = 1; // @ToDo: Get userId from token

    return this.linkListsService.follow(id, userId);
  }

  @Delete(':id/unfollow')
  unfollow(@Param('id') id: string) {
    let userId: number = 1; // @ToDo: Get userId from token

    return this.linkListsService.unfollow(id, userId);
  }
}
