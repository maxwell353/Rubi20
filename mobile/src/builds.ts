import { characterOptions } from './character-options';
import { emptyRaceSelection, racialEffects, racialGroups } from './race-rules';
import { attributes, defaultProfile, skills } from './skills';
import type { SkillProfile } from './skills';
import type { Entry } from './sheet';

export type BuildStep = { abilities: string; spells: string; equipment: string; notes: string };
export type Build = {
  name: string; author: string; description: string; race: string; characterClass: string;
  origin: string; deity: string; scores: SkillProfile['attributes']; trained: string[];
  steps: Partial<Record<number, BuildStep>>;
};

export const emptyStep: BuildStep = { abilities: '', spells: '', equipment: '', notes: '' };
export const emptyBuild: Build = {
  name: '', author: '', description: '', race: 'Anão', characterClass: 'Guerreiro',
  origin: '', deity: '', scores: defaultProfile.attributes, trained: [], steps: {},
};

export const sampleBuild: Build = {
  ...emptyBuild, name: 'Sentinela de Pedra', author: 'Rubi20', origin: 'Guarda',
  description: 'Guerreiro anão de linha de frente, com espada e escudo. O roteiro cobre os seis primeiros níveis.',
  scores: { For: 3, Des: 1, Con: 2, Int: 0, Sab: 0, Car: -1 },
  trained: ['Luta', 'Fortitude', 'Atletismo', 'Iniciativa', 'Percepção', 'Investigação'],
  steps: {
    1: { ...emptyStep, abilities: 'Ataque Especial', equipment: 'Espada longa\nEscudo leve\nArmadura de couro', notes: 'Use o escudo para proteger a linha de frente. Percepção e Investigação vêm da origem Guarda.' },
    2: { ...emptyStep, abilities: 'Estilo de Arma e Escudo', notes: 'Escolha este poder geral para melhorar a Defesa com escudo.' },
    3: { ...emptyStep, abilities: 'Durão', notes: 'Habilidade de classe recebida neste nível. Escolha também seu poder de guerreiro.' },
    4: { ...emptyStep, abilities: 'Bloqueio com Escudo' },
    5: { ...emptyStep, notes: 'Ataque Especial melhora para +8 neste nível. Escolha seu poder de guerreiro.' },
    6: { ...emptyStep, abilities: 'Ataque Extra', notes: 'Habilidade de classe recebida neste nível. Escolha também seu poder de guerreiro.' },
  },
};

export function parseBuild(value: unknown): Build | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return;
  const build = value as Partial<Build>;
  const scores = build.scores;
  const text = (item: unknown, limit: number) => typeof item === 'string' && item.length <= limit;
  if (!text(build.name, 100) || !build.name?.trim() || !text(build.author, 100) || !build.author?.trim() ||
    !text(build.description, 3000) || !text(build.origin, 100) || !text(build.deity, 100) ||
    !characterOptions.race.some(group => group.names.includes(build.race ?? '')) ||
    !characterOptions.characterClass.some(group => group.names.includes(build.characterClass ?? '')) ||
    !scores || !attributes.every(key => Number.isInteger(scores[key]) && Math.abs(scores[key]) <= 99) ||
    !Array.isArray(build.trained) || build.trained.length > skills.length ||
    !build.trained.every(key => skills.some(skill => skill === key)) ||
    !build.steps || typeof build.steps !== 'object' || Array.isArray(build.steps)) return;
  for (const [level, step] of Object.entries(build.steps)) {
    if (!/^(?:[1-9]|1\d|20)$/.test(level) || !step || typeof step !== 'object' ||
      !Object.keys(emptyStep).every(key => text(step[key as keyof BuildStep], 2000))) return;
  }
  return build as Build;
}

export function startingBuild(build: Build) {
  const selection = { options: { ...emptyRaceSelection.options }, bonuses: { ...emptyRaceSelection.bonuses } };
  for (const { label } of racialGroups(build.race, selection)) {
    const group = racialGroups(build.race, selection).find(item => item.label === label);
    const option = Object.keys(group?.options ?? {})[0];
    if (option) selection.options[label] = option;
  }
  for (const choice of racialEffects(build.race, selection).choices) {
    selection.bonuses[choice.label] = [...choice.eligible].sort((a, b) => build.scores[b] - build.scores[a]).slice(0, choice.count);
  }
  const effect = racialEffects(build.race, selection);
  const profile: SkillProfile = {
    ...defaultProfile, size: effect.size ?? defaultProfile.size, racialModifiers: effect.modifiers,
    attributes: Object.fromEntries(attributes.map(key => [key, build.scores[key] + effect.modifiers[key]])) as SkillProfile['attributes'],
  };
  return { selection, profile, powers: effect.powers };
}

export function buildSuggestions(build: Build, current: number, target: number) {
  return Object.entries(build.steps).filter(([level, step]) => step && Number(level) > current && Number(level) <= target);
}

export function buildStartingEntries(build: Build, catalog: Entry[], suggestions?: string): Entry[] {
  const key = (text: string) => text.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const names = new Set((suggestions ?? '').split('\n').map(key).filter(Boolean));
  return [...names].flatMap(name => {
    const matches = catalog.filter(item => key(item.fields.name) === name);
    const match = matches.find(item => item.fields.group === build.characterClass) ??
      matches.find(item => item.fields.group === build.race) ?? (matches.length === 1 ? matches[0] : undefined);
    return match ? [{ id: match.id, fields: { ...match.fields, catalogId: match.id } }] : [];
  });
}
