import { characterOptions } from './character-options';
import type { RaceSelection } from './race-rules';
import { attributes, defaultProfile, sizes, skills } from './skills';
import type { Skill, SkillProfile, SkillValue } from './skills';
import type { Entry } from './sheet';
import type { Combat } from './combatProfile';

export type BuildStep = { abilities: string; spells: string; equipment: string; notes: string };
export type BuildSetup = {
  profile: SkillProfile; baseScores?: SkillProfile['attributes']; raceSelection?: RaceSelection; classLevels: string[];
  blessedPatron?: string; duyshidakk?: boolean;
  abilities: Entry[]; skills: Partial<Record<Skill, SkillValue>>;
  items: Entry[]; spells: Entry[]; wealth: number; combat: Combat; spellAttribute?: string;
};
export type Build = {
  name: string; author: string; description: string; race: string; characterClass: string;
  origin: string; deity: string; scores: SkillProfile['attributes']; trained: string[];
  steps: Partial<Record<number, BuildStep>>;
  setup?: BuildSetup;
};
export type BuildGuide = Pick<Build, 'name' | 'trained' | 'steps'>;

export function buildGuide({ name, trained, steps }: Build): BuildGuide {
  return { name, trained, steps };
}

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
  if (build.setup !== undefined && !validBuildSetup(build.setup)) return;
  if (build.setup && build.setup.classLevels[0] !== build.characterClass) return;
  return build as Build;
}

function validBuildSetup(value: unknown): value is BuildSetup {
  const record = (item: unknown): item is Record<string, unknown> => !!item && typeof item === 'object' && !Array.isArray(item);
  const number = (item: unknown): item is number => Number.isSafeInteger(item);
  const scores = (item: unknown) => record(item) && attributes.every(key => number(item[key]));
  const knownClasses = characterOptions.characterClass.flatMap(group => group.names);
  if (!record(value)) return false;
  const { profile, raceSelection, classLevels, combat } = value;
  if (!record(profile) || !number(profile.level) || profile.level < 1 || profile.level > 20 ||
    !scores(profile.attributes) || (profile.racialModifiers !== undefined && !scores(profile.racialModifiers)) ||
    (value.baseScores !== undefined && !scores(value.baseScores)) ||
    !number(profile.armor) || !number(profile.shield) || !sizes.some(size => size === profile.size) ||
    !Array.isArray(classLevels) || classLevels.length !== profile.level || !classLevels.every(name => knownClasses.includes(name))) return false;
  if (raceSelection !== undefined && (!record(raceSelection) || !record(raceSelection.options) ||
    !Object.values(raceSelection.options).every(option => typeof option === 'string') ||
    !record(raceSelection.bonuses) || !Object.values(raceSelection.bonuses).every(bonus => Array.isArray(bonus) &&
      bonus.every(key => attributes.includes(key))) ||
    (raceSelection.randomDuende !== undefined && typeof raceSelection.randomDuende !== 'boolean'))) return false;
  const resource = (item: unknown) => record(item) && number(item.max) && number(item.current) && item.max >= item.current;
  if (!record(combat) || !resource(combat.hp) || !resource(combat.mp) || !number(combat.defense) || typeof combat.speed !== 'string' ||
    typeof value.wealth !== 'number' || !Number.isFinite(value.wealth) || value.wealth < 0 ||
    ![value.blessedPatron, value.spellAttribute].every(item => item === undefined || typeof item === 'string') ||
    (value.duyshidakk !== undefined && typeof value.duyshidakk !== 'boolean')) return false;
  if (![value.abilities, value.items, value.spells].every(entries => Array.isArray(entries) && entries.length <= 500 &&
    entries.every(entry => record(entry) && typeof entry.id === 'string' && record(entry.fields) && typeof entry.fields.name === 'string' &&
      Object.values(entry.fields).every(field => typeof field === 'string')))) return false;
  return record(value.skills) && Object.entries(value.skills).every(([key, skill]) => skills.some(name => name === key) &&
    record(skill) && typeof skill.trained === 'boolean' && (skill.other === undefined || number(skill.other)) &&
    (skill.attribute === undefined || attributes.some(attribute => attribute === skill.attribute)) &&
    (skill.specialty === undefined || typeof skill.specialty === 'string'));
}

export function setupBuild(build: Build, setup: BuildSetup): Build {
  const steps: Build['steps'] = {};
  function add(kind: 'abilities' | 'spells' | 'equipment', entries: Entry[]) {
    for (const entry of entries) {
      const level = Number(entry.fields.acquiredLevel) || 1;
      const step = steps[level] ?? { ...emptyStep };
      const name = entry.fields.name;
      if (name && !step[kind].split('\n').includes(name)) step[kind] = [step[kind], name].filter(Boolean).join('\n').slice(0, 2000);
      steps[level] = step;
    }
  }
  add('abilities', setup.abilities);
  add('spells', setup.spells);
  add('equipment', setup.items);
  return { ...build, setup, steps, trained: skills.filter(skill => setup.skills[skill]?.trained),
    scores: setup.baseScores ?? Object.fromEntries(attributes.map(key =>
      [key, setup.profile.attributes[key] - (setup.profile.racialModifiers?.[key] ?? 0)])) as Build['scores'] };
}

export function buildSuggestions(build: BuildGuide, current: number, target: number) {
  return Object.entries(build.steps).filter(([level, step]) => step && Number(level) > current && Number(level) <= target);
}
