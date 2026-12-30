import type { FlavourConfig } from './schema';
import { ultraPeachyKeen } from './variants/ultra-peachy-keen';
import { ultraFantasyRubyRed } from './variants/ultra-fantasy-ruby-red';
import { originalGreen } from './variants/original-green';
import { zeroUltra } from './variants/zero-ultra';
import { blueEdition } from './variants/blue-edition';

export const FLAVOURS: FlavourConfig[] = [
  ultraPeachyKeen,
  ultraFantasyRubyRed,
  originalGreen,
  zeroUltra,
  blueEdition,
];

export const DEFAULT_FLAVOUR_ID = ultraPeachyKeen.id;

const flavourMap = new Map<string, FlavourConfig>(
  FLAVOURS.map((flavour) => [flavour.id, flavour])
);

export function getFlavourById(id: string): FlavourConfig {
  return flavourMap.get(id) ?? ultraPeachyKeen;
}

export function getAdjacentFlavours(id: string): FlavourConfig[] {
  const index = FLAVOURS.findIndex((f) => f.id === id);
  if (index === -1) return [];
  const prev = FLAVOURS[(index - 1 + FLAVOURS.length) % FLAVOURS.length];
  const next = FLAVOURS[(index + 1) % FLAVOURS.length];
  return [prev, next];
}
