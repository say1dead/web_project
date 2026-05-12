import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { MapsModule } from './maps/maps.module';
import { AmmoModule } from './ammo/ammo.module';
import { WeaponsModule } from './weapons/weapons.module';
import { WeaponBuildsModule } from './weapon-builds/weapon-builds.module';
import { QuestsModule } from './quests/quests.module';
import { NewsModule } from './news/news.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    UsersModule,
    MapsModule,
    AmmoModule,
    WeaponsModule,
    WeaponBuildsModule,
    QuestsModule,
    NewsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
