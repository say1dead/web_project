import { Module } from '@nestjs/common';
import { MapsService } from './maps.service';
import { MapsController } from './maps.controller';
import { MapsApiController } from './maps-api.controller';

@Module({
  controllers: [MapsController, MapsApiController],
  providers: [MapsService],
  exports: [MapsService],
})
export class MapsModule {}
