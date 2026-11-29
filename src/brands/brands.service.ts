import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BrandEntity } from './entities/brand.entity';
import { CreateBrandDto } from './dto/create-brand.dto';

@Injectable()
export class BrandsService {
  constructor(
    @InjectRepository(BrandEntity)
    private readonly brandRepo: Repository<BrandEntity>,
  ) {}

  async create(dto: CreateBrandDto): Promise<BrandEntity> {
    const brand = this.brandRepo.create(dto);
    return await this.brandRepo.save(brand);
  }

  async findAll(): Promise<BrandEntity[]> {
    return await this.brandRepo.find({ relations: { gadgets: true } });
  }
}