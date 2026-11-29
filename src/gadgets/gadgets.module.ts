import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GadgetsController } from './gadgets.controller';
import { GadgetsService } from './gadgets.service';
import { GadgetEntity } from './entities/gadget.entity';
import { FeatureEntity } from './entities/feature.entity';
import { BrandEntity } from '../brands/entities/brand.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([GadgetEntity, BrandEntity, FeatureEntity]),
  ],
  controllers: [GadgetsController],
  providers: [GadgetsService],
})
export class GadgetsModule {}