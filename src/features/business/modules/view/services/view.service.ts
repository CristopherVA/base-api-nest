import { Injectable } from '@nestjs/common';
import { FindManyOptions, Repository } from 'typeorm';
import { View } from '../entity/view.entity';
import { InjectRepository } from '@nestjs/typeorm';

export const VIEW_RELATIONS: FindManyOptions<View>['relations'] = {
  roleViews: true,
};

@Injectable()
export class ViewService {
  constructor(
    @InjectRepository(View)
    private readonly viewRepository: Repository<View>,
  ) {}

  async getViews() {
    return this.viewRepository.find({
      relations: VIEW_RELATIONS,
    });
  }

  async getViewById(id: number) {
    return this.viewRepository.findOne({
      where: { id },
      relations: VIEW_RELATIONS,
    });
  }
}
