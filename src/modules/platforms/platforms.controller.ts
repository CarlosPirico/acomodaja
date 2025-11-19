import { Controller, Get } from '@nestjs/common';
import { PlatformsService } from './platforms.service';

@Controller('platforms')
export class PlatformsController {
  constructor(private readonly platformsService: PlatformsService) {}

  @Get()
  find() {
    return [
      { name: 'Airbnb' },
      { name: 'Booking' },
      { name: 'Reserva Direta' },
    ]
  }
}
