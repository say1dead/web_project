import { Module } from '@nestjs/common';
import { WeaponBuildsService } from './weapon-builds.service';
import { WeaponBuildsController } from './weapon-builds.controller';
import { WeaponBuildsApiController } from './weapon-builds-api.controller';

@Module({
  controllers: [WeaponBuildsController, WeaponBuildsApiController],
  providers: [WeaponBuildsService],
  exports: [WeaponBuildsService],
})
export class WeaponBuildsModule {}
