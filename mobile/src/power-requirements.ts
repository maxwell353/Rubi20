import { deityGroups } from './character-options';
import type { Attribute, Skill } from './skills';
import { skills } from './skills';

export const powerKey = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[–−]/g, '-').replace(/\s+/g, ' ').trim();

export type PowerContext = {
  level: number;
  classLevels: Record<string, number>;
  attributes: Record<Attribute, number>;
  trained: Set<Skill>;
  specialties: Map<Skill, string>;
  known: Set<string>;
  proficiency: Set<string>;
  circle: number;
  circlesByType?: Partial<Record<'Arcana' | 'Divina', number>>;
  tormenta: number;
  deity?: string;
  customDeity?: boolean;
  race?: string;
  duyshidakk?: boolean;
};

const attributeKeys: Record<string, Attribute> = { for: 'For', des: 'Des', con: 'Con', int: 'Int', sab: 'Sab', car: 'Car' };
const numberWords: Record<string, number> = { um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5 };
const skillKeys = new Map(skills.map(skill => [powerKey(skill), skill]));

function meets(condition: string, context: PowerContext): boolean {
  const text = powerKey(condition).replace(/^pre-requisitos?:\s*/, '');
  const attribute = /^(for|des|con|int|sab|car)\s+([+-]?\d+)(?:\s+ou\s+(menor|maior))?$/.exec(text);
  if (attribute) {
    const score = context.attributes[attributeKeys[attribute[1]]];
    return attribute[3] === 'menor' ? score <= Number(attribute[2]) : score >= Number(attribute[2]);
  }
  const level = /^(\d+)\s*[º°o]?\s*nivel(?:\s+de\s+(.+))?$/.exec(text);
  if (level) {
    const className = level[2];
    const actual = !className || className === 'personagem' ? context.level : context.classLevels[className] ?? 0;
    return actual >= Number(level[1]);
  }
  if (text.startsWith('treinado em ')) {
    const choices = text.replace(/^treinado em /, '').split(/\s+ou\s+/);
    return choices.some(choice => choice.split(/\s+e\s+/).every(skill => meets(skill, context)));
  }
  if (text === 'canalizar energia positiva ou negativa') {
    return context.known.has('canalizar energia positiva') || context.known.has('canalizar energia negativa');
  }
  if (text.includes(' ou ')) return text.split(/\s+ou\s+/).some(choice => meets(choice, context));
  const specialty = /^oficio\s*\(([^)]+)\)$/.exec(text);
  if (specialty) return (['Ofício', 'Ofício 2'] as Skill[]).some(skill =>
    context.trained.has(skill) && powerKey(context.specialties.get(skill) ?? '') === specialty[1]);
  const skill = skillKeys.get(text.replace(/ \([^)]+\)$/, ''));
  if (skill) return context.trained.has(skill);
  const casting = /^lancar magias(?: de (\d+)\s*[º°o]?\s*circulo)?$/.exec(text);
  if (casting) return context.circle >= Number(casting[1] ?? 1);
  if (text === 'habilidade de classe magias') return context.known.has('magias');
  if (text === 'devoto de um deus maior') return !!context.deity && deityGroups[0].names.includes(context.deity);
  if (text === 'devoto de uma divindade') return !!context.deity;
  const worshipper = /^(?:devot[oa] de|druida de)\s+(.+)$/.exec(text);
  if (worshipper) return powerKey(context.deity ?? '') === worshipper[1] &&
    (!text.startsWith('druida') || !!context.classLevels.druida);
  const prof = /^proficiencia\s+(?:com|em)\s+(.+)$/.exec(text);
  if (prof) return context.proficiency.has(prof[1]);
  if (context.proficiency.has(text)) return true;
  if (text === 'outro poder da tormenta') return context.tormenta >= 1;
  const tormenta = /^(\w+) (?:outros )?poderes da tormenta$/.exec(text);
  if (tormenta) return context.tormenta >= (numberWords[tormenta[1]] ?? Number(tormenta[1]));
  if (/^(?:outro|um|qualquer) poder de (brado|missa)$/.test(text)) {
    const group = text.split(' ').at(-1)!;
    return [...context.known].some(name => name.startsWith(group));
  }
  return context.known.has(text) || powerKey(context.race ?? '') === text;
}

export function unmetPowerRequirements(requirements: string | undefined, context: PowerContext) {
  if (!requirements) return [];
  const text = requirements.split('\n').filter(line => !line.startsWith('Devoção · ')).join(' ');
  return text.split(/\.\s+/)[0].replace(/\s*PoderPré-requisitos.*$/i, '').replace(/\.$/, '').split(/,(?![^()]*\))/)
    .map(item => item.trim()).filter(item => item && !meets(item, context));
}
