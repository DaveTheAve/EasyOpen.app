import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  Unique, BeforeInsert
} from 'typeorm';
import { Exclude } from 'class-transformer';

import { User } from '../../users/entities/user.entity';
import { LinkList } from "./link-list.entity";
import {randomUUID} from "crypto";

@Entity({ name: 'link_list_follows' })
@Unique(["user", "linkList"]) // Composite unique constraint
export class LinkListFollow {
  @Exclude()
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, readonly: true })
  extId: string;

  @ManyToOne(type => LinkList, linkList => linkList.id)
  linkList: number;

  @ManyToOne(type => User, user => user.id)
  user: number;

  //@Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" }) // @ToDo: Not supported by sqlite
  @Column({ readonly: true, default: () => "CURRENT_TIMESTAMP" })
  created: number;

  @BeforeInsert()
  setExtId() {
    this.extId = randomUUID().substring(0, 8);
  }
}
