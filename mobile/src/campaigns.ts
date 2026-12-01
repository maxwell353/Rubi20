import type { Creature } from './bestiary';
import type { Resource } from './sheet';
import { signed } from './skills';

export type CampaignDocument = { id: string; name: string; file: string; kind: 'map' | 'book' | 'material' };
export type CampaignNpc = { id: string; name: string; description: string; creature?: Creature };
export type CampaignNote = { id: string; text: string };
export type CampaignIdentity = { id: string; name: string; detail: string; description: string; photo?: string };
export type CampaignAdventure = { hook: string; scenes: string; travel: string; consequences: string };
export type CampaignLoot = { id: string; kind: 'magic' | 'superior' | 'rewards'; title: string; details: string[] };
export type EncounterUnit = { id: string; creature: Creature; hp: Resource; mp: Resource };
export type Campaign = CampaignIdentity & {
  monsters: Creature[]; npcs: CampaignNpc[]; documents: CampaignDocument[];
  notes: CampaignNote[]; encounter: EncounterUnit[];
  adventure?: CampaignAdventure;
  loot?: CampaignLoot[];
};

export const campaignKey = 'rubi20.campaigns.v1';
export const campaignFavoritesKey = 'rubi20.campaigns.favorites.v1';
export const documentLabels = { map: 'Mapa', book: 'Livro', material: 'Material' } as const;

export function campaignId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function createCampaign(identity: CampaignIdentity): Campaign {
  return { ...identity, monsters: [], npcs: [], documents: [], notes: [], encounter: [] };
}

export function readCampaigns(raw: string | null): Campaign[] {
  const list: unknown = raw === null ? [] : JSON.parse(raw);
  if (!Array.isArray(list)) throw new Error('Formato de campanhas inválido');
  return list.map(item => {
    if (!item || typeof item.id !== 'string' || typeof item.name !== 'string') throw new Error('Campanha inválida');
    const campaign = { ...createCampaign({ id: item.id, name: item.name, detail: '', description: '' }), ...item };
    for (const key of ['monsters', 'npcs', 'documents', 'notes', 'encounter'] as const) {
      if (!Array.isArray(campaign[key])) throw new Error('Dados de campanha inválidos');
    }
    return campaign;
  });
}

export function copyCampaign(source: Campaign, id: string): Campaign {
  return { ...source, id, name: `${source.name} (cópia)`, encounter: [] };
}

export function encounterUnit(creature: Creature, id: string): EncounterUnit {
  const mana = creature.mana ?? 0;
  return { id, creature, hp: { current: creature.hp, max: creature.hp }, mp: { current: mana, max: mana } };
}

export function uniqueById<T extends { id: string }>(items: T[]) {
  return [...new Map(items.map(item => [item.id, item])).values()];
}

export function encounterAttackRolls(creature: Creature, index: number) {
  const attack = creature.attackDetails?.[index];
  if (attack) return {
    test: `1d20${signed(attack.bonus)}`,
    damage: `${attack.dice}${attack.damageBonus ? signed(attack.damageBonus) : ''}${attack.extra.map(item => `+${item.dice}`).join('')}`,
  };
  // Earlier Bestiário records stored the attack as display text.
  const match = /([+-]\d{1,4})\s*\(\s*(\d{1,3}d\d{1,3}(?:[+-]\d{1,4})?)(?=\s|[);,])/i.exec(creature.attacks[index] ?? '');
  return match ? { test: `1d20${match[1]}`, damage: match[2] } : undefined;
}
