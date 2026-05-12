import { Controller, Get, Post, Body, Patch, Param, Delete, Render, Redirect } from '@nestjs/common';
import { QuestsService } from './quests.service';
import { CreateQuestDto } from './dto/create-quest.dto';
import { UpdateQuestDto } from './dto/update-quest.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller('quests')
export class QuestsController {
  constructor(private readonly questsService: QuestsService, private readonly prisma: PrismaService,) {}

  @Get()
  @Render('quests')
  async publicList() {
    const quests = await this.questsService.findAll();

    const items = quests.map((quest) => ({
      id: quest.id,
      title: quest.name,
      image: quest.imageUrl || '/images/quests/default.png',
      description: quest.objective,
    }));

    return { title: 'Квесты', items, type: 'quests' };
  }

  @Get('manage')
  @Render('quests/index')
  async adminList() {
    const quests = await this.questsService.findAll();
    return { title: 'Управление квестами', quests };
  }

  @Get('add')
  @Render('quests/add')
  async addForm() {
    const maps = await this.prisma.map.findMany();
    return { title: 'Добавить квест', maps };
  }

  @Post()
  @Redirect('/quests/manage')
  async create(@Body() createQuestDto: CreateQuestDto) {
    await this.questsService.create(createQuestDto);
  }

  @Get(':id')
  @Render('quests/show')
  async findOne(@Param('id') id: string) {
    const quest = await this.questsService.findOne(id);
    return { title: quest.name, quest };
  }

  @Get(':id/edit')
  @Render('quests/edit')
  async editForm(@Param('id') id: string) {
    const quest = await this.questsService.findOne(id);
    const maps = await this.prisma.map.findMany();
    return { title: 'Редактировать квест', quest, maps };
  }

  @Patch(':id')
  @Redirect('/quests/manage')
  async update(@Param('id') id: string, @Body() updateQuestDto: UpdateQuestDto) {
    await this.questsService.update(id, updateQuestDto);
  }

  @Delete(':id')
  @Redirect('/quests/manage')
  async remove(@Param('id') id: string) {
    await this.questsService.remove(id);
  }
}