import { creationCombat } from './creation-combat';
import { classVariants } from './character-options';
import { emptyRaceSelection, racialEffects } from './race-rules';
import type { RaceSelection } from './race-rules';
import type { Entry, Resource } from './sheet';
import type { Attribute, SkillProfile } from './skills';

export type Combat = {
  hp: Resource; mp: Resource; defense: number; speed: string;
  manual?: Partial<Record<'hp' | 'mp' | 'defense', boolean>>;
};

type ClassStats = [firstHP: number, nextHP: number, mana: number, magic?: Attribute, manaAttribute?: Attribute];
// Livro Básico — Jogo do Ano, características de classe. Heróis de Arton, Treinador e classes variantes.
const stats: Record<string, ClassStats> = {
  Arcanista: [8, 2, 6, 'Int', 'Int'],
  Bárbaro: [24, 6, 3],
  Bardo: [12, 3, 4, 'Car', 'Car'],
  Bucaneiro: [16, 4, 3],
  Caçador: [16, 4, 4],
  Cavaleiro: [20, 5, 3],
  Clérigo: [16, 4, 5, 'Sab', 'Sab'],
  Druida: [16, 4, 4, 'Sab', 'Sab'],
  Guerreiro: [20, 5, 3],
  Inventor: [12, 3, 4],
  Ladino: [12, 3, 4],
  Lutador: [20, 5, 3],
  Nobre: [16, 4, 4],
  Paladino: [20, 5, 3, undefined, 'Car'],
  Treinador: [12, 3, 4],
  Burguês: [12, 3, 4],
  Ermitão: [12, 3, 4, 'Sab', 'Sab'],
  Magimarcialista: [16, 4, 4, 'Car', 'Car'],
  Santo: [20, 5, 4, undefined, 'Car'],
  Usurpador: [16, 4, 5, 'Car', 'Car'],
  Ventanista: [12, 3, 4, 'Int', 'Car'],
};

export const castingAttributes: Record<Attribute, string> = {
  For: 'Força', Des: 'Destreza', Con: 'Constituição', Int: 'Inteligência', Sab: 'Sabedoria', Car: 'Carisma',
};

const racialCasting: Partial<Record<string, Attribute>> = {
  'Amiga das Plantas': 'Sab', 'Cura das Águas': 'Sab', 'Fonte Sagrada': 'Sab',
  'Tatuagem Mística': 'Car', 'Canção dos Mares': 'Car', 'Magia das Fadas': 'Car', 'Instrumentista Mágico': 'Car',
  'Prática Arcana': 'Int',
};

