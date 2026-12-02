import { bestiary } from './bestiary';
import type { Creature, ThreatPower } from './bestiary';
import type { Resource } from './sheet';
import { criticalDamage, criticalProfile } from './sheet';
import { signed } from './skills';

export type CampaignDocument = {
  id: string; name: string; file: string; kind: 'map' | 'book' | 'material';
  pages?: [number, number?]; sourceFile?: string;
};
export type CampaignNpc = {
  id: string; name: string; description: string; creature?: Creature;
  pages?: [number, number?]; sourceFile?: string;
};
export type CampaignNote = { id: string; text: string };
export type CampaignIdentity = { id: string; name: string; detail: string; description: string; photo?: string };
export type CampaignAdventure = { hook: string; scenes: string; travel: string; consequences: string };
export type CampaignLoot = { id: string; kind: 'magic' | 'superior' | 'rewards'; title: string; details: string[] };
export type EncounterUnit = {
  id: string; creature: Creature; hp: Resource; mp: Resource;
  recentActions?: string[];
};
export type CombatHistoryEntry = { id: string; text: string; at?: number };
export type Campaign = CampaignIdentity & {
  monsters: Creature[]; npcs: CampaignNpc[]; documents: CampaignDocument[];
  notes: CampaignNote[]; encounter: EncounterUnit[];
  adventure?: CampaignAdventure;
  loot?: CampaignLoot[];
  modelId?: string;
  completedChapters?: string[];
  combatHistory?: CombatHistoryEntry[];
};

export const campaignKey = 'rubi20.campaigns.v1';
export const campaignFavoritesKey = 'rubi20.campaigns.favorites.v1';
export const documentLabels = { map: 'Mapa', book: 'Livro', material: 'Material' } as const;
const catalogCreatures = new Map(bestiary.map(creature => [creature.id, creature]));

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
    const campaign: Campaign = { ...createCampaign({ id: item.id, name: item.name, detail: '', description: '' }), ...item };
    for (const key of ['monsters', 'npcs', 'documents', 'notes', 'encounter'] as const) {
      if (!Array.isArray(campaign[key])) throw new Error('Dados de campanha inválidos');
    }
    const monsters = (campaign.monsters as (Creature | string)[]).map(creature =>
      typeof creature === 'string' ? catalogCreatures.get(creature) : creature);
    return { ...campaign, monsters: monsters.filter((creature): creature is Creature => !!creature) };
  });
}

export function serializeCampaigns(campaigns: Campaign[]) {
  return JSON.stringify(campaigns.map(campaign => campaign.modelId ? {
    ...campaign,
    monsters: campaign.monsters.map(creature => catalogCreatures.get(creature.id) === creature ? creature.id : creature),
  } : campaign));
}

export function copyCampaign(source: Campaign, id: string): Campaign {
  return { ...source, id, name: `${source.name} (cópia)`, encounter: [], combatHistory: [],
    ...(source.modelId ? { completedChapters: [] } : {}) };
}

export function encounterUnit(creature: Creature, id: string): EncounterUnit {
  const mana = creature.mana ?? 0;
  return { id, creature, hp: { current: creature.hp, max: creature.hp }, mp: { current: mana, max: mana } };
}

export function encounterEquipment(creature: Creature) {
  return [...new Set((creature.equipment?.match(/(?:[^,()]|\([^()]*\))+/g) ?? [])
    .map(item => item.trim().replace(/[.;]$/, '')).filter(Boolean))];
}

export function isWeaponReference(power: ThreatPower) {
  return /^a principal arma\b/i.test(power.effect) ||
    (/^arma (?:exótica|simples|marcial|de fogo)\b/i.test(power.name) && /\bdano\b|\bcrítico\b/i.test(power.effect));
}

