import { abilityCatalog } from './abilityCatalog';
import { referenceAbilityCost } from './abilityCost';
import { classMagicType, classSpellChoices, learnedClassSpell } from './class-spells';
import type { ClassSpellSlot } from './class-spells';
import { classProgression } from './class-details';
import { classTraining } from './class-training';
import { classFeatures } from './class-features';
import { classPowers } from './class-powers';
import { clericalChannels, fradeGifts } from './frade';
import { devotionAlternative, needsDevotion, pantheon } from './devotion-rules';
import { deityEligible } from './deity-eligibility';
import { distinctionRequirements } from './distinction-requirements';
import { akzathRestriction, distinctionMarks, distinctionMinLevel, distinctionPowerOptions, distinctionsById } from './distinctions';
import type { DistinctionAdmission } from './distinctions';
import { deityDetails } from './deity-details';
import type { Channel } from './frade';
import { characterOptions, classVariants, deityGroups } from './character-options';
import { choiceFromEntry, deityPowerSlots, divineLibrary, encyclopedicKnowledge, encyclopedicTrainingSlots, generalPowers, isTrainingBenefitSlot, nimbKnowledge, nimbTrainingOptions, nimbTrainingSlots, nobleEducation, trainingBenefitSlots, trainingOrBonus, withTrainingSpecialty } from './creation-powers';
import type { PowerChoice, PowerSlot } from './creation-powers';
import { powerKey, unmetPowerRequirements } from './power-requirements';
import type { PowerContext } from './power-requirements';
import type { Entry } from './sheet';
import { crimsonPowers, divineSpells, divineSpellsOfCircle, dragonElements, feySpells, lineageOptions, lineageUpgrade, patronGifts, patrons } from './sorcerer-lineages';
import { attributes, skills } from './skills';
import type { Attribute, Skill } from './skills';

const parentClasses = Object.fromEntries(Object.entries(classVariants).map(([base, variant]) => [variant, base]));
const baseClass = (name: string) => parentClasses[name] ?? name;
const allClasses = characterOptions.characterClass.flatMap(group => group.names)
  .sort((a, b) => a.localeCompare(b, 'pt-BR'));
const attributeNames = { For: 'Força', Des: 'Destreza', Con: 'Constituição', Int: 'Inteligência', Sab: 'Sabedoria', Car: 'Carisma' };
const proficiencyByClass: Record<string, string[]> = {
  Bárbaro: ['armas marciais', 'escudos'], Bardo: ['armas marciais'], Bucaneiro: ['armas marciais'],
  Caçador: ['armas marciais', 'escudos'], Cavaleiro: ['armas marciais', 'armaduras pesadas', 'escudos'],
  Clérigo: ['armaduras pesadas', 'escudos'], Druida: ['escudos'], Guerreiro: ['armas marciais', 'armaduras pesadas', 'escudos'],
  Nobre: ['armas marciais', 'armaduras pesadas', 'escudos'], Paladino: ['armas marciais', 'armaduras pesadas', 'escudos'],
  Atleta: [], Burguês: [], Duelista: ['armas marciais'], Ermitão: [], 'Machado de Pedra': ['escudos'],
  Seteiro: ['armas marciais'], Usurpador: [], Vassalo: ['armas marciais', 'escudos'],
};

export const initialProficiency = (name: string, race?: string) => new Set([
  'armas simples', ...(name === 'Machado de Pedra' ? [] : ['armaduras leves']), ...(proficiencyByClass[name] ?? proficiencyByClass[baseClass(name)] ?? []),
  ...(race === 'Hobgoblin' ? ['armas marciais'] : race === 'Kliren' ? ['armas de fogo'] : []),
]);

export function compatibleClasses(taken: string[]) {
  return allClasses.filter(name => taken.every(previous => previous === name || baseClass(previous) !== baseClass(name)));
}

