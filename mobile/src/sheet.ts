import { limitHitPoints } from './hit-points';
import { inventoryCatalog, inventoryCategories } from './inventoryCatalog';
import { spellCatalog } from './spellCatalog';
import { abilityCatalog } from './abilityCatalog';
import { conditionDetails } from './condition-details';

export const sections = [
  { id: 'attacks', title: 'Rolagem de Dados', icon: 'dice-outline' },
  { id: 'skills', title: 'Perícias', icon: 'compass-outline' },
  { id: 'combat', title: 'Combate', icon: 'flash-outline' },
  { id: 'abilities', title: 'Habilidades', icon: 'star-outline' },
  { id: 'spells', title: 'Magias', icon: 'sparkles-outline' },
  { id: 'conditions', title: 'Condições', icon: 'heart-outline' },
  { id: 'allies', title: 'Parceiros', icon: 'people-outline' },
  { id: 'info', title: 'Informações', icon: 'book-outline' },
  { id: 'inventory', title: 'Inventário', icon: 'briefcase-outline' },
] as const;

export type Section = (typeof sections)[number]['id'];
export type ListSection = 'attacks' | 'abilities' | 'spells' | 'inventory' | 'allies';
export type Entry = { id: string; fields: Record<string, string> };

type Field = { key: string; label: string; options?: string[]; multiline?: boolean };
const name = { key: 'name', label: 'Nome' };
const description = { key: 'description', label: 'Descrição', multiline: true };
const damage = { key: 'damage', label: 'Dano (ex. 1d8+3)' };

export const fields: Record<ListSection, Field[]> = {
  attacks: [name, { key: 'bonus', label: 'Bônus de ataque' }, damage, { key: 'critical', label: 'Crítico' }, description],
  abilities: [name,
    { key: 'costMode', label: 'Regra de custo', options: ['Fixo', 'Conforme o efeito'] },
    { key: 'mana', label: 'Custo em PM' }, { key: 'health', label: 'Custo em PV' },
    { key: 'category', label: 'Categoria', options: ['Poder', 'Habilidade de classe', 'Habilidade de raça'] },
    { key: 'type', label: 'Tipo', options: ['Combate', 'Destino', 'Magia', 'Tormenta', 'Concedido', 'Classe', 'Racial', 'Origem', 'Grupo', 'Distinção', 'Outro'] },
    { key: 'group', label: 'Classe, raça, origem ou devoção' }, { key: 'execution', label: 'Execução' },
    { key: 'requirements', label: 'Pré-requisitos', multiline: true }, description],
  spells: [
    name, { key: 'category', label: 'Tipo', options: ['Arcana', 'Divina', 'Universal'] },
    { key: 'school', label: 'Escola', options: ['Abjuração', 'Adivinhação', 'Convocação', 'Encantamento', 'Evocação', 'Ilusão', 'Necromancia', 'Transmutação'] },
    { key: 'circle', label: 'Círculo', options: ['1º', '2º', '3º', '4º', '5º'] },
    damage, { key: 'casting', label: 'Execução' }, { key: 'range', label: 'Alcance' },
    { key: 'target', label: 'Alvo' }, { key: 'area', label: 'Área' }, { key: 'targetOrArea', label: 'Alvo ou área' },
    { key: 'effect', label: 'Efeito' },
    { key: 'duration', label: 'Duração' }, { key: 'resistance', label: 'Resistência' }, description,
    { key: 'requirements', label: 'Componentes e requisitos', multiline: true },
    { key: 'enhancements', label: 'Aprimoramentos', multiline: true },
  ],
  inventory: [name, { key: 'category', label: 'Tipo de item', options: [...inventoryCategories, 'Equipamento', 'Consumível', 'Outro'] }, description, { key: 'space', label: 'Espaços por unidade' }, { key: 'quantity', label: 'Quantidade' }, { key: 'proficiency', label: 'Categoria da arma', options: ['Simples', 'Marcial', 'Exótica', 'Arma de fogo'] }, { key: 'purpose', label: 'Propósito', options: ['Corpo a corpo', 'À distância'] }, { key: 'grip', label: 'Empunhadura', options: ['Leve', 'Uma mão', 'Duas mãos'] }, { key: 'range', label: 'Alcance', options: ['Curto', 'Médio', 'Longo', 'Especial'] }, { key: 'skill', label: 'Perícia do ataque' }, { key: 'attribute', label: 'Soma atributo?', options: ['Sim', 'Não'] }, damage, { key: 'damageType', label: 'Tipo de dano' }, { key: 'critical', label: 'Crítico' }],
  allies: [name],
};

fields.attacks.splice(4, 0, { key: 'damageType', label: 'Tipo de dano' }, { key: 'range', label: 'Alcance' });
fields.spells.splice(1, 0, { key: 'mana', label: 'Custo em PM' },
  { key: 'preparable', label: 'Pode ser preparada?', options: ['Sim', 'Não'] });
fields.inventory.splice(3, 0, { key: 'price', label: 'Preço (T$)' },
  { key: 'defense', label: 'Bônus de Defesa' }, { key: 'penalty', label: 'Penalidade de armadura' });

export const dice = [4, 6, 8, 10, 12, 20, 100];

export const resourceDefinitions = [
  { id: 'hp', label: 'PV', name: 'Vida', color: '#D6718C' },
  { id: 'mp', label: 'PM', name: 'Mana', color: '#A58AED' },
] as const;

export type Resource = { current: number; max: number };
export const emptyResource: Resource = { current: 0, max: 0 };
export const adjustResource = (resource: Resource, amount: number): Resource => ({
  ...resource, current: Math.min(resource.max, resource.current + amount),
});

