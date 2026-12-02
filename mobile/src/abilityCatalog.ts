import abilityReferenceData from './abilityReferenceData.json';
import { referenceAbilityCost } from './abilityCost';
import { characterOptions, classVariants } from './character-options';
import { classFeatures } from './class-features';
import { classPowers } from './class-powers';
import { deityDetails } from './deity-details';
import { grantedPowerDescriptions } from './granted-powers';
import { raceRules } from './race-rules';
import type { Entry } from './sheet';

const books = {
  basic: 'Livro Básico — Jogo do Ano',
  heroes: 'Heróis de Arton',
  gods: 'Deuses de Arton',
  threats: 'Ameaças de Arton',
} as const;
type Book = keyof typeof books;
type Reference = { name: string; description: string; page: number; group: string; origin?: string; requirements?: string };
type Ability = {
  name: string; description: string; category: string; type: string; group?: string;
  source: string; sourceBooks: string; requirements?: string; mana?: number;
};

const shortKey = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '');
const groupKey = (type: string, group: string) => `${type}:${shortKey(group)}`;
const itemKey = (type: string, group: string, name: string) => `${groupKey(type, group)}:${shortKey(name)}`;
const entries = new Map<string, Entry>();
const variants = new Set<string>(Object.values(classVariants));

function addAbility(ability: Ability) {
  const { name, category, type, group = '', description, requirements = '', source, sourceBooks, mana } = ability;
  const id = `ability:${itemKey(type, type === 'Concedido' ? '' : group, name)}`;
  const found = entries.get(id);
  const style = referenceAbilityCost(description);
  const execution = description.match(/\b(?:ação (?:padrão|livre|completa|de movimento)|como (?:uma )?reação)\b/i)?.[0] ?? '';
  const cost = mana !== undefined && style.costMode === 'Fixo' ?
    { ...style, activation: 'Ativa', mana: String(mana) } :
    mana !== undefined ? { ...style, activation: 'Ativa' } : style;
  if (found && found.fields.description.length > description.length && !/ · p\. /i.test(source)) return;
  if (found && found.fields.source === source && found.fields.description !== description) {
    if (!found.fields.description.includes(description)) {
      found.fields.description += `\n\n${description}`;
      const combined = referenceAbilityCost(found.fields.description);
      Object.assign(found.fields, combined);
    }
    return;
  }
  entries.set(id, { id, fields: { name, category, type, group, description, requirements, source, sourceBooks, execution, ...cost } });
}

for (const [characterClass, powers] of Object.entries(classPowers)) {
  for (const book of ['basic', 'heroes', 'gods'] as const) {
    const sourceBooks = book === 'basic' && (variants.has(characterClass) || characterClass === 'Treinador') ? books.heroes : books[book];
    for (const power of powers[book === 'basic' ? 'base' : book] ?? []) {
      addAbility({ ...power, requirements: power.prerequisites, category: 'Poder', type: 'Classe', group: characterClass,
        source: sourceBooks, sourceBooks });
    }
  }
}

for (const [characterClass, features] of Object.entries(classFeatures)) {
  const sourceBooks = characterClass === 'Frade' ? books.gods :
    variants.has(characterClass) || characterClass === 'Treinador' ? books.heroes : books.basic;
  for (const feature of features) {
    addAbility({ ...feature, category: 'Habilidade de classe', type: 'Classe', group: characterClass,
      requirements: `${feature.level}º nível de ${characterClass}`, source: sourceBooks, sourceBooks });
  }
}

const deityGroups = new Map<string, string[]>();
for (const [deity, detail] of Object.entries(deityDetails)) {
  for (const name of detail.powers ?? []) {
    const key = shortKey(name);
    deityGroups.set(key, [...(deityGroups.get(key) ?? []), deity]);
  }
}
for (const [name, description] of Object.entries(grantedPowerDescriptions)) {
  const sourceBooks = `${books.basic}|${books.gods}`;
  const group = deityGroups.get(shortKey(name))?.join(', ');
  addAbility({ name, description, group, category: 'Poder', type: 'Concedido', source: `${books.basic} e ${books.gods}`, sourceBooks });
}

for (const [race, rule] of Object.entries(raceRules)) {
  const source = characterOptions.race.find(option => option.names.includes(race))?.source ?? books.basic;
  const selections = (rule.groups ?? []).flatMap(group => Object.entries(group.options).flatMap(([option, choice]) =>
    (choice.powers ?? []).map(power => ({ power, requirements: `${race} · ${group.label.replace(/ \d+$/, '')} · ${option}` }))));
  const powers = (rule.powers ?? []).map(power => ({ power, requirements: race })).concat(selections);
  for (const { power: [name, description, mana], requirements } of powers) {
    addAbility({ name, description, mana, requirements, category: 'Habilidade de raça', type: 'Racial', group: race,
      source, sourceBooks: source.replace('Tormenta20 — Livro Básico (Jogo do Ano)', books.basic).replace(' e Ameaças de Arton', '|Ameaças de Arton') });
  }
}

const data: Record<Book, Reference[]> = abilityReferenceData;
for (const book of Object.keys(books) as Book[]) {
  for (const reference of data[book]) {
    const { name, origin = '', page, description, requirements } = reference;
    const type = ['Classe básica', 'Frade'].includes(reference.group) ? 'Classe' : reference.group;
    const group = type === 'Concedido' ? deityGroups.get(shortKey(name))?.join(', ') || origin : origin;
    const existing = entries.get(`ability:${itemKey(type, type === 'Concedido' ? '' : group, name)}`);
    const category = existing?.fields.category ?? (type === 'Classe' && reference.group === 'Frade' &&
      ['Magias', 'Devoto Fiel', 'Erudição', 'Sacrários', 'Versiculário', 'Dádiva da Fé', 'Solo Santificado'].includes(name)
      ? 'Habilidade de classe' : 'Poder');
    const requirementText = requirements || existing?.fields.requirements;
    addAbility({ name: existing?.fields.name ?? name, description, category, type, group,
      requirements: type === 'Concedido' && group ? [`Devoção · ${group}`, requirementText].filter(Boolean).join('\n') : requirementText,
      source: `${books[book]} · p. ${page}`, sourceBooks: books[book] });
  }
}

export const abilityCatalog = [...entries.values()].sort((a, b) =>
  a.fields.name.localeCompare(b.fields.name, 'pt-BR') || a.fields.group.localeCompare(b.fields.group, 'pt-BR'));
