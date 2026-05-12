import { Module } from '@nestjs/common';
import { QuestsService } from './quests.service';
import { QuestsController } from './quests.controller';
import { QuestsApiController } from './quests-api.controller';

@Module({
  controllers: [QuestsController, QuestsApiController],
  providers: [QuestsService],
  exports: [QuestsService],
})
export class QuestsModule {}
