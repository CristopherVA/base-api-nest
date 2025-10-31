import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { View } from '../entity/view.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ViewService {
  constructor(
    @InjectRepository(View)
    private readonly viewRepository: Repository<View>,
  ) {}

  async getViews() {
    return this.viewRepository.find();
  }
}
