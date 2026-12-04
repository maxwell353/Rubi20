import references from './abilityReferenceData.json';
import { referenceAbilityCost } from './abilityCost';
import { distinctionDetails } from './distinction-details';
import { powerKey } from './power-requirements';
import type { Entry } from './sheet';

const books = { heroes: 'Heróis de Arton', gods: 'Deuses de Arton' } as const;
type Book = keyof typeof books;
type Reference = { page: number; group: string; origin?: string; name: string; description: string; requirements?: string };

export const distinctionMinLevel = 5;

export const distinctions = (Object.keys(books) as Book[]).flatMap(book => {
  const pages = distinctionDetails[book];
  const powers: Reference[] = references[book].filter(power => power.group === 'Distinção');
  return pages.map(([page, name, description, admission]) => {
    const id = `${book}:${page}`;
    const [mark, ...choices] = powers.filter(power => power.origin === name);
    const entry = (power: Reference, isMark = false): Entry => ({
      id: `distinction:${id}:${powerKey(power.name)}`,
      fields: {
        name: power.name, description: power.description, requirements: isMark ? '' : power.requirements ?? '',
        category: isMark ? 'Marca da distinção' : 'Poder', type: 'Distinção', group: name,
        source: `${books[book]} · p. ${power.page}`, sourceBooks: books[book],
        ...(isMark ? { distinctionMark: id } : { distinctionPower: id }),
        ...referenceAbilityCost(power.description),
      },
    });
    return { id, book: books[book], page, name, description, admission, mark: entry(mark, true),
      powers: choices.map(power => entry(power)) };
  });
});

export const distinctionsById = new Map(distinctions.map(distinction => [distinction.id, distinction]));
export type Distinction = (typeof distinctions)[number];
export type DistinctionAdmission = { id: string; level: number };

export function distinctionMarks(abilities: readonly Entry[]) {
  const marks = new Map<string, number>();
  for (const { fields } of abilities) {
    const id = fields.distinctionMark;
    const level = Number(fields.acquiredLevel);
    if (distinctionsById.has(id) && Number.isInteger(level) && level >= distinctionMinLevel && level <= 20) {
      marks.set(id, Math.min(marks.get(id) ?? level, level));
    }
  }
  return marks;
}

const akzathOuterConcepts = ['Vida', 'Ignorância', 'Mudança', 'Fim', 'Morte', 'Conhecimento', 'Continuidade', 'Início'];

export function distinctionPowerOptions(power: Entry): Entry[] {
  if (power.fields.group !== 'Exegeta do Akzath') return [power];
  const outer = power.fields.name === 'Círculo Externo';
  const [, ...concepts] = power.fields.description.split(/\s*•\s+/);
  return concepts.map((text, index) => {
    const name = text.slice(0, text.indexOf('.'));
    const description = text.slice(name.length + 2).split(' Pré-requisito: ')[0];
    const requirements = outer ? power.fields.requirements : `Círculo Externo · ${akzathOuterConcepts[index]}`;
    return {
      id: `${power.id}:${powerKey(name)}`,
      fields: {
        ...power.fields, name: `${power.fields.name} · ${name}`, description, requirements,
        akzathCircle: outer ? 'externo' : 'interno', akzathConcept: name, ...referenceAbilityCost(description),
      },
    };
  });
}

export function akzathRestriction(power: Entry, acquired: readonly Entry[]) {
  const { akzathCircle, akzathConcept } = power.fields;
  if (!akzathCircle) return;
  const existing = acquired.filter(entry => entry.fields.akzathCircle === akzathCircle);
  if (existing.length >= (akzathCircle === 'externo' ? 3 : 2)) return 'Limite de poderes deste círculo atingido.';
  if (akzathCircle === 'externo' && existing.length) {
    const count = akzathOuterConcepts.length;
    const index = akzathOuterConcepts.indexOf(akzathConcept);
    const adjacent = [akzathOuterConcepts[(index + 1) % count], akzathOuterConcepts[(index + count - 1) % count]];
    if (!existing.some(entry => adjacent.includes(entry.fields.akzathConcept))) return 'Escolha um conceito adjacente a um que você já possua.';
  }
}
