import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToMany,
  BeforeInsert,
  BeforeUpdate
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { randomUUID } from "crypto";

import { User } from '../../users/entities/user.entity';
import { LinkListLink } from "./link-list-link.entity";
import { LinkListFollow } from "./link-list-follow.entity";

@Entity({ name: 'link_lists' })
export class LinkList {
  @Exclude()
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true }) //, readonly: true })
  extId: string;

  @ManyToOne(type => User, user => user.id)
  user: User;

  @Column()
  title: string;

  @Column( { nullable: true } )
  description: string;

  @Column( { nullable: true } )
  password: string;

  //@Column({ type: "timestamp", nullable: true }) // @ToDo: Not supported by sqlite
  @Column( { nullable: true } )
  expires: number;

  @Column({ default: false })
  isPublic: boolean;

  @Column({ default: 0 })
  views: number;

  @OneToMany(type => LinkListLink, linkListLink => linkListLink.list)
  links: LinkListLink[];

  @OneToMany(type => LinkListFollow, linkListFollow => linkListFollow.linkList)
  follows: LinkListFollow[];

  @Column({ default: true })
  isActive: boolean;

  //@Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" }) // @ToDo: Not supported by sqlite
  @Column({ readonly: true, default: () => "CURRENT_TIMESTAMP" })
  created: number;

  //@Column({ type: "timestamp", nullable: true }) // @ToDo: Not supported by sqlite
  @Column( { nullable: true } )
  lastUpdated: number;

  @BeforeInsert()
  setExtId() {
    this.extId = randomUUID().substring(0, 8);
  }

  @BeforeUpdate()
  setLastUpdated() {
    this.lastUpdated = Math.round(+new Date() / 1000);
  }
}
