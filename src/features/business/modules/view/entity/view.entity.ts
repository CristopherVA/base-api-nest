import {
  BaseEntity,
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryColumn,
  UpdateDateColumn,
} from 'typeorm';
import { RoleView } from '../../role/entity/role-view.entity';

@Entity('views')
export class View extends BaseEntity {
  @PrimaryColumn()
  id: number;

  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  key: string;

  @Column({ nullable: true })
  url: string;

  @OneToMany(() => RoleView, (roleView) => roleView.view)
  roleViews: RoleView[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
