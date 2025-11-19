import { Controller, Get, Post, Put, Delete, Param, Body, Query } from '@nestjs/common';
import { TaxService } from './tax.service';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()

@Controller('tax')
export class TaxController {
  constructor(private readonly service: TaxService) {}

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
