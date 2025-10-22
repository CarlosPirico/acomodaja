import { Controller, Get, Post, Put, Delete, Param, Body, Query } from '@nestjs/common';
import { RoomTypeService } from './room-type.service';

@Controller('room-type')
export class RoomTypeController {
  constructor(private readonly service: RoomTypeService) {}

  @Get()
  list(@Query() query: any) {
    return this.service.list(query);
  }

  @Get(':id')
  get(@Param('id') id: string) {
    return this.service.get(id);
  }

  @Post()
  create(@Body() dto: any) {
    return this.service.create(dto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