export function classSummary(first?: string, levels?: string[]) {
  if (!levels?.length || levels[0] !== first || new Set(levels).size === 1) return first;
  const counts = new Map<string, number>();
  for (const name of levels) counts.set(name, (counts.get(name) ?? 0) + 1);
  return [...counts].map(([name, count]) => `${name} ${count}`).join(' / ');
}

type ProgressionChoice = PowerChoice & { powerName?: string };
export type ProgressionSlot = PowerSlot & { chosen?: ProgressionChoice; unavailable: Record<string, string>; manual: Record<string, string[]> };
type ProgressionRow = {
  level: number;
  name?: string;
  classLevel: number;
  summary?: string;
  features: Entry[];
  slots: ProgressionSlot[];
  complete: boolean;
};

function getClassPowers(name: string) {
  const parent = baseClass(name);
  const books = classPowers[parent];
  const powers = [...(books?.base ?? []), ...(books?.heroes ?? []), ...(books?.gods ?? [])].map(power => {
    const entry = abilityCatalog.find(item => item.fields.type === 'Classe' && item.fields.group === parent && item.fields.name === power.name);
    return entry && name !== 'Frade' ? choiceFromEntry(entry) : choiceFromEntry({
      id: `class-power:${parent}:${power.name}`,
      fields: { name: power.name, description: power.description, requirements: power.prerequisites ?? '',
        category: 'Poder', type: 'Classe', group: parent, ...(name === 'Frade' ? { source: 'Deuses de Arton · pp. 39–41' } : {}), ...referenceAbilityCost(power.description) },
    });
  });
  if (name === 'Ermitão') return powers.filter(power => !/forma selvagem/i.test(`${power.name} ${power.requirements ?? ''}`));
  if (name === 'Usurpador') return powers.filter(power => power.name !== 'Conhecimento Mágico');
  if (name === 'Necromante') return [...powers, ...abilityCatalog.filter(entry =>
    entry.fields.type === 'Classe' && entry.fields.group === name && entry.fields.name === 'Ritual do Lich').map(choiceFromEntry)];
  if (name === 'Treinador') return powers.filter(power => !['Conquistar pelos Números', 'Treino Intensivo'].includes(power.name));
  return powers;
}

const powerLists = Object.fromEntries(allClasses.map(name => [name, getClassPowers(name)]));
const paths = [
  ['Bruxo', 'Canaliza magias através de um foco e usa Inteligência como atributo-chave.'],
  ['Mago', 'Aprende magias por estudo e usa Inteligência como atributo-chave.'],
  ['Feiticeiro', 'Lança magias através de sua linhagem e usa Carisma como atributo-chave.'],
];
const vassalPowerLevels = [2, 4, 6, 7, 9, 12, 14, 16, 18];
const patamar = (level: number) => level <= 4 ? 1 : level <= 10 ? 2 : level <= 16 ? 3 : 4;

export function expandPower(choice: PowerChoice): ProgressionChoice[] {
  if (choice.name === 'Aumento de Atributo') return attributes.map(attribute => ({
    ...choice, id: `${choice.id}:${attribute}`, name: `Aumento de Atributo · ${attributeNames[attribute]}`,
    attributeIncrease: attribute, attributePowerId: choice.id, powerName: choice.name,
  }));
  if (['Treinamento em Perícia', 'Foco em Perícia'].includes(choice.name)) return skills.map(skill => ({
    ...choice, id: `${choice.id}:${skill}`, name: `${choice.name} · ${skill}`, powerName: choice.name,
    training: choice.name === 'Treinamento em Perícia' ? skill : undefined,
    requirements: choice.name === 'Foco em Perícia' ? `treinado em ${skill}` : choice.requirements,
  }));
  if (choice.name === 'Proficiência') return ['armaduras pesadas', 'armas marciais', 'armas de fogo', 'escudos'].map(proficiency => ({
    ...choice, id: `${choice.id}:${proficiency}`, name: `Proficiência · ${proficiency}`, proficiency, powerName: choice.name,
  }));
  return [choice];
}

