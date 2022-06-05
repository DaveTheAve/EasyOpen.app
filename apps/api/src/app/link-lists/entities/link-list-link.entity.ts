import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, BeforeInsert } from 'typeorm';
import { Exclude } from 'class-transformer';
import { randomUUID } from "crypto";

import { LinkList } from "./link-list.entity";

@Entity({ name: 'link_list_links' })
export class LinkListLink {
  @Exclude()
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, readonly: true })
  extId: string;

  @ManyToOne(type => LinkList, linklist => linklist.id)
  list: LinkList;

  @Column()
  url: string;

  @Column({ default: 0 })
  clicked: number;

  @Column({ default: true })
  isActive: boolean;

  //@Column({ readonly: true, type: "timestamp", default: () => "CURRENT_TIMESTAMP" }) // @ToDo: Not supported by sqlite
  @Column({ readonly: true, default: () => "CURRENT_TIMESTAMP" })
  created: number;

  @BeforeInsert()
  setExtId() {
    this.extId = randomUUID().substring(0, 8);

    console.debug("LinkListLink.setExtId()", this.extId);
  }
}
