import { limitHitPoints } from './hit-points';
import { callusedArmsDefenseLabel, creationCombat } from './creation-combat';
import { classVariants } from './character-options';
import { equippedModifiers } from './equipment-modifiers';
import { equippedUpgradeDefense, isHeavyArmor } from './starting-equipment';
import { emptyRaceSelection, racialEffects } from './race-rules';
import type { RaceSelection } from './race-rules';
import type { Entry, Resource } from './sheet';
import type { Attribute, SkillProfile } from './skills';
import { attributes as attributeKeys, effectiveAttribute } from './skills';

export type Combat = {
  hp: Resource; mp: Resource; defense: number; speed: string;
  temporary?: Partial<Record<'hp' | 'mp' | 'defense', number>>;
  manual?: Partial<Record<'hp' | 'mp' | 'defense' | 'speed', boolean>>;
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
  Frade: [12, 3, 6, 'Sab', 'Sab'],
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

function automaticSpeed(race: string | undefined, selection: RaceSelection | undefined, powers: string[],
  inventory: Entry[], origin?: string) {
  const hasAny = (names: string[]) => names.some(name => powers.includes(name));
  const slowChassis = ['Chassi de Carne', 'Chassi de Ferro', 'Chassi de Gelo Eterno', 'Chassi de Pedra', 'Chassi de Sucata'];
  const slow = hasAny(['Devagar e Sempre', 'Quase Anão', 'Pequeno e Rechonchudo', ...slowChassis]) ||
    (race === 'Duende' && ['Minúsculo', 'Pequeno'].includes(selection?.options.Tamanho ?? ''));
  const fast = hasAny(['Graça de Glórienn', 'Pernas Caprinas', 'Avantajado', 'Asas de Abutre', 'Patas Ligeiras',
    'Agarra-me Se Puderes', 'Velocista da Planície']);
  const heavyArmor = inventory.some(item => item.fields.category === 'Armadura' && item.fields.equipped === 'true' && isHeavyArmor(item));
  const ignoresArmor = hasAny(['Devagar e Sempre', 'Quase Anão', 'Chassi de Bronze', ...slowChassis]);
  let meters = fast ? 12 : slow ? 6 : 9;
  if (heavyArmor && !ignoresArmor) meters -= 3;
  if (origin === 'Mensageiro') meters += 3;
  if (hasAny(['Mais Alto e Mais Rápido'])) meters += 3;
  if (hasAny(['Indolente'])) meters -= 3;
  if (hasAny(['Devagar, Jovem!'])) meters -= 3;
  if (hasAny(['Vagaroso'])) meters /= 2;
  return Math.max(0, meters).toLocaleString('pt-BR') + ' m';
}

export function combatProfile(identity: { characterClass?: string; race?: string; raceSelection?: RaceSelection; classLevels?: string[]; origin?: string },
  profile: SkillProfile, inventory: Entry[], spellSettings: Record<string, string>, abilities: Entry[] = []) {
  const { characterClass, race, raceSelection } = identity;
  const { level } = profile;
  const equippedProfile = { ...profile, equipment: profile.equipment ?? equippedModifiers(inventory) };
  const attributes = Object.fromEntries(attributeKeys.map(attribute =>
    [attribute, effectiveAttribute(equippedProfile, attribute)])) as SkillProfile['attributes'];
  const baseClass = Object.entries(classVariants).find(([, variant]) => variant === characterClass)?.[0] ?? characterClass;
  const classStats = stats[characterClass ?? ''] ?? stats[baseClass ?? ''];
  const powers = racialEffects(race, raceSelection ?? emptyRaceSelection).powers.map(entry => entry.fields.name);
  const speed = automaticSpeed(race, raceSelection, [...powers, ...abilities.map(entry => entry.fields.name)], inventory, identity.origin);
  const has = (power: string) => powers.includes(power);
  const standardKey = classStats?.[3] ?? powers.map(power => racialCasting[power]).find(Boolean);
  const arcanistKey = baseClass === 'Arcanista' && characterClass !== 'Necromante' && spellSettings.arcanePath === 'Feiticeiro' ? 'Car' : standardKey;
  if (characterClass && identity.classLevels?.length && identity.classLevels[0] === characterClass && identity.classLevels.length === level) {
    const automatic = creationCombat(identity.classLevels, attributes, abilities, inventory, identity.origin, spellSettings.arcanePath);
    return { maxHP: automatic.hp.max, maxMP: automatic.mp.max, defense: automatic.defense, defenseParts: automatic.defenseParts, speed,
      magic: abilities.some(ability => ability.fields.name === 'Feiticeiro') && baseClass === 'Arcanista' ? 'Car' as const : arcanistKey };
  }
  const racialHP = (has('Duro como Pedra') ? level + 2 : 0) + (has('Quase Anão') ? level : 0) +
    (has('Vigor Brutal') ? attributes.For : 0);
  const maxHP = classStats ? Math.max(1, Math.max(1, classStats[0] + attributes.Con) +
    Math.max(1, classStats[1] + attributes.Con) * (level - 1) + racialHP) : 0;
  const combinedAbilities = abilities.concat(racialEffects(race, raceSelection ?? emptyRaceSelection).powers
    .filter(power => !abilities.some(ability => ability.fields.name === power.fields.name)));
  const automatic = classStats && characterClass && level > 0 ? creationCombat(Array(level).fill(characterClass),
    attributes, combinedAbilities, inventory, identity.origin, spellSettings.arcanePath) : undefined;
  const maxMP = automatic?.mp.max ?? 0;

  const equipped = inventory.filter(entry => entry.fields.equipped === 'true');
  const armor = equipped.filter(entry => entry.fields.category === 'Armadura')
    .sort((a, b) => defenseBonus(b) - defenseBonus(a))[0];
  const heavy = /pesada|cota de malha|loriga segmentada|couraça|armadura completa|meia armadura/i
    .test([armor?.fields.subcategory, armor?.fields.name, armor?.fields.description].filter(Boolean).join(' '));
  const shield = equipped.filter(entry => entry.fields.category === 'Escudo')
    .sort((a, b) => defenseBonus(b) - defenseBonus(a))[0];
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
  const defenseParts = [
    { label: 'Base', value: 10 },
    { label: heavy ? 'Atributo (armadura pesada)' : agility !== attributes.Des ? 'Carisma (Autoconfiança)' : 'Destreza',
      value: heavy ? Math.min(agility, Number(armor?.fields.upgradeDefenseAttribute) || 0) : agility },
    { label: armor?.fields.name || 'Armadura', value: armor ? defenseBonus(armor) : 0 },
    { label: shield?.fields.name || 'Escudo', value: shield ? Math.max(0, defenseBonus(shield)) : 0 },
    { label: 'Habilidades raciais', value: racialDefense },
    { label: thickSkin ? 'Casca Grossa' : 'Tanga de Peles', value: constitution },
    { label: 'Carapaça Kappa', value: kappa },
    { label: 'Habilidades de Bucaneiro', value: swashbuckler },
  ];
  const callusedArms = automatic?.defenseParts.find(part => part.label === callusedArmsDefenseLabel);
  if (callusedArms) defenseParts.push(callusedArms);
  const upgradedGear = equippedUpgradeDefense(inventory);
  if (upgradedGear) defenseParts.push(upgradedGear);
  const defense = defenseParts.reduce((sum, part) => sum + part.value, 0);
  return { maxHP, maxMP, defense, defenseParts, speed, magic: arcanistKey };
}

function defenseBonus(entry: Entry) {
  return Number(entry.fields.defense) || 0;
}

export function resolveCombat(saved: Combat | undefined, defaults: ReturnType<typeof combatProfile>): Combat {
  const manual = {
    ...(saved?.manual ?? { hp: !!saved?.hp.max, mp: !!saved?.mp.max, defense: !!saved && saved.defense !== 10 }),
    speed: saved?.manual?.speed ?? !!saved?.speed?.trim(),
  };
  function resolveResource(resource: Resource | undefined, max: number, override?: boolean): Resource {
    if (override && resource) return resource;
    return { max, current: max - (resource ? resource.max - resource.current : 0) };
  }
  const mp = resolveResource(saved?.mp, defaults.maxMP, manual.mp);
  return {
    hp: limitHitPoints(resolveResource(saved?.hp, defaults.maxHP, manual.hp)),
    mp: { ...mp, current: Math.max(0, mp.current) },
    defense: manual.defense && saved ? saved.defense : defaults.defense,
    speed: manual.speed && saved?.speed ? saved.speed : defaults.speed,
    manual,
    temporary: saved?.temporary,
  };
}
