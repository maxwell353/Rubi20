import { characterOptions, deityGroups } from './character-options';
import { distinctions } from './distinctions';
import { fields, type Entry, type ListSection } from './sheet';

export const ruleKinds = ['Poder', 'Habilidade', 'Magia', 'Item', 'Divindade', 'Origem'] as const;
export type RuleKind = typeof ruleKinds[number];
export type HouseRule = {
  id: string; name: string; description: string;
  detail: string; // Free-form type used by older records.
  kind?: RuleKind;
  tag?: string;
  values?: Record<string, string>;
};

export type RuleField = {
  key: string; label: string; options?: readonly string[]; multiline?: boolean;
  required?: boolean; searchable?: boolean;
};

const choices = (label: string, options: readonly string[]): RuleField =>
  ({ key: 'category', label, options, required: true });

const categories: Record<RuleKind, RuleField> = {
  Poder: choices('Tipo de poder', ['Combate', 'Destino', 'Magia', 'Tormenta', 'Concedido', 'De classe',
    'Racial', 'De origem', 'Grupo', 'Distinção', 'Outro']),
  Habilidade: choices('Tipo de habilidade', ['De classe', 'Racial', 'De origem', 'Concedida', 'Distinção', 'Outra']),
  Magia: choices('Tipo de magia', fields.spells.find(field => field.key === 'category')!.options!),
  Item: choices('Tipo de item', fields.inventory.find(field => field.key === 'category')!.options!),
  Divindade: choices('Tipo de divindade', ['Maior', 'Menor', 'Antiga', 'Outra']),
  Origem: choices('Tipo de origem', ['Geral', 'Regional', 'Outra']),
};

const links: Record<string, RuleField> = {
  'De classe': { key: 'class', label: 'Classe', options: characterOptions.characterClass.flatMap(group => group.names) },
  Racial: { key: 'race', label: 'Raça', options: characterOptions.race.flatMap(group => group.names) },
  'De origem': { key: 'origin', label: 'Origem', options: characterOptions.origin.flatMap(group => group.names) },
  Distinção: { key: 'distinction', label: 'Distinção', options: distinctions.map(item => item.name) },
  Concedido: { key: 'deity', label: 'Divindade', options: deityGroups.flatMap(group => group.names) },
};

export function ruleFields(kind: RuleKind, category: string, rules: HouseRule[]): RuleField[] {
  const result = [categories[kind]];
  if (kind === 'Poder' || kind === 'Habilidade') {
    const link = links[category === 'Concedida' ? 'Concedido' : category];
    if (link) {
      const custom = rules.filter(rule => rule.kind === link.label).map(rule => rule.name);
      result.push({ ...link, required: true, searchable: true, options: [...new Set([...link.options!, ...custom])] });
    }
    if (category === 'De classe') result.push({ key: 'level', label: 'Nível mínimo' });
    result.push(...fields.abilities.filter(field => ['execution', 'mana', 'health', 'requirements'].includes(field.key)));
  } else if (kind === 'Magia') {
    result.push(...fields.spells.filter(field => !['name', 'description', 'category', 'targetOrArea', 'preparable'].includes(field.key)));
  } else if (kind === 'Item') {
    const keys = ['price', 'space', 'quantity'];
    if (category === 'Arma') keys.push('proficiency', 'purpose', 'grip', 'range', 'skill', 'attribute', 'damage', 'damageType', 'critical');
    if (category === 'Armadura' || category === 'Escudo') keys.push('defense', 'penalty');
    if (category === 'Munição') keys.push('damage', 'damageType');
    result.push(...fields.inventory.filter(field => keys.includes(field.key)));
    if (category === 'Poções e pergaminhos') result.push({ key: 'spell', label: 'Magia vinculada' });
    result.push({ key: 'effect', label: 'Efeito', multiline: true });
  } else if (kind === 'Divindade') {
    result.push(
      { key: 'beliefs', label: 'Crenças e objetivos', multiline: true },
      { key: 'symbol', label: 'Símbolo sagrado' }, { key: 'energy', label: 'Energia', options: ['Positiva', 'Negativa', 'Qualquer'] },
      { key: 'weapon', label: 'Arma preferida' }, { key: 'devotees', label: 'Devotos' },
      { key: 'powers', label: 'Poderes concedidos', multiline: true },
      { key: 'restrictions', label: 'Obrigações e restrições', multiline: true });
  } else {
    if (category === 'Regional') result.push({ key: 'region', label: 'Região' });
    result.push({ key: 'items', label: 'Itens iniciais', multiline: true },
      { key: 'skills', label: 'Perícias' }, { key: 'powers', label: 'Poderes' },
      { key: 'benefits', label: 'Benefícios', multiline: true },
      { key: 'uniquePower', label: 'Poder único', multiline: true });
  }
  if (category === 'Outro' || category === 'Outra') result.splice(1, 0, { key: 'customType', label: 'Especifique o tipo' });
  return result;
}

