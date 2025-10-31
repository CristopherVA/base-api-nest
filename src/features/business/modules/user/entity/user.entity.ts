import {
  BaseEntity,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  OneToMany,
  PrimaryGeneratedColumn,
  Relation,
  UpdateDateColumn,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import bcrypt from 'bcrypt';
import { Role as RoleEntity } from '../../role/entity/role.entity';

@Entity('users')
export class User extends BaseEntity {
  @PrimaryGeneratedColumn()
  id?: number;

  @Index()
  @Column({ nullable: true })
  username: string;

  @Column({ nullable: true })
  firstName: string;

  @Column({ nullable: true })
  lastName: string;

  @Column({ nullable: true })
  fullName: string;

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  identification: string;

  @Index()
  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  password: string;

  @Column({ nullable: true })
  birthday?: Date;

  @Column({ nullable: true, type: 'text' })
  profilePictureId: string;

  @Column({ nullable: true })
  roleId: number;

  @JoinColumn()
  @OneToMany(() => RoleEntity, (role) => role.id)
  role: Relation<RoleEntity[]>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Exclude()
  @Column({ nullable: true })
  sessionToken: string;

  async validatePassword(password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password || '');
  }

  async hashPassword() {
    this.password = await bcrypt.hash(this.password, await bcrypt.genSalt());
  }
}