type ClassChoice = { label: string; options: ProgressionChoice[] };
const classLevelChoices = (name: string, level: number, summary: string, distinctionPowers: PowerChoice[]): ClassChoice[] => {
  if (level === 1 && name === 'Arcanista') return [{ label: 'Caminho do Arcanista', options: paths.map(([path, description]) =>
    choiceFromEntry({ id: `class-path:${path}`, fields: {
      name: path, description, category: 'Habilidade de classe', type: 'Classe', group: name,
    } })) }];
  if (name === 'Vassalo' && vassalPowerLevels.includes(level)) {
    const source = level === 7 ? [...powerLists.Vassalo, ...powerLists.Guerreiro] :
      level === 9 ? [...powerLists.Guerreiro, ...powerLists.Nobre] : powerLists.Vassalo;
    return [{ label: level === 9 ? 'Caminho do Soldado ou Governante' : 'Poder do Vassalo',
      options: [...source, ...(level === 12 ? [...generalPowers, ...distinctionPowers] : [])].flatMap(expandPower) }];
  }
  if (!/\bpoder de /i.test(summary)) return [];
  return [{ label: 'Poder de classe ou geral', options: [...powerLists[name], ...generalPowers, ...distinctionPowers].flatMap(expandPower) }];
};

export function applyChoice(context: PowerContext, choice: PowerChoice) {
  context.known.add(powerKey(choice.name));
  if (choice.ability) context.known.add(powerKey(choice.ability.fields.name));
  if (choice.training) {
    context.trained.add(choice.training);
    if (choice.specialty) context.specialties.set(choice.training, choice.specialty);
  }
  if (choice.proficiency) context.proficiency.add(choice.proficiency);
  if (choice.name === 'Couraceiro') {
    context.proficiency.add('armaduras pesadas');
    context.proficiency.add('escudos');
  }
  if (choice.attributeIncrease) context.attributes[choice.attributeIncrease]++;
  if (choice.fixedAttributeBonus) context.attributes[choice.fixedAttributeBonus.attribute] += choice.fixedAttributeBonus.amount;
  if (choice.spell) context.known.add(powerKey(choice.spell.fields.name));
  if (choice.ability?.fields.type === 'Tormenta') context.tormenta++;
}

function levelFeatures(context: PowerContext, name: string, classLevel: number, summary: string): Entry[] {
  context.classLevels[powerKey(name)] = classLevel;
  context.classLevels[powerKey(baseClass(name))] = classLevel;
  const features = classFeatures[name].filter(feature => feature.level === classLevel);
  const circle = Math.max(Number(features.some(feature => feature.name === 'Magias')),
    ...[...summary.matchAll(/magias \((\d+)[º°] círculo\)/gi)].map(match => Number(match[1])));
  context.circle = Math.max(context.circle, circle);
  const type = classMagicType(name);
  if (type && circle) {
    const circlesByType = context.circlesByType ??= {};
    circlesByType[type] = Math.max(circlesByType[type] ?? 0, circle);
  }
  return features.map(feature => {
    context.known.add(powerKey(feature.name));
    return {
      id: `progression-feature:${name}:${feature.name}`,
      fields: { name: feature.name, description: feature.description, category: 'Habilidade de classe', type: 'Classe',
        group: name, requirements: `${classLevel}º nível de ${name}`, ...referenceAbilityCost(feature.description) },
    };
  });
}

export function addInitialClass(context: PowerContext, name: string) {
  return levelFeatures(context, name, 1, classProgression[name][0]);
}

