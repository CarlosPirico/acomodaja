import { Module } from '@nestjs/common';
import { PlataformsService } from './plataforms.service';
import { PlataformsController } from './plataforms.controller';

@Module({
  controllers: [PlataformsController],
  providers: [PlataformsService],
})
export class PlataformsModule {}
