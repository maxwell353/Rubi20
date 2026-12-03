import type { Attribute, Skill } from './skills';

const implied: Record<string, string[]> = {
  Agarrado: ['Desprevenido', 'Imóvel'],
  Atordoado: ['Desprevenido'],
  Cego: ['Desprevenido', 'Lento'],
  Enredado: ['Lento', 'Vulnerável'],
  Exausto: ['Debilitado', 'Lento', 'Vulnerável'],
  Fatigado: ['Fraco', 'Vulnerável'],
  Inconsciente: ['Indefeso'],
  Indefeso: ['Desprevenido'],
  Paralisado: ['Imóvel', 'Indefeso'],
  Petrificado: ['Inconsciente'],
  Surpreendido: ['Desprevenido'],
};

export function characterConditionEffects(conditions: string[]) {
  const effective = new Set(conditions);
  for (const condition of effective) for (const other of implied[condition] ?? []) effective.add(other);
  const has = (name: string) => effective.has(name);
  const defensePart = ['Indefeso', 'Desprevenido', 'Vulnerável'].find(has);
  const defense = has('Indefeso') ? -10 : has('Desprevenido') ? -5 : has('Vulnerável') ? -2 : 0;
  const unableToAct = ['Atordoado', 'Fascinado', 'Inconsciente', 'Pasmo', 'Surpreendido'].find(has);
  return {
    has, defensePart, defense, unableToAct, fallen: has('Caído'), manaSurcharge: Number(has('Alquebrado')),
    armorPenalty: has('Sobrecarregado') ? 5 : 0, damageReduction: has('Petrificado') ? 8 : 0,
  };
}

export type ConditionEffects = ReturnType<typeof characterConditionEffects>;

export function conditionSkillPenalty(effects: ConditionEffects | undefined, skill: Skill, attribute: Attribute,
  attack?: 'melee' | 'ranged') {
  if (!effects) return 0;
  const { has } = effects;
  const physical = attribute === 'For' || attribute === 'Des' || attribute === 'Con';
  const general = has('Apavorado') ? 5 : has('Abalado') ? 2 : 0;
  const attributePenalty = physical ?
    has('Debilitado') ? 5 : has('Fraco') ? 2 : 0 :
    has('Esmorecido') ? 5 : has('Frustrado') ? 2 : 0;
  const specific = Math.max(
    has('Cego') && (attribute === 'For' || attribute === 'Des') ? 5 : 0,
    skill === 'Reflexos' && has('Desprevenido') ? 5 : 0,
    skill === 'Percepção' ? has('Fascinado') ? 5 : has('Ofuscado') ? 2 : 0 : 0,
    skill === 'Iniciativa' && has('Surdo') ? 5 : 0,
    attack && (has('Agarrado') || has('Enredado') || has('Ofuscado')) ? 2 : 0,
  );
  return Math.max(general, attributePenalty, specific) + (attack === 'melee' && effects.fallen ? 5 : 0);
}

export function speedWithConditions(speed: string, effects: ConditionEffects) {
  if (effects.has('Imóvel')) return '0 m';
  if (!effects.fallen && !effects.has('Lento') && !effects.has('Sobrecarregado')) return speed;
  const parsed = /^([\d]+(?:[.,]\d+)?)\s*m$/i.exec(speed.trim());
  if (!parsed) return speed;
  const original = Number(parsed[1].replace(',', '.'));
  const speedLimit = effects.fallen ? 1.5 : effects.has('Lento') ? Math.floor(original / 3) * 1.5 : original;
  const meters = Math.max(0, Math.min(original, speedLimit, original - (effects.has('Sobrecarregado') ? 3 : 0)));
  return meters.toLocaleString('pt-BR') + ' m';
}
