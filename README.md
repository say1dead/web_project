![ER-диаграмма](prisma/ERD.svg)
## Описание доменной модели

Проект представляет собой базу данных для игрового сообщества игры Escape From tarkov, содержащую информацию об оружии, патронах, заданиях, картах и пользовательских сборках. Модель данных включает 7 основных сущностей, связанных между собой.

### Список сущностей

#### 1. **User** (Пользователь)
Хранит информацию о зарегистрированных пользователях системы.
- `id` - уникальный идентификатор (UUID, генерируется автоматически)
- `email` - электронная почта (уникальное поле)
- `passwordHash` - хеш пароля (может быть null, если используется OAuth)
- `name` - отображаемое имя пользователя
- `avatarUrl` - ссылка на аватар
- `role` - роль в системе (по умолчанию `"user"`)
- `news` - новости пользователя (админа сайта)
- `createdAt` - дата и время регистрации
- `updatedAt` - дата последнего обновления профиля

**Связи:** один пользователь может создавать множество сборок оружия (`WeaponBuild`).

---

#### 2. **Map** (Карта)
Представляет игровую карту, на которой выполняются задания.
- `id` - UUID
- `name` - название карты (уникальное)
- `description` - текстовое описание (может быть пустым)
- `imageUrl` - ссылка на изображение карты
- `createdAt`, `updatedAt` - временные метки

**Связи:** одна карта может быть связана с несколькими заданиями (`Quest`).

---

#### 3. **Ammo** (Патроны)
Содержит характеристики различных типов боеприпасов.
- `id` - UUID
- `caliber` - калибр патрона
- `name` - название патрона
- `damage` - базовый урон
- `penetration` - бронепробитие
- `armorDamage` - урон по броне
- `accuracy` - точность (может быть null)
- `recoil` - отдача (может быть null)
- `initialSpeed` - начальная скорость пули (может быть null)
- `createdAt`, `updatedAt`

**Ограничения:** пара `(caliber, name)` должна быть уникальной.

---

#### 4. **Weapon** (Оружие)
Базовое оружие, доступное в игре.
- `id` - UUID
- `name` - название оружия (уникальное)
- `type` - тип оружия (например, "штурмовая винтовка", "пистолет")
- `caliber` - используемый калибр
- `imageUrl` - ссылка на изображение
- `createdAt`, `updatedAt`

**Связи:** одно оружие может иметь множество пользовательских сборок (`WeaponBuild`).

---

#### 5. **WeaponBuild** (Сборка оружия)
Пользовательская конфигурация оружия с набором характеристик.
- `id` - UUID
- `name` - название сборки
- `description` - описание (может быть пустым)
- `ergonomics` - эргономика (целое число, может быть null)
- `recoil` - отдача (целое число, может быть null)
- `sightingRange` - прицельная дальность (целое число, может быть null)
- `muzzleVelocity` - дульная энергия (целое число, может быть null)
- `partsJson` - JSON-объект с детальным описанием компонентов сборки
- `weaponId` - ссылка на базовое оружие (`Weapon`)
- `authorId` - ссылка на автора сборки (`User`)
- `createdAt`, `updatedAt`

**Связи:** каждая сборка принадлежит ровно одному оружию и одному пользователю.

---

#### 6. **Quest** (Задание)
Информация о задании, выдаваемом торговцем на определённой карте.
- `id` - UUID
- `trader` - имя торговца (например, "Прапор", "Лыжник")
- `name` - название задания
- `objective` - цель задания
- `requirements` - требования для выполнения (может быть null)
- `rewards` - награды (текстовое описание)
- `mapId` - ссылка на карту (`Map`), может быть null, если задание не привязано к карте
- `createdAt`, `updatedAt`

**Ограничения:** пара `(trader, name)` должна быть уникальной.

**Связи:** задание может быть связано с одной картой (или не иметь карты).

---

#### 7. **News** (Новости)
Новостные записи для отображения на сайте.
- `id` - UUID
- `title` - заголовок новости
- `content` - содержимое
- `imageUrl` - ссылка на изображение (может быть null)
- `publishedAt` - дата публикации (может быть null для черновиков)
- `authorId` - id создателя новости
- `createdAt`, `updatedAt`

---
<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).