export function encounterPowerRules(power: ThreatPower) {
  const printed = /\((Padrão|Movimento|Completa|Livre|Reação)(?:,\s*([^)]*))?\)/i.exec(power.name);
  const action = power.action ?? printed?.[1];
  const fixedMana = /^(\d+)\s*PM$/i.exec(printed?.[2] ?? '');
  const mana = power.mana ?? (fixedMana ? Number(fixedMana[1]) : undefined);
  const modifiesRoll = /\b(?:rola(?:r)? (?:novamente|dois dados|três dados|um dado adicional)|rerrola|escolhe[r]? o (?:melhor|pior) resultado|(?:aumenta|diminui|reduz) (?:o|os) dados?|(?:aumenta|diminui|reduz) o dano em (?:\d+|um|dois|três) passos?|(?:recebe|sofre|soma) [^.!?]{0,75}(?:em testes|nas? rolagens|no teste|na rolagem)|(?:dado|dados) (?:extra|extras|adicional|adicionais)|(?:causa|acrescenta) mais \d+d\d+)\b/i.test(power.effect);
  const conditional = modifiesRoll && /\b(?:sempre que|quando|se (?:o|a|um|uma|estiver|acertar)|apenas se|só pode|uma vez por|recarga|enquanto|desde que)\b/i.test(power.effect);
  const consultOnly = action === 'Passiva' || isWeaponReference(power) ||
    (!action && mana === undefined && !conditional);
  return { action, mana, modifiesRoll, conditional, consultOnly };
}

export function recordEncounterAction(unit: EncounterUnit, text: string): EncounterUnit {
  return { ...unit, recentActions: [text, ...(unit.recentActions ?? [])].slice(0, 8) };
}

export function campaignCombatHistory(campaign: Campaign): CombatHistoryEntry[] {
  return campaign.combatHistory ?? campaign.encounter.flatMap(unit =>
    (unit.recentActions ?? []).map((text, index) => ({ id: `${unit.id}:previous:${index}`, text: `${unit.creature.name} · ${text}` })));
}

export function recordCampaignCombatChanges(previous: Campaign, next: Campaign): Campaign {
  if (previous.encounter === next.encounter) return next;
  const before = new Map(previous.encounter.map(unit => [unit.id, unit]));
  const after = new Set(next.encounter.map(unit => unit.id));
  const messages = previous.encounter.filter(unit => !after.has(unit.id))
    .map(unit => `${unit.creature.name} saiu do combate.`);
  for (const unit of next.encounter) {
    const old = before.get(unit.id);
    const name = unit.creature.name;
    if (!old) {
      messages.push(`${name} entrou no combate · ${unit.hp.current} PV · ${unit.mp.current} PM.`);
      continue;
    }
    if (unit.recentActions !== old.recentActions && unit.recentActions?.length) messages.push(`${name} · ${unit.recentActions[0]}`);
    for (const [key, label] of [['hp', 'PV'], ['mp', 'PM']] as const) {
      const start = old[key], end = unit[key];
      if (start.current !== end.current || start.max !== end.max) {
        messages.push(`${name} · ${label} ${start.current}/${start.max} → ${end.current}/${end.max}`);
      }
    }
  }
  if (!messages.length) return next;
  const at = Date.now();
  const events = messages.map(text => ({ id: campaignId(), text, at }));
  return { ...next, combatHistory: [...events, ...campaignCombatHistory(previous)] };
}

export function uniqueById<T extends { id: string }>(items: T[]) {
  return [...new Map(items.map(item => [item.id, item])).values()];
}

export function encounterAttackRolls(creature: Creature, index: number) {
  const attack = creature.attackDetails?.[index];
  if (attack) {
    const damage = `${attack.dice}${attack.damageBonus ? signed(attack.damageBonus) : ''}${attack.extra.map(item => `+${item.dice}`).join('')}`;
    return [{ test: `1d20${signed(attack.bonus)}`, damage, margin: attack.margin, multiplier: attack.multiplier,
      critical: criticalDamage(damage, attack.multiplier) }];
  }
  // Earlier Bestiário records stored the attack as display text.
  return [...(creature.attacks[index] ?? '').matchAll(/([+−–-]\d{1,4})\s*\(\s*(\d{1,3}d\d{1,3}(?:\s*[+−–-]\s*\d{1,4})?)(?=\s|[);,])([^)]*)\)/gi)]
    .map(match => {
      const extras = [...match[3].matchAll(/\bmais\s+(\d{1,3}d\d{1,3}(?:[+-]\d{1,4})?)/gi)].map(extra => extra[1]);
      const { margin, multiplier } = criticalProfile(match[3]);
      const damage = [match[2], ...extras].join('+').replace(/[−–]/g, '-').replace(/\s/g, '');
      return { test: `1d20${match[1].replace(/[−–]/g, '-')}`, damage, margin, multiplier, critical: criticalDamage(damage, multiplier) };
    });
}