export function buildProgression(start: string, classes: Record<number, string>, level: number, context: PowerContext,
  selections: Record<string, string>, initialChoices: PowerChoice[] = [], trainingSpecialties: Record<string, string> = {},
  creationBonuses: PowerSlot[] = [], resume?: { names: string[]; abilities: Entry[]; spells: Entry[]; patron?: string; path?: string },
  admission?: DistinctionAdmission, confirmedRequirements: Record<string, string> = {}) {
  const rows: ProgressionRow[] = [];
  const chosen: ProgressionChoice[] = [];
  const pickedNames = new Set(initialChoices.map(choice => powerKey(choice.name)));
  const acquiredSpells = [...(resume?.spells ?? []), ...initialChoices.flatMap(choice => choice.spell ? [choice.spell] : [])];
  const learnedSpells = new Set(initialChoices.flatMap(choice => choice.spell ? [powerKey(choice.spell.fields.name)] : []));
  let divinePowers = initialChoices.filter(choice => choice.ability?.fields.type === 'Concedido').length;
  const attributePowers = new Set(initialChoices.flatMap(choice =>
    choice.attributeIncrease ? [`${choice.attributeIncrease}:1`] : []));
  const names = [...(resume?.names ?? [])];
  const marks = distinctionMarks(resume?.abilities ?? []);
  const acquiredEntries = [...(resume?.abilities ?? []), ...initialChoices.flatMap(choice => choice.ability ? [choice.ability] : [])];
  let priorComplete = true;
  let lineage: string | undefined;
  let patron: string | undefined;
  let clericalChannel: Channel | undefined;
  let arcanePath: string | undefined;
  let blessedSuperior = false;
  const superiorCircles = new Set<number>();
  if (resume) {
    const previous = resume.abilities;
    const pathEntry = previous.find(entry => ['Bruxo', 'Mago', 'Feiticeiro'].includes(entry.fields.name));
    arcanePath = pathEntry?.fields.name ?? resume.path;
    lineage = lineageOptions.find(option => previous.some(entry => entry.fields.name === option.name))?.lineage;
    patron = resume.patron;
    clericalChannel = clericalChannels(context.deity).find(channel =>
      previous.some(entry => powerKey(entry.fields.name) === powerKey('Energia ' + channel)));
    divinePowers += previous.filter(entry => entry.fields.type === 'Concedido' && !entry.id.includes('sorcerer')).length;
    blessedSuperior = lineage === 'Abençoada' && context.known.has('heranca superior');
    const counts = new Map<string, number>();
    for (const name of names) {
      const count = (counts.get(name) ?? 0) + 1;
      counts.set(name, count);
      acquiredEntries.push(...levelFeatures(context, name, count, classProgression[name][count - 1]));
    }
    for (const entry of previous) {
      const increase = attributes.find(attribute =>
        powerKey(entry.fields.name) === powerKey('Aumento de Atributo · ' + attributeNames[attribute]));
      if (increase) attributePowers.add(`${increase}:${patamar(Number(entry.fields.acquiredLevel) || 1)}`);
      if (entry.fields.name.startsWith('Escola de magia · ')) chosen.push({
        ...choiceFromEntry(entry), school: entry.fields.name.slice('Escola de magia · '.length), schoolClass: entry.fields.group,
      });
    }
    for (const spell of resume.spells) {
      learnedSpells.add(powerKey(spell.fields.name));
      chosen.push({ ...choiceFromEntry(spell), ability: undefined, spell });
      if (blessedSuperior && spell.fields.castingClass === 'Arcanista' && spell.fields.category === 'Divina') {
        superiorCircles.add(Number.parseInt(spell.fields.circle, 10));
      }
    }
  }
  const previousChoices = chosen.length;
  for (let current = names.length + 1; current <= level; current++) {
    const name = current === 1 ? start : classes[current];
    if (!priorComplete || !name || !compatibleClasses(names).includes(name) ||
      (context.deity && !context.customDeity && needsDevotion(name) && !deityEligible(context.deity, {
        race: context.race ?? 'Humano', characterClass: name, duyshidakk: context.duyshidakk,
      }))) {
      rows.push({ level: current, name: priorComplete ? undefined : name, classLevel: 0, features: [], slots: [], complete: false });
      priorComplete = false;
      continue;
    }
    names.push(name);
    context.level = current;
    const classLevel = names.filter(selected => selected === name).length;
    const summary = classProgression[name][classLevel - 1];
    const features = levelFeatures(context, name, classLevel, summary);
    const distinctionPowers = [...marks].flatMap(([id, admitted]) => admitted < current
      ? (distinctionsById.get(id)?.powers ?? []).flatMap(distinctionPowerOptions).map(choiceFromEntry) : []);
    const choices: ClassSpellSlot[] = classLevelChoices(name, classLevel, summary, distinctionPowers);
    const distinction = !marks.size && current >= distinctionMinLevel && admission?.level === current
      ? distinctionsById.get(admission.id) : undefined;
    if (distinction) {
      marks.set(distinction.id, current);
      features.push(distinction.mark);
      context.known.add(powerKey(distinction.mark.fields.name));
    }
    acquiredEntries.push(...features);
    const addDevotionBenefits = () => {
      if (current > 1 && !context.customDeity) choices.push(...deityPowerSlots(context.deity, name).slice(divinePowers));
      if (!['Clérigo', 'Frade'].includes(name)) return;
      const channels = clericalChannels(context.deity);
      if (channels.length === 1) clericalChannel = channels[0];
      if (clericalChannel || (name === 'Clérigo' && context.deity !== pantheon)) return;
      choices.push({
        id: 'level-' + current + '-energia',
        label: 'Energia da devoção',
        options: channels.map(channel => choiceFromEntry({
          id: 'devoção-energia:' + channel, fields: {
            name: 'Energia ' + channel.toLowerCase(),
            description: 'Canaliza energia ' + channel.toLowerCase() + (context.deity === pantheon ? ' ao cultuar o Panteão.' : '.'),
            category: 'Habilidade de classe', type: 'Classe', group: name,
          },
        })),
      });
    };
    if (classLevel === 1 && needsDevotion(name)) {
      if (!context.deity && current > 1) {
        const alternative = devotionAlternative(name);
        const deities = [...(alternative ? [alternative] : []), ...deityGroups.flatMap(group => group.names)]
          .filter(deity => deityEligible(deity, { race: context.race ?? 'Humano', characterClass: name, duyshidakk: context.duyshidakk }));
        choices.push({ id: 'level-' + current + '-devoção', label: 'Devoção de ' + name, options: deities.map(deity => ({
          ...choiceFromEntry({ id: 'devoção:' + deity, fields: {
            name: deity, description: [deityDetails[deity]?.description, deityDetails[deity]?.obligations].filter(Boolean).join('\n\n'),
            category: 'Devoção',
          } }), devotion: deity,
        })) });
      } else addDevotionBenefits();
    }
    if (name === 'Frade' && classLevel === 5 && clericalChannel) {
      const gift = fradeGifts[clericalChannel];
      features.push({ id: `frade-dadiva:${clericalChannel}`, fields: {
        ...gift, category: 'Habilidade de classe', type: 'Classe', group: 'Frade', ...referenceAbilityCost(gift.description),
      } });
      context.known.add(powerKey(gift.name));
    }
    if (name === 'Vassalo') {
      if (classLevel === 1) {
        const existingSmith = (['Ofício', 'Ofício 2'] as const).find(skill => powerKey(context.specialties.get(skill) ?? '') === 'armeiro');
        const craft = existingSmith ?? (['Ofício', 'Ofício 2'] as const).find(skill => !context.trained.has(skill));
        choices.unshift({ id: `level-${current}-pajem`, label: 'Jovem Pajem · Perícia',
          options: [trainingOrBonus('Adestramento', context.trained, 2),
            ...(craft ? [trainingOrBonus(craft, context.trained, 2, 'Armeiro')] : [])] });
      }
      if (classLevel === 2) choices.unshift({ id: `level-${current}-valete`, label: 'Valete · Perícia',
        options: (['Diplomacia', 'Nobreza'] as const).map(skill => trainingOrBonus(skill, context.trained, 2)) });
      const fixedTraining = ({ 3: 'Cavalgar', 4: 'Intuição', 5: 'Percepção' } as Record<number, Skill>)[classLevel];
      if (fixedTraining) {
        const option = trainingOrBonus(fixedTraining, context.trained, 2);
        chosen.push(option);
        applyChoice(context, option);
      }
    }
    if ([5, 11, 17].includes(current) && context.known.has(powerKey(divineLibrary))) {
      choices.unshift(...trainingBenefitSlots(`level-${current}-biblioteca`, divineLibrary, 1));
    }
    const addSuperiorSpells = () => {
      if (!blessedSuperior) return;
      const maxCircle = Math.min(context.attributes.Sab, 1 + Math.floor(((context.classLevels.arcanista ?? 1) - 1) / 4), 5);
      for (let circle = 1; circle <= maxCircle; circle++) {
        if (superiorCircles.has(circle)) continue;
        const options = divineSpellsOfCircle(circle).filter(option => !learnedSpells.has(powerKey(option.name)))
          .map(spell => learnedClassSpell(spell, 'Arcanista'));
        if (options.length) choices.push({ label: `Magia de ${circle}º círculo · Herança Superior`, options });
        superiorCircles.add(circle);
      }
    };
    addSuperiorSpells();
    if (name === 'Arcanista' && classLevel === 2 && lineage === 'Abençoada' && patron) {
      const gifts = patronGifts(patron);
      if (gifts.length) choices.push({ label: 'Poder concedido da linhagem · aprovação do mestre', options: gifts });
    }
    const slots: ProgressionSlot[] = [];
    let classSpellSlotsAdded = false;
    for (let index = 0; index < choices.length || !classSpellSlotsAdded; index++) {
      if (index === choices.length) {
        classSpellSlotsAdded = true;
        const levelChoices = slots.flatMap(slot => slot.chosen ? [slot.chosen] : []);
        const bonusSchools = Number(levelChoices.some(choice => choice.name === 'Xamã Místico'));
        const bonusSpells = levelChoices.some(choice => choice.name === 'Conhecimento Mágico') ? 2 : 0;
        choices.push(...classSpellChoices(name, classLevel, arcanePath, lineage,
          context.known.has('heranca aprimorada'), blessedSuperior, chosen, bonusSchools, bonusSpells));
        if (current === 1) choices.push(...creationBonuses);
        if (index === choices.length) break;
      }
      const slot = choices[index];
      const id = slot.id ?? `level-${current}-${index}`;
      const requirementContext = name === 'Vassalo' && [7, 9].includes(classLevel) ? {
        ...context, classLevels: { ...context.classLevels, guerreiro: Math.max(context.classLevels.guerreiro ?? 0, classLevel),
          nobre: Math.max(context.classLevels.nobre ?? 0, classLevel) },
      } : context;
      const candidates = id.includes(':nimb-treino:') ? nimbTrainingOptions(id, context.trained) :
        typeof slot.options === 'function' ? slot.options() : slot.options;
      const options = candidates
        .filter(option => !option.spell || !learnedSpells.has(powerKey(option.spell.fields.name)))
        .filter(option => !isTrainingBenefitSlot(id) || !option.training || !context.trained.has(option.training))
        .map(option => {
          if (option.name === 'Canalizar Energia Positiva/Negativa' && name === 'Clérigo' && clericalChannel) {
            const powerName = 'Canalizar Energia ' + clericalChannel;
            const description = clericalChannel === 'Positiva'
              ? 'Ação padrão e PM à escolha. Em alcance curto, por PM gasto, cure 1d6 PV de criaturas vivas ou cause 1d6 de luz a mortos-vivos. Vontade (CD Sab) reduz o dano à metade.'
              : 'Ação padrão e PM à escolha. Em alcance curto, por PM gasto, cause 1d6 de trevas a criaturas vivas ou cure 1d6 PV de mortos-vivos. Vontade (CD Sab) reduz o dano à metade.';
            return { ...option, name: powerName, description, ability: option.ability && {
              ...option.ability, fields: { ...option.ability.fields, name: powerName, description, ...referenceAbilityCost(description) },
            } };
          }
          return lineageUpgrade(option, name === 'Arcanista' ? lineage : undefined);
        });
      const unavailable: Record<string, string> = {};
      const manual: Record<string, string[]> = {};
      for (const option of options) {
        const distinctionPower = option.ability?.fields.distinctionPower ? option.ability : undefined;
        const description = powerKey(option.description);
        const repeatable = /(?:pode|podem) escolher (?:este|esse) poder (?:quantas vezes|varias vezes|mais de uma vez)/.test(description);
        const attributeKey = `${option.attributeIncrease}:${patamar(current)}`;
        const checks = distinctionPower && distinctionRequirements(distinctionPower, requirementContext, acquiredEntries, acquiredSpells, arcanePath);
        const unmet = checks ? checks.unmet : unmetPowerRequirements(option.requirements, option.lineageGift ?
          { ...requirementContext, deity: patron } : requirementContext);
        if (checks?.manual.length) manual[option.id] = checks.manual;
        const alreadyPicked = distinctionPower && acquiredEntries.some(entry =>
          entry.fields.distinctionPower === distinctionPower.fields.distinctionPower && entry.fields.name === option.name);
        const restriction = distinctionPower && akzathRestriction(distinctionPower, acquiredEntries);
        if (option.attributeIncrease && attributePowers.has(attributeKey)) unavailable[option.id] = 'Este atributo já foi aumentado neste patamar.';
        else if (!repeatable && alreadyPicked) unavailable[option.id] = 'Poder já recebido.';
        else if (restriction) unavailable[option.id] = restriction;
        else if (!distinctionPower && !option.attributeIncrease && !option.training && !option.skillBonus && !option.spell && !option.school && !repeatable &&
          (pickedNames.has(powerKey(option.name)) || context.known.has(powerKey(option.name)))) unavailable[option.id] = 'Poder já recebido.';
        else if (option.training && !option.lineage && context.trained.has(option.training)) unavailable[option.id] = 'Perícia já treinada.';
        else if (option.proficiency && context.proficiency.has(option.proficiency)) unavailable[option.id] = 'Proficiência já recebida.';
        else if (unmet.length) unavailable[option.id] = `Pré-requisitos pendentes: ${unmet.join(', ')}`;
      }
      const selected = options.find(option => option.id === selections[id] && !unavailable[option.id] &&
        (!manual[option.id] || confirmedRequirements[id] === option.id));
      const picked = selected ? withTrainingSpecialty(selected, trainingSpecialties[id]) : undefined;
      if (picked) {
        chosen.push(picked);
        if (picked.ability) acquiredEntries.push(picked.ability);
        if (picked.spell) {
          learnedSpells.add(powerKey(picked.spell.fields.name));
          acquiredSpells.push(picked.spell);
        }
        if (picked.devotion) {
          context.deity = picked.devotion;
          addDevotionBenefits();
        }
        if (picked.id.startsWith('devoção-energia:')) clericalChannel = picked.id.split(':')[1] as Channel;
        pickedNames.add(powerKey(picked.name));
        if (picked.attributeIncrease) attributePowers.add(`${picked.attributeIncrease}:${patamar(current)}`);
        if (picked.ability?.fields.type === 'Concedido' && !picked.lineageGift) divinePowers++;
        if (['Bruxo', 'Mago', 'Feiticeiro'].includes(picked.name)) arcanePath = picked.name;
        if (picked.name === 'Feiticeiro') choices.push({ label: 'Linhagem do Feiticeiro', options: lineageOptions });
        if (picked.lineage) {
          lineage = picked.lineage;
          switch (lineage) {
            case 'Dracônica': choices.push({ label: 'Elemento da linhagem', options: dragonElements }); break;
            case 'Feérica': choices.push({ label: 'Magia da linhagem feérica', options: feySpells.map(spell => learnedClassSpell(spell, 'Arcanista')) }); break;
            case 'Rubra': choices.push({ label: 'Poder da Tormenta da linhagem', options: crimsonPowers }); break;
            case 'Abençoada': choices.push({ label: 'Divindade da linhagem', options: patrons },
              { label: 'Magia divina da linhagem', options: divineSpells.map(spell => learnedClassSpell(spell, 'Arcanista')) }); break;
          }
        }
        if (picked.patron) patron = picked.patron;
        if (lineage === 'Rubra' && picked.ability?.fields.type === 'Tormenta' &&
          (Math.max(0, context.tormenta - (context.known.has('heranca aprimorada') ? 1 : 0) -
            (context.known.has('heranca superior') ? 1 : 0)) % 2 === 0 || slot.label === 'Poder da Tormenta da linhagem')) {
          choices.push({ label: 'Atributo reduzido pela Tormenta', options: attributes.map(attribute => ({
            id: `crimson-loss:${picked.id}:${attribute}`, name: `${attributeNames[attribute]} –1`,
            description: 'A linhagem rubra pode aplicar a perda de Carisma da Tormenta a outro atributo.',
            fixedAttributeBonus: { attribute, amount: -1 },
          })) });
        }
        applyChoice(context, picked);
        if (picked.name.startsWith('Canalizar Energia ')) context.known.add('canalizar energia');
        if (picked.name === encyclopedicKnowledge) choices.push(...encyclopedicTrainingSlots(id));
        if (picked.name === nimbKnowledge) choices.push(...nimbTrainingSlots(id, context.trained));
        if (picked.name === divineLibrary) choices.push(...trainingBenefitSlots(id, divineLibrary, patamar(current)));
        if (picked.name === 'Teologia Aplicada') {
          const theologicalSkills = () => skills.filter(skill =>
            !chosen.some(choice => choice.id === 'frade-teologia:' + skill)).map(skill => choiceFromEntry({
            id: 'frade-teologia:' + skill, fields: {
              name: 'Teologia Aplicada · ' + skill, description: 'Em um teste dessa perícia que não seja ataque, gaste 1 PM para rolar novamente usando Religião.',
              category: 'Habilidade de classe', type: 'Classe', group: 'Frade', mana: '1',
            },
          }));
          for (const number of [1, 2]) choices.push({
            id: id + ':teologia:' + number, label: 'Teologia Aplicada · Perícia ' + number, options: theologicalSkills,
          });
        }
        if (picked.name === nobleEducation) {
          const nobleSkills = [...classTraining.Nobre.required, ...classTraining.Nobre.options, 'Ofício 2' as const];
          choices.push(...trainingBenefitSlots(id, nobleEducation, 2, nobleSkills));
        }
        if (lineage === 'Rubra' && ['Herança Aprimorada', 'Herança Superior'].includes(picked.name)) context.tormenta++;
        if (lineage === 'Abençoada' && picked.name === 'Herança Superior') {
          blessedSuperior = true;
          addSuperiorSpells();
        }
      }
      slots.push({ ...slot, id, options, chosen: picked, unavailable, manual });
    }
    priorComplete = slots.every(slot => !!slot.chosen || ((isTrainingBenefitSlot(slot.id) || slot.id.includes(':teologia:')) && slot.options.length === 0));
    rows.push({ level: current, name, classLevel, summary, features, slots, complete: priorComplete });
  }
  return { rows, names, chosen: chosen.slice(previousChoices), deity: context.deity, attributes: context.attributes, complete: rows.every(row => row.complete) };
}
