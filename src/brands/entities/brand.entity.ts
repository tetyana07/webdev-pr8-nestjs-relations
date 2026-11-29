import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { GadgetEntity } from '../../gadgets/entities/gadget.entity';

@Entity('brands')
export class BrandEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  name: string;

  @OneToMany(() => GadgetEntity, (gadget) => gadget.brand)
  gadgets: GadgetEntity[];
}