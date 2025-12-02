import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Room } from './entities/room.entity';
import { CreateRoomDto } from './dto/create-room.dto';
import { Property } from '../property/entities/property.entity';

@Injectable()
export class RoomService {
  constructor(
    @InjectRepository(Room)
    private readonly roomRepository: Repository<Room>,
    @InjectRepository(Property)
    private readonly propertyRepository: Repository<Property>,
  ) {}

  async create(createRoomDto: CreateRoomDto): Promise<Room> {
    const property = await this.propertyRepository.findOne({
      where: { id: createRoomDto.propertyId },
    });

    if (!property) {
      throw new NotFoundException(
        `Propriedade com ID ${createRoomDto.propertyId} não encontrada`
      );
    }

    const room = this.roomRepository.create({ ...createRoomDto, active: true });
    return await this.roomRepository.save(room);
  }

  async findAll(): Promise<Room[]> {
    return await this.roomRepository.find({
      relations: ['property'],
      order: { name: 'ASC' },
    });
  }

  async findByProperty(propertyId: number): Promise<Room[]> {
    return await this.roomRepository.find({
      where: { propertyId },
      order: { roomNumber: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Room> {
    const room = await this.roomRepository.findOne({
      where: { id },
      relations: ['property', 'bookings'],
    });

    if (!room) {
      throw new NotFoundException(`Quarto com ID ${id} não encontrado`);
    }

    return room;
  }

  async update(id: number, updateData: Partial<CreateRoomDto>): Promise<Room> {
    const room = await this.findOne(id);

    if (updateData.propertyId && updateData.propertyId !== room.propertyId) {
      const property = await this.propertyRepository.findOne({
        where: { id: updateData.propertyId },
      });

      if (!property) {
        throw new NotFoundException(
          `Propriedade com ID ${updateData.propertyId} não encontrada`
        );
      }
    }

    Object.assign(room, updateData);
    return await this.roomRepository.save(room);
  }

  async remove(id: number): Promise<void> {
    const room = await this.findOne(id);
    await this.roomRepository.remove(room);
  }
}
