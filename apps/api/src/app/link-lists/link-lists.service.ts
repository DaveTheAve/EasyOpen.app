import { Injectable } from '@nestjs/common';
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { LinkList } from './entities/link-list.entity';
import { LinkListFollow } from "./entities/link-list-follow.entity";

import { CreateLinkListDto } from './dto/create-link-list.dto';
import { UpdateLinkListDto } from './dto/update-link-list.dto';

@Injectable()
export class LinkListsService {
  constructor(
    @InjectRepository(LinkList)
    private linkListsRepository: Repository<LinkList>,

    @InjectRepository(LinkListFollow)
    private linkListFollowsRepository: Repository<LinkListFollow>
  ) {}

  create(createLinkListDto: CreateLinkListDto) {
    const newLinkList = this.linkListsRepository.create(createLinkListDto);
    return this.linkListsRepository.save(newLinkList);
  }

  findAll() {
    return this.linkListsRepository.find();
  }

  findOne(id: number) {
    return this.linkListsRepository.findOneBy({id: id});
  }

  update(id: number, updateLinkListDto: UpdateLinkListDto) {
    return this.linkListsRepository.update(id, updateLinkListDto);
  }

  remove(id: number) {
    return this.linkListsRepository.delete(id);
  }

  findAllFollows(userId: number) {
    return this.linkListFollowsRepository.findBy({ user: userId });
  }

  follow(extId: string, userId: number) {
    return this.linkListFollowsRepository.create({ extId: extId, user: userId });
  }

  unfollow(extId: string, userId: number) {
    return this.linkListFollowsRepository.delete({ extId: extId, user: userId });
  }
}
