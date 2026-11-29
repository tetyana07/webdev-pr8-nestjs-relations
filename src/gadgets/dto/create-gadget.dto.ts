import {
  IsArray,
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsUUID,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateGadgetDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  title: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  price: number;

  @IsInt()
  @Min(1)
  @Max(60)
  warrantyMonths: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  cpu: string;

  @IsInt()
  @Min(1)
  ramGb: number;

  @IsOptional()
  @IsBoolean()
  isAvailable?: boolean;

  @IsOptional()
  @IsUUID()
  brandId?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  features?: string[];
}