export function abilityCost(entry: Entry): { hp: number; mp: number } | null {
  const health = entry.fields.health?.trim() ?? '';
  const mana = entry.fields.mana?.trim() ?? '';
  if (!/^\d{0,4}$/.test(health) || !/^\d{0,4}$/.test(mana)) return null;
  return { hp: Number(health), mp: Number(mana) };
}

export function hasAbilityResourceCost(entry: Entry) {
  const cost = abilityCost(entry);
  return !!cost && (cost.hp > 0 || cost.mp > 0 || entry.fields.costMode === 'Conforme o efeito');
}

type CombatResources = { hp: Resource; mp: Resource; temporary?: Partial<Record<'hp' | 'mp' | 'defense', number>> };

export function availableResource(combat: CombatResources, id: 'hp' | 'mp') {
  return combat[id].current + (combat.temporary?.[id] ?? 0);
}

export function adjustCombatResource<T extends CombatResources>(combat: T, id: 'hp' | 'mp', amount: number): T {
  const spent = Math.min(combat.temporary?.[id] ?? 0, Math.max(0, -amount));
  const updated = adjustResource(combat[id], amount + spent);
  return {
    ...combat, [id]: id === 'hp' ? limitHitPoints(updated) : updated,
    ...(spent ? { temporary: { ...combat.temporary, [id]: combat.temporary![id]! - spent } } : {}),
  };
}

export function spendAbility<T extends CombatResources>(combat: T, cost: { hp: number; mp: number }): T | null {
  if ((cost.hp > 0 && availableResource(combat, 'hp') < cost.hp) ||
    (cost.mp > 0 && availableResource(combat, 'mp') < cost.mp)) return null;
  return adjustCombatResource(adjustCombatResource(combat, 'hp', -cost.hp), 'mp', -cost.mp);
}

export function attackTest(bonus: string | undefined) {
  const text = bonus?.trim() || '0';
  return /^[+-]?\d{1,4}$/.test(text) ? `1d20${text.startsWith('-') || text.startsWith('+') ? '' : '+'}${text}` : '';
}

export function criticalProfile(text = '') {
  const margin = /(?:^|[,\s])(?:crítico\s+)?([2-9]|1[0-9]|20)(?:\s*[–—-]\s*20)?(?=$|[\s/,])/i.exec(text);
  const multiplier = /(?:^|[\s/,])[x×]\s*(\d{1,2})\b/i.exec(text);
  return { margin: margin ? Number(margin[1]) : 20, multiplier: multiplier ? Number(multiplier[1]) : 2 };
}

export function criticalDamage(damage: string, multiplier: number) {
  const match = /^(\d*)d(\d+)(.*)$/i.exec(damage.replace(/\s/g, ''));
  if (!match || multiplier < 2 || multiplier > 20) return damage;
  const dice = Number(match[1] || 1) * multiplier;
  const base = dice <= 100 ? `${dice}d${match[2]}` :
    Array.from({ length: multiplier }, () => `${match[1]}d${match[2]}`).join('+');
  return base + match[3];
}

export function isCriticalHit(natural: number | undefined, margin: number, hitConfirmed: boolean) {
  return natural === 20 || (natural !== undefined && natural > 1 && natural >= margin && hitConfirmed);
}

export const catalog: Partial<Record<ListSection, Entry[]>> = {
  inventory: inventoryCatalog,
  spells: spellCatalog,
  abilities: abilityCatalog,
};

export const conditions = Object.keys(conditionDetails) as (keyof typeof conditionDetails)[];

export const infoFields = [
  { key: 'description', label: 'Descrição' },
  { key: 'history', label: 'História' },
  { key: 'notes', label: 'Anotações' },
] as const;

export const isList = (section: Section): section is ListSection => section in fields;

export function formatNaturalRoll(die: number, ...bonuses: number[]) {
  const modifiers = bonuses.filter(Boolean).map(bonus => bonus < 0 ? ` − ${Math.abs(bonus)}` : ` + ${bonus}`).join('');
  return modifiers ? `${die}${modifiers} = ${bonuses.reduce((sum, bonus) => sum + bonus, die)}` : String(die);
}

export function roll(expression: string, compactSingleDie = false): string | null {
  const normalized = expression.replace(/\s/g, '').toLowerCase();
  if (!/^[+-]?(?:\d*d\d+|\d+)(?:[+-](?:\d*d\d+|\d+))*$/.test(normalized) || normalized.length > 80) return null;
  let total = 0;
  const detail: string[] = [];
  const naturalTest = /^\+?1?d20(?:[+-]\d+)*$/.test(normalized);
  for (const term of normalized.match(/[+-]?[^+-]+/g) ?? []) {
    const [count, size] = term.replace(/^[+-]/, '').split('d');
    const sign = term.startsWith('-') ? -1 : 1;
    const amount = Number(count || 1);
    const sides = Number(size);
    if (!Number.isSafeInteger(amount) || amount > 1000000) return null;
    if (size && (amount < 1 || amount > 100 || sides < 2 || sides > 1000)) return null;
    const values = size ? Array.from({ length: amount }, () => 1 + Math.floor(Math.random() * sides)) : [amount];
    total += sign * values.reduce((sum, value) => sum + value, 0);
    const result = values.join(' + ');
    const operand = sign < 0 && values.length > 1 ? `(${result})` : result;
    const separator = detail.length ? (sign < 0 ? ' − ' : ' + ') : (sign < 0 ? '−' : '');
    detail.push(separator + operand + (naturalTest && size ? ' natural' : ''));
  }
  if (compactSingleDie && /^\+?(?:0*1)?d\d+$/.test(normalized)) return String(total);
  return `${detail.join('')} = ${total}`;
}
