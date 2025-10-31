import { Controller, Get, UseGuards } from '@nestjs/common';
import { ViewService } from '../services/view.service';
import { AuthGuard } from '../../../../auth/guard/auth.guard';

@UseGuards(AuthGuard)
@Controller('view')
export class ViewController {
  constructor(readonly viewService: ViewService) {}

  @Get()
  async getViews() {
    return this.viewService.getViews();
  }
}
