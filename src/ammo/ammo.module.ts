import { Module } from '@nestjs/common';
import { AmmoService } from './ammo.service';
import { AmmoController } from './ammo.controller';
import { AmmoApiController } from './ammo-api.controller';

@Module({
  controllers: [AmmoController, AmmoApiController],
  providers: [AmmoService],
  exports: [AmmoService],
})
export class AmmoModule {}