export function combatProfile(identity: { characterClass?: string; race?: string; raceSelection?: RaceSelection; classLevels?: string[]; origin?: string },
  profile: SkillProfile, inventory: Entry[], spellSettings: Record<string, string>, abilities: Entry[] = []) {
  const { characterClass, race, raceSelection } = identity;
  const { level, attributes } = profile;
  const baseClass = Object.entries(classVariants).find(([, variant]) => variant === characterClass)?.[0] ?? characterClass;
  const classStats = stats[characterClass ?? ''] ?? stats[baseClass ?? ''];
  const powers = racialEffects(race, raceSelection ?? emptyRaceSelection).powers.map(entry => entry.fields.name);
  const has = (power: string) => powers.includes(power);
  const standardKey = classStats?.[3] ?? powers.map(power => racialCasting[power]).find(Boolean);
  const arcanistKey = baseClass === 'Arcanista' && characterClass !== 'Necromante' && spellSettings.arcanePath === 'Feiticeiro' ? 'Car' : standardKey;
  if (characterClass && identity.classLevels?.length && identity.classLevels[0] === characterClass && identity.classLevels.length === level) {
    const automatic = creationCombat(identity.classLevels, profile.attributes, abilities, inventory, identity.origin);
    return { maxHP: automatic.hp.max, maxMP: automatic.mp.max, defense: automatic.defense,
      magic: abilities.some(ability => ability.fields.name === 'Feiticeiro') && baseClass === 'Arcanista' ? 'Car' as const : arcanistKey };
  }
  const manaKey = baseClass === 'Arcanista' ? arcanistKey : classStats?.[4];
  const racialHP = (has('Duro como Pedra') ? level + 2 : 0) + (has('Quase Anão') ? level : 0) +
    (has('Vigor Brutal') ? attributes.For : 0);
  const racialMP = (has('Sangue Mágico') ? level : 0) + (has('Sangue Élfico') ? Math.ceil(level / 2) : 0);
  const maxHP = classStats ? Math.max(1, Math.max(1, classStats[0] + attributes.Con) +
    Math.max(1, classStats[1] + attributes.Con) * (level - 1) + racialHP) : 0;
  const maxMP = classStats ? Math.max(0, classStats[2] * level + (manaKey ? attributes[manaKey] : 0) + racialMP) : 0;

  const equipped = inventory.filter(entry => entry.fields.equipped === 'true');
  const armor = equipped.filter(entry => entry.fields.category === 'Armadura')
    .sort((a, b) => defenseBonus(b) - defenseBonus(a))[0];
  const heavy = /pesada|cota de malha|loriga segmentada|couraça|armadura completa|meia armadura/i
    .test([armor?.fields.subcategory, armor?.fields.name, armor?.fields.description].filter(Boolean).join(' '));
  const shield = Math.max(0, ...equipped.filter(entry => entry.fields.category === 'Escudo').map(defenseBonus));
  const racialDefense = Number(has('Couro Rígido')) + Number(has('Reptiliano')) + Number(has('Paquidérmico')) +
    Number(has('Presentes de Sszzaas')) + 2 * (Number(has('Chassi de Ferro')) + Number(has('Peças Metálicas')) + Number(has('Escamas Elementais')));
  const thickSkin = baseClass === 'Lutador' && level >= 3 && !heavy;
  const fur = characterClass === 'Machado de Pedra' && !armor;
  const constitution = thickSkin ? Math.min(attributes.Con, level) + Math.floor((level - 3) / 4) :
    fur ? attributes.Con + (level >= 3 ? 1 + Math.floor((level - 3) / 4) : 0) : 0;
  const kappa = has('Carapaça Kappa') && !heavy ? thickSkin || fur ? 2 : Math.min(attributes.Con, level) : 0;
  const swashbuckler = baseClass === 'Bucaneiro' && !heavy ?
    Math.min(attributes.Car, level) + (level >= 3 ? 1 + Math.floor((level - 3) / 4) : 0) : 0;
  const agility = characterClass === 'Nobre' ? Math.max(attributes.Des, attributes.Car) : attributes.Des;
  const defense = 10 + (heavy ? Math.min(0, agility) : agility) + (armor ? defenseBonus(armor) : 0) + shield +
    racialDefense + constitution + kappa + swashbuckler;
  return { maxHP, maxMP, defense, magic: arcanistKey };
}

function defenseBonus(entry: Entry) {
  return Number(entry.fields.defense) || 0;
}

export function resolveCombat(saved: Combat | undefined, defaults: ReturnType<typeof combatProfile>): Combat {
  const manual = saved?.manual ?? { hp: !!saved?.hp.max, mp: !!saved?.mp.max, defense: !!saved && saved.defense !== 10 };
  function resolveResource(resource: Resource | undefined, max: number, override?: boolean): Resource {
    if (override && resource) return resource;
    return { max, current: max - (resource ? resource.max - resource.current : 0) };
  }
  const mp = resolveResource(saved?.mp, defaults.maxMP, manual.mp);
  return {
    hp: resolveResource(saved?.hp, defaults.maxHP, manual.hp),
    mp: { ...mp, current: Math.max(0, mp.current) },
    defense: manual.defense && saved ? saved.defense : defaults.defense,
    speed: saved?.speed ?? '',
    manual,
  };
}
