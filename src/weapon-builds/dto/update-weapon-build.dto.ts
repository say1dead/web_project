import { PartialType } from '@nestjs/mapped-types';
import { CreateWeaponBuildDto } from './create-weapon-build.dto';

export class UpdateWeaponBuildDto extends PartialType(CreateWeaponBuildDto) {}
