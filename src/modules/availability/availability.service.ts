import { Injectable } from '@nestjs/common';

@Injectable()
export class AvailabilityService {
  async list(query: any) {
    return { data: [], query };
  }
  async get(id: string) {
    return { id };
  }
  async create(dto: any) {
    return { created: true, dto };
  }
  async update(id: string, dto: any) {
    return { updated: true, id, dto };
  }
  async remove(id: string) {
    return { removed: true, id };
  }
}
