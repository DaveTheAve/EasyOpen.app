import { Entity, Column, PrimaryGeneratedColumn, OneToMany, BeforeInsert } from 'typeorm';
import { Exclude } from 'class-transformer';
import { randomUUID } from "crypto";

import { LinkList } from '../../link-lists/entities/link-list.entity';

@Entity({ name: 'users' })
export class User {
  @Exclude()
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, readonly: true })
  extId: string;

  @Column({ unique: true, readonly: true })
  username: string;

  @Exclude()
  @Column()
  password: string;

  @Column({ unique: true })
  email: string;

  @Exclude()
  @Column( { nullable: true } )
  resetToken: string;

  @Exclude()
  @Column({ default: true })
  isActive: boolean;

  @OneToMany(type => LinkList, linkList => linkList.user)
  linkLists: LinkList[];

  //@Column({ readonly: true, type: "timestamp", default: () => "CURRENT_TIMESTAMP" }) // @ToDo: Not supported by sqlite
  @Column({ readonly: true, default: () => "CURRENT_TIMESTAMP" })
  created: number;

  @BeforeInsert()
  setExtId() {
    this.extId = randomUUID().substring(0, 8);
  }
}
