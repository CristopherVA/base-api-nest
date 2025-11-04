import {
  BaseEntity,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Role } from './role.entity';
import { View } from '../../view/entity/view.entity';

@Entity('role_views')
export class RoleView extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false })
  roleId: number;

  @JoinColumn()
  @ManyToOne(() => Role, (role) => role.roleViews, { onDelete: 'CASCADE' })
  role: Role;

  @Column({ nullable: false })
  viewId: number;

  @JoinColumn()
  @ManyToOne(() => View, (view) => view.roleViews, { onDelete: 'CASCADE' })
  view: View;

  @Column({ default: false })
  canView: boolean;

  @Column({ default: false })
  canEdit: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