export function prepareRule(draft: HouseRule, visible: RuleField[]): HouseRule | undefined {
  const name = draft.name.trim();
  if (!name || (!draft.kind && !draft.id)) return;
  const values: Record<string, string> = {};
  for (const field of visible) {
    const value = draft.values?.[field.key]?.trim();
    if (!value && field.required) return;
    if (value) values[field.key] = value;
  }
  return { ...draft, name, description: draft.description.trim(), detail: draft.kind ?? draft.detail.trim(),
    tag: draft.tag?.trim().replace(/^#+/, '').trim(), values };
}

export const houseRulesKey = 'rubi20.rules.v1';

export function ruleSummary(rule: HouseRule) {
  const values = rule.values ?? {};
  const details = rule.kind ? ruleFields(rule.kind, values.category, [])
    .filter(field => values[field.key]).map(field => field.label + ' · ' + values[field.key]) : [];
  return [rule.description, ...details].filter(Boolean).join('\n');
}

export function houseEntries(rules: HouseRule[]) {
  const abilities: Entry[] = [];
  const spells: Entry[] = [];
  const inventory: Entry[] = [];
  for (const rule of rules) {
    if (rule.kind === 'Origem' || rule.kind === 'Divindade') continue;
    const values = rule.values ?? {};
    const category = values.category;
    const entry: Entry = { id: 'house:' + rule.id, fields: {
      ...values, name: rule.name, description: rule.description,
      houseRule: rule.kind ?? (rule.detail || 'Regra'), source: 'Regra da casa' + (rule.tag ? ' · #' + rule.tag : ''),
    } };
    if (rule.kind === 'Item') {
      entry.fields.quantity ||= '1';
      entry.fields.description = [rule.description, values.effect, values.spell].filter(Boolean).join('\n');
      inventory.push(entry);
    } else if (rule.kind === 'Magia') {
      spells.push(entry);
    } else {
      const types: Record<string, string> = { 'De classe': 'Classe', 'De origem': 'Origem', Concedida: 'Concedido' };
      const type = types[category] ?? category ?? 'Outro';
      entry.fields.type = type;
      entry.fields.group = values.class || values.origin || values.deity || values.race || values.distinction || '';
      entry.fields.category = rule.kind === 'Habilidade' ?
        (type === 'Classe' ? 'Habilidade de classe' : type === 'Racial' ? 'Habilidade de raça' : 'Habilidade') : 'Poder';
      entry.fields.requirements = [values.level && 'Nível ' + values.level, values.requirements].filter(Boolean).join(' · ');
      abilities.push(entry);
    }
  }
  return { abilities, spells, inventory };
}

export function usedHouseRules(character: {
  houseOrigin?: HouseRule; houseDeity?: HouseRule;
  sheet: { lists: Partial<Record<ListSection, Entry[]>> };
}) {
  const names: string[] = [];
  for (const rule of [character.houseOrigin, character.houseDeity]) {
    if (rule) names.push(rule.kind + ' · ' + rule.name);
  }
  for (const entries of Object.values(character.sheet.lists)) {
    for (const entry of entries ?? []) {
      if (entry.fields.houseRule) names.push(entry.fields.houseRule + ' · ' + entry.fields.name);
    }
  }
  return names;
}
