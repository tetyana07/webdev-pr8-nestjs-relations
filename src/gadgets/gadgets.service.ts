import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { GadgetEntity } from './entities/gadget.entity';
import { FeatureEntity } from './entities/feature.entity';
import { BrandEntity } from '../brands/entities/brand.entity';
import { CreateGadgetDto } from './dto/create-gadget.dto';
import { UpdateGadgetDto } from './dto/update-gadget.dto';
import { PaginationQueryDto } from './dto/pagination-query.dto';

@Injectable()
export class GadgetsService {
  constructor(
    @InjectRepository(GadgetEntity)
    private readonly gadgetRepo: Repository<GadgetEntity>,
    @InjectRepository(BrandEntity)
    private readonly brandRepo: Repository<BrandEntity>,
    @InjectRepository(FeatureEntity)
    private readonly featureRepo: Repository<FeatureEntity>,
  ) {}

  async create(dto: CreateGadgetDto): Promise<GadgetEntity> {
    const { brandId, features, ...data } = dto;
    const gadget = this.gadgetRepo.create(data);
    if (brandId) {
      gadget.brand = await this.findBrand(brandId);
    }
    if (features) {
      gadget.features = await this.prepareFeatures(features);
    }
    return await this.gadgetRepo.save(gadget);
  }

  private async prepareFeatures(names: string[]): Promise<FeatureEntity[]> {
    const result: FeatureEntity[] = [];
    for (const name of names) {
      const existing = await this.featureRepo.findOneBy({ name });
      result.push(existing ?? this.featureRepo.create({ name }));
    }
    return result;
  }

  private async findBrand(id: string): Promise<BrandEntity> {
    const brand = await this.brandRepo.findOneBy({ id });
    if (!brand) {
      throw new NotFoundException(`Бренд ${id} не знайдено`);
    }
    return brand;
  }

  async findAll(query: PaginationQueryDto) {
    const {
      page = 1,
      limit = 10,
      search,
      sortBy = 'createdAt',
      order = 'DESC',
      feature,
    } = query;

    if (feature) {
      return await this.findByFeature(feature);
    }

    const skip = (page - 1) * limit;

    const [items, total] = await this.gadgetRepo.findAndCount({
      where: search ? { title: ILike(`%${search}%`) } : {},
      relations: { brand: true, features: true },
      order: { [sortBy]: order },
      skip,
      take: limit,
    });

    return {
      data: items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findByFeature(feature: string): Promise<GadgetEntity[]> {
    return await this.gadgetRepo
      .createQueryBuilder('gadget')
      .innerJoinAndSelect('gadget.features', 'feature')
      .leftJoinAndSelect('gadget.brand', 'brand')
      .where('feature.name = :feature', { feature })
      .getMany();
  }

  async findOne(id: string): Promise<GadgetEntity> {
    const gadget = await this.gadgetRepo.findOne({
      where: { id },
      relations: { brand: true, features: true },
    });
    if (!gadget) {
      throw new NotFoundException(`Сутність з ID ${id} не знайдена`);
    }
    return gadget;
  }

  async update(id: string, dto: UpdateGadgetDto): Promise<GadgetEntity> {
    const gadget = await this.findOne(id);
    const { brandId, ...data } = dto;
    Object.assign(gadget, data);
    if (brandId) {
      gadget.brand = await this.findBrand(brandId);
    }
    return await this.gadgetRepo.save(gadget);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.gadgetRepo.softDelete(id);
  }

  async restore(id: string) {
    const result = await this.gadgetRepo.restore(id);
    if (!result.affected) {
      throw new NotFoundException(`Сутність з ID ${id} не знайдена`);
    }
    return { message: 'Сутність успішно відновлена' };
  }
}