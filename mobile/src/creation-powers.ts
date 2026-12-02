import { isCollectiveDevotion } from './devotion-rules';
import { abilityCatalog } from './abilityCatalog';
import { classFeatures } from './class-features';
import { deityGroups } from './character-options';
import { deityDetails } from './deity-details';
import { startingEquipmentCatalog } from './starting-equipment';
import { spellCatalog } from './spellCatalog';
import { raceRules } from './race-rules';
import type { RaceSelection } from './race-rules';
import type { Entry } from './sheet';
import { defaultProfile, isCraft, skills, skillTotal } from './skills';
import type { Skill, SkillProfile } from './skills';
import { skillHelp } from './skillHelp';

export type PowerChoice = {
  id: string;
  name: string;
  description: string;
  requirements?: string;
  training?: Skill;
  specialty?: string;
  attributePowerId?: string;
  skillBonus?: Skill;
  skillBonusAmount?: number;
  bonuses?: Skill[];
  spell?: Entry;
  school?: string;
  schoolClass?: string;
  lineage?: string;
  patron?: string;
  devotion?: string;
  lineageGift?: boolean;
  fixedAttributeBonus?: { attribute: keyof SkillProfile['attributes']; amount: number };
  charismaSkill?: Skill;
  ability?: Entry;
  size?: SkillProfile['size'];
  attributeIncrease?: keyof SkillProfile['attributes'];
  proficiency?: string;
};

export function withTrainingSpecialty(choice: PowerChoice, specialty?: string): PowerChoice | undefined {
  if (!choice.training || !isCraft(choice.training)) return choice;
  const name = choice.specialty ?? specialty?.trim();
  if (choice.specialty) return choice;
  return name ? { ...choice, specialty: name, name: choice.name.replace(choice.training, `Ofício (${name})`) } : undefined;
}

export type PowerSlot = { id: string; label: string; options: PowerChoice[] };

export function choiceFromEntry(entry: Entry): PowerChoice {
  const { name, description, requirements } = entry.fields;
  return { id: entry.id, name, description, requirements, ability: entry };
}

export function spellChoice(spell: Entry, attribute = 'Car'): PowerChoice {
  return { id: spell.id, name: spell.fields.name, description: spell.fields.description,
    spell: { ...spell, fields: { ...spell.fields, attribute } } };
}

export const generalPowerTypes = ['Combate', 'Destino', 'Magia', 'Tormenta'] as const;
export const generalPowers = abilityCatalog.filter(entry => generalPowerTypes.some(type => type === entry.fields.type))
  .map(choiceFromEntry);
const tormentaPowers = generalPowers.filter(choice => choice.ability?.fields.type === 'Tormenta');

const skillChoices: PowerChoice[] = skills.map(skill => ({
  id: `training:${skill}`, name: skill, description: skillHelp[skill], training: skill,
}));
export const encyclopedicKnowledge = 'Conhecimento Enciclopédico';
export function encyclopedicTrainingSlots(parent: string): PowerSlot[] {
  const options = skillChoices.filter(choice => skillTotal(choice.training!, undefined, defaultProfile).attribute === 'Int');
  return [1, 2].map(number => ({
    id: `${parent}:enciclopedico:${number}`, label: `${encyclopedicKnowledge} · Perícia ${number}`, options,
  }));
}
export const divineLibrary = 'Biblioteca Divina';
export const nobleEducation = 'Educação Privilegiada';
export function trainingBenefitSlots(parent: string, name: string, count: number, eligible: readonly Skill[] = skills): PowerSlot[] {
  const options = skillChoices.filter(choice => choice.training && eligible.includes(choice.training));
  return Array.from({ length: count }, (_, index) => ({
    id: `${parent}:treinamento:${index + 1}`, label: `${name} · Perícia ${index + 1}`, options,
  }));
}
export function isTrainingBenefitSlot(id: string) {
  return id.includes(':treinamento:') || id.includes(':enciclopedico:');
}

export function trainingOrBonus(skill: Skill, trained: ReadonlySet<Skill>, amount: number, specialty?: string): PowerChoice {
  const alreadyTrained = trained.has(skill);
  return {
    id: `vassalo-treino:${skill}`,
    name: `${specialty ? `Ofício (${specialty})` : skill}${alreadyTrained ? ` · +${amount}` : ''}`,
    description: alreadyTrained ? `Por já possuir treinamento, você recebe +${amount} nesta perícia.` : skillHelp[skill],
    ...(alreadyTrained ? { skillBonus: skill, skillBonusAmount: amount } : { training: skill, specialty }),
  };
}

export const nimbKnowledge = 'Só os Loucos Sabem';
// Livro Básico, Tabela 6-6. O índice zero corresponde ao resultado 2.
const randomSkillTable: Skill[] = [
  'Misticismo', 'Adestramento', 'Conhecimento', 'Enganação', 'Cura', 'Iniciativa', 'Intimidação',
  'Investigação', 'Reflexos', 'Atletismo', 'Percepção', 'Sobrevivência', 'Fortitude', 'Diplomacia',
  'Furtividade', 'Acrobacia', 'Intuição', 'Vontade', 'Luta', 'Jogatina', 'Nobreza', 'Religião', 'Guerra',
];
export function nimbTrainingOptions(id: string, trained: ReadonlySet<Skill>) {
  return randomSkillTable.map(skill => ({
    ...trainingOrBonus(skill, trained, 3), id: `${id}:${skill}`,
  }));
}

export function nimbTrainingSlots(parent: string, trained: ReadonlySet<Skill>): PowerSlot[] {
  return [1, 2].map(number => {
    const id = `${parent}:nimb-treino:${number}`;
    return { id, label: `${nimbKnowledge} · Rolagem ${number}`, options: nimbTrainingOptions(id, trained) };
  });
}

export function rollNimbSkill(id: string) {
  const roll = Math.floor(Math.random() * 12) + Math.floor(Math.random() * 12);
  return `${id}:${randomSkillTable[roll]}`;
}

const skillBonuses: PowerChoice[] = skills.map(skill => ({
  id: `bonus:${skill}`, name: `+2 em ${skill}`, description: skillHelp[skill], skillBonus: skill,
}));
const vulpineSkills = skillBonuses.filter(choice => {
  const attribute = skillTotal(choice.skillBonus!, undefined, defaultProfile).attribute;
  return attribute === 'Int' || attribute === 'Car';
});

const humanoidAncestries = [
  'Anão', 'Bugbear', 'Centauro', 'Ceratops', 'Dahllan', 'Elfo', 'Elfo-do-mar', 'Galokk', 'Gnoll', 'Goblin',
  'Hobgoblin', 'Hynne', 'Kliren', 'Meio-Elfo', 'Meio-orc', 'Minauro', 'Minotauro', 'Nagah', 'Nezumi', 'Ogro',
  'Orc', 'Pteros', 'Qareen', 'Sereia/Tritão', 'Tabrachi', 'Velocis', 'Voracis',
];
const inheritedPowers = humanoidAncestries.flatMap(race =>
  (raceRules[race].powers ?? []).map(([name, description, mana]) => ({
    ...choiceFromEntry({
      id: `inherited:${race}:${name}`,
      fields: {
        name, description, activation: mana ? 'Ativa' : 'Passiva', mana: mana ? String(mana) : '',
        category: 'Habilidade de raça', source: race,
      },
    }),
    name: `${name} · ${race}`, size: raceRules[race].size,
  })),
);

function mechanicalWonders(selection: RaceSelection): PowerChoice[] {
  const source = selection.options['Fonte de energia'];
  const powers = [
    { name: 'Adaptação Elemental', description: 'Quando sofre dano elemental, pode gastar 2 PM para ganhar RD 10 contra o mesmo tipo até o fim da cena.', mana: 2 },
    { name: 'Arma Acoplada', description: 'Uma arma integrada ao seu corpo não pode ser desarmada e você pode sacá-la como se tivesse Saque Rápido.' },
    { name: 'Dínamo de Mana', description: 'Escolha uma habilidade com custo em PM. Uma ação de movimento reduz em 1 PM o próximo uso dela até o fim do turno.' },
    { name: 'Pernas Aprimoradas', description: 'Por 2 PM, ganha +6m de deslocamento e +5 em Atletismo pela cena.', mana: 2 },
  ];
  if (['Água', 'Ar', 'Fogo', 'Terra'].includes(source)) powers.push({
    name: 'Arma Elemental', description: 'Ação de movimento e 2 PM para dar +1d6 de dano da sua fonte elemental à arma empunhada pela cena.', mana: 2,
  });
  if (source === 'Alquímica') powers.push({
    name: 'Reservatório Alquímico', description: 'Guarda até duas doses de preparados alquímicos para usar ou consumir como fonte de energia. Recarrega com uma ação completa.',
  });
  return powers.map(({ name, description, mana }) => choiceFromEntry({
    id: `mashin:${name}`,
    fields: { name, description, category: 'Habilidade de raça', activation: mana ? 'Ativa' : 'Passiva', mana: mana ? String(mana) : '' },
  }));
}

export function racialPowerSlots(race: string | undefined, selection: RaceSelection, origin?: string): PowerSlot[] {
  const slot = (id: string, label: string, options: PowerChoice[]) => ({ id, label, options });
  switch (race) {
    case 'Qareen':
      return [slot('qareen-tatuagem', 'Tatuagem Mística · Magia de 1º círculo (Carisma)', spellCatalog
        .filter(spell => spell.fields.circle === '1º' && ['Arcana', 'Divina', 'Universal'].includes(spell.fields.category))
        .map(spell => spellChoice(spell, 'Car')))];
    case 'Suraggel': {
      const heritage = selection.options['Herança planar'];
      if (heritage === 'Magika') return [slot('magika', 'Magia de Magika', spellCatalog
        .filter(spell => spell.fields.circle === '1º' && spell.fields.category === 'Arcana')
        .map(spell => spellChoice(spell, selection.options['Atributo-chave'] === 'Inteligência' ? 'Int' : 'Car')))];
      if (heritage === 'Werra' && selection.options['Proficiência de Werra'] === 'Duas armas exóticas') {
        const weapons = startingEquipmentCatalog.filter(item => item.fields.proficiency === 'Exótica').map(item => ({
          id: `werra:${item.id}`, name: `Proficiência · ${item.fields.name}`, description: item.fields.description,
          proficiency: item.fields.name.toLowerCase(),
          ability: { id: `werra:${item.id}`, fields: { name: `Proficiência · ${item.fields.name}`,
            category: 'Habilidade de raça', description: `Proficiência com ${item.fields.name} por Herança de Werra.`, activation: 'Passiva' } },
        }));
        return [slot('werra-1', 'Primeira arma exótica', weapons), slot('werra-2', 'Segunda arma exótica', weapons)];
      }
      const count = heritage === 'Pelágia' ? 3 : ['Deathok', 'Ramknal'].includes(heritage) ? 2 : 0;
      if (!count) return [];
      const eligible = heritage === 'Ramknal' ? ['Acrobacia', 'Enganação', 'Furtividade', 'Jogatina', 'Ladinagem'] : skills;
      const options = eligible.map(name => ({
        id: `heritage:${heritage}:${name}`, name, description: skillHelp[name as Skill],
        skillBonus: heritage === 'Deathok' ? name as Skill : undefined,
        ability: { id: `heritage:${heritage}:${name}`, fields: {
          name: `Herança de ${heritage} · ${name}`, category: 'Habilidade de raça', activation: heritage === 'Deathok' ? 'Passiva' : 'Ativa',
          mana: heritage === 'Deathok' ? '' : '1',
          description: heritage === 'Deathok' ? `+2 em ${name} pela Herança de Deathok.` :
            heritage === 'Pelágia' ? `Gaste 1 PM para escolher 10 em ${name}, exceto em ataques.` :
              `Gaste 1 PM para receber +5 em um teste de ${name}.`,
        } },
      }));
      return Array.from({ length: count }, (_, index) => slot(`planar-${index}`, `Perícia de ${heritage} · ${index + 1}`, options));
    }
    case 'Humano':
      return [slot('versatil-1', 'Versátil · Perícia', skillChoices),
        slot('versatil-2', 'Versátil · Perícia ou poder geral', [...skillChoices, ...generalPowers])];
    case 'Kliren':
      return [slot('hibrido', 'Híbrido · Perícia', skillChoices),
        slot('vanguardista', 'Vanguardista · Bônus de Ofício', skillBonuses.filter(choice => choice.skillBonus?.startsWith('Ofício')))];
    case 'Meio-orc':
      return [slot('adaptavel', 'Adaptável · Perícia', skillChoices)];
    case 'Ceratops':
      return [slot('tribal', 'Papel Tribal · Perícia', skillChoices.filter(choice =>
        choice.training && ['Cura', 'Intimidação', 'Ofício', 'Sobrevivência'].includes(choice.training)))];
    case 'Minauro':
      return [slot('plurivalente', 'Plurivalente · Poder geral', generalPowers)];
    case 'Meio-Elfo':
      return [slot('ambicao', 'Ambição Herdada · Poder geral ou de origem', [
        ...generalPowers,
        ...abilityCatalog.filter(entry => entry.fields.type === 'Origem' && entry.fields.group === origin).map(choiceFromEntry),
      ])];
    case 'Golem':
      return [slot('proposito', 'Propósito de Criação · Poder geral', generalPowers)];
    case 'Mashin':
      return [slot('proposito', 'Propósito de Criação · Poder geral', generalPowers),
        slot('mashin-1', 'Chassi Mashin · Perícia', skillChoices),
        slot('mashin-2', 'Chassi Mashin · Perícia ou maravilha mecânica', [...skillChoices, ...mechanicalWonders(selection)])];
    case 'Osteon':
    case 'Yidishan':
      return [slot('heranca', `${race === 'Osteon' ? 'Memória Póstuma' : 'Natureza Orgânica'} · Perícia ou poder`,
        [...skillChoices, ...generalPowers, ...inheritedPowers])];
    case 'Lefou':
      return [slot('deformidade-1', 'Deformidade · Bônus de perícia', skillBonuses),
        slot('deformidade-2', 'Deformidade · Bônus de perícia ou poder da Tormenta', [...skillBonuses, ...tormentaPowers])];
    case 'Kaijin':
      return [slot('terror', 'Terror Vivo · Poder da Tormenta', tormentaPowers)];
    case 'Moreau':
      return selection.options.Herança === 'Raposa' ? [
        slot('raposa-1', 'Esperteza Vulpina · Primeiro bônus', vulpineSkills),
        slot('raposa-2', 'Esperteza Vulpina · Segundo bônus', vulpineSkills),
      ] : [];
    default:
      return [];
  }
}

