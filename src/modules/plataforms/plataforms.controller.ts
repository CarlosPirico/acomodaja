import { Controller, Get } from '@nestjs/common';
import { PlataformsService } from './plataforms.service';

@Controller('platforms')
export class PlataformsController {
  constructor(private readonly plataformsService: PlataformsService) {}

  @Get()
  find() {
    return [
      { name: 'Airbnb' },
      { name: 'Booking' },
      { name: 'Hoteis' },
    ]
  }
}
