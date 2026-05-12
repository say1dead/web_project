import { Module } from '@nestjs/common';
import { WeaponsService } from './weapons.service';
import { WeaponsController } from './weapons.controller';
import { WeaponsApiController } from './weapons-api.controller';

@Module({
  controllers: [WeaponsController, WeaponsApiController],
  providers: [WeaponsService],
  exports: [WeaponsService],
})
export class WeaponsModule {}