export function automaticRaceTraining(race?: string): Skill[] {
  return race === 'Hobgoblin' ? ['Guerra'] : [];
}

const divineClasses = ['Clérigo', 'Druida', 'Ermitão', 'Paladino', 'Santo', 'Frade'];

export function deityPowerSlots(deity: string | undefined, characterClass: string | undefined): PowerSlot[] {
  if (!deity || isCollectiveDevotion(deity) || !characterClass || characterClass === 'Usurpador') return [];
  const divine = divineClasses.includes(characterClass);
  const options = (deityDetails[deity]?.powers ?? []).filter(name => {
    if (name === 'Dom da Imortalidade') return ['Paladino', 'Santo'].includes(characterClass);
    if (name === 'Dom da Ressurreição') return ['Clérigo', 'Frade'].includes(characterClass);
    if (name === 'Exaltar Honra') return divine;
    if (name === 'Teurgista Místico') return classFeatures[characterClass]?.some(feature => feature.name === 'Magias');
    return true;
  }).flatMap(name => {
    const entry = abilityCatalog.find(power => power.fields.type === 'Concedido' && power.fields.name === name);
    if (!entry) return [];
    if (name === 'Dom da Ressurreição' && characterClass === 'Frade') return [choiceFromEntry({
      ...entry, fields: { ...entry.fields, description: entry.fields.description.replace(
        'Apenas clérigos podem escolher este poder.', 'Clérigos e frades de Thyatis podem escolher este poder.'),
      },
    })];
    return [choiceFromEntry(entry)];
  });
  const major = deityGroups[0].names.includes(deity);
  const count = Math.min(options.length, divine && major ? 2 : 1);
  return Array.from({ length: count }, (_, index) => ({
    id: `deity-${index}`, label: count === 1 ? 'Poder concedido' : `Poder concedido ${index + 1}`, options,
  }));
}
