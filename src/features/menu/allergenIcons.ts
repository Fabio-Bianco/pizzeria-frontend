import type { Icon } from '@tabler/icons-react';
import {
  IconCircleDotted,
  IconDroplet,
  IconEgg,
  IconFish,
  IconFishBone,
  IconFlask,
  IconFlower,
  IconGrain,
  IconLeaf,
  IconMilk,
  IconNut,
  IconPlant,
  IconSeeding,
  IconWheat,
} from '@tabler/icons-react';
import type { AllergenCode } from '../../api/const';

export const ALLERGEN_ICONS: Record<AllergenCode, Icon> = {
  gluten: IconWheat,
  crustaceans: IconFishBone,
  eggs: IconEgg,
  fish: IconFish,
  peanuts: IconNut,
  soy: IconPlant,
  milk: IconMilk,
  nuts: IconGrain,
  celery: IconLeaf,
  mustard: IconCircleDotted,
  sesame: IconSeeding,
  sulphites: IconFlask,
  lupin: IconFlower,
  molluscs: IconDroplet,
};
