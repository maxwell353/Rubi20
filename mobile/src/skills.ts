import { conditionSkillPenalty } from './condition-effects';
import type { ConditionEffects } from './condition-effects';

export const attributes = ['For', 'Des', 'Con', 'Int', 'Sab', 'Car'] as const;
export type Attribute = (typeof attributes)[number];
export const sizes = ['Minúsculo', 'Pequeno', 'Médio', 'Grande', 'Enorme', 'Colossal'] as const;
type Size = (typeof sizes)[number];
export type SkillProfile = {
  level: number;
  attributes: Record<Attribute, number>;
  racialModifiers?: Record<Attribute, number>;
  equipment?: Partial<Record<Attribute | Skill, number>>;
  equipmentArmorPenalties?: Partial<Record<Skill, number>>;
  conditionEffects?: ConditionEffects;
  ageComplications?: ReadonlySet<string>;
  nimbDevotee?: boolean;
  armor: number;
  shield: number;
  unproficientArmor?: number;
  size: Size;
};
export const defaultProfile: SkillProfile = {
  level: 1, attributes: { For: 0, Des: 0, Con: 0, Int: 0, Sab: 0, Car: 0 },
  armor: 0, shield: 0, size: 'Médio',
};

const definitions = {
  Acrobacia: 'Des', Adestramento: 'Car', Atletismo: 'For', Atuação: 'Car',
  Cavalgar: 'Des', Conhecimento: 'Int', Cura: 'Sab', Diplomacia: 'Car', Enganação: 'Car',
  Fortitude: 'Con', Furtividade: 'Des', Guerra: 'Int', Iniciativa: 'Des', Intimidação: 'Car',
  Intuição: 'Sab', Investigação: 'Int', Jogatina: 'Car', Ladinagem: 'Des', Luta: 'For',
  Misticismo: 'Int', Nobreza: 'Int', Ofício: 'Int', 'Ofício 2': 'Int', Percepção: 'Sab',
  Pilotagem: 'Des', Pontaria: 'Des', Reflexos: 'Des', Religião: 'Sab', Sobrevivência: 'Sab', Vontade: 'Sab',
} as const;
export type Skill = keyof typeof definitions;
export const skills = Object.keys(definitions) as Skill[];
export const skillBaseAttribute = (skill: Skill): Attribute => definitions[skill];
const requiresTraining = new Set<Skill>([
  'Adestramento', 'Atuação', 'Conhecimento', 'Guerra', 'Jogatina', 'Ladinagem', 'Misticismo', 'Nobreza', 'Ofício', 'Ofício 2', 'Pilotagem', 'Religião',
]);
const armorSkills = new Set<Skill>(['Acrobacia', 'Furtividade', 'Ladinagem']);
const stealthBySize: Record<Size, number> = { Minúsculo: 5, Pequeno: 2, Médio: 0, Grande: -2, Enorme: -5, Colossal: -10 };

export type SkillPart = 'half' | 'attributeValue' | 'training' | 'other';
export type SkillValue = {
  trained: boolean;
  attribute?: Attribute;
  other?: number;
  specialty?: string;
  bonus?: string;
  overrides?: Partial<Record<SkillPart, number>>;
};
export const isCraft = (skill: Skill) => skill === 'Ofício' || skill === 'Ofício 2';
// Especialidades citadas no Livro Básico, Heróis de Arton e Ameaças de Arton.
export const craftSpecialties = ['Alfaiate', 'Alquimista', 'Armeiro', 'Artesão', 'Barbeiro', 'Carpinteiro',
  'Coureiro', 'Cozinheiro', 'Engenhoqueiro', 'Escriba', 'Fazendeiro', 'Joalheiro', 'Minerador',
  'Pedreiro', 'Pescador', 'Serviçal'];

export function skillRestrictions(skill: Skill) {
  return [
    requiresTraining.has(skill) && 'Somente treinada',
    armorSkills.has(skill) && 'Penalidade de armadura',
    skill === 'Atletismo' && 'Penalidade de armadura ao nadar',
  ].filter(Boolean).join(' · ');
}

export const signed = (value: number) => value < 0 ? String(value) : '+' + value;

export const effectiveAttribute = (profile: SkillProfile, attribute: Attribute) =>
  profile.attributes[attribute] + (profile.equipment?.[attribute] ?? 0);

export function skillTotal(skill: Skill, value: SkillValue | undefined, profile: SkillProfile, swimming = false, attack?: 'melee' | 'ranged') {
  const attribute = value?.attribute ?? skillBaseAttribute(skill);
  const baseAttributeValue = value?.overrides?.attributeValue ?? profile.attributes[attribute];
  const attributeValue = baseAttributeValue + (profile.equipment?.[attribute] ?? 0);
  const conditionBlocked = skill === 'Reflexos' && !!profile.conditionEffects?.has('Indefeso');
  const available = !conditionBlocked && (!requiresTraining.has(skill) || !!value?.trained);
  const age = profile.ageComplications;
  const devotionPenalty = profile.nimbDevotee && attribute === 'Car' ? 5 : 0;
  const half = value?.overrides?.half ?? (age?.has('Turrão') && !value?.trained ? 0 : Math.floor(profile.level / 2));
  const agePenalty =
    (age?.has('Catarata') && (skill === 'Percepção' || skill === 'Pontaria') ? 5 : 0) +
    (age?.has('Dedos Trêmulos') && (skill === 'Luta' || skill === 'Pontaria') ? 2 : 0) +
    (age?.has('Definhamento') && skill === 'Fortitude' ? 5 : 0) +
    (age?.has('Juntas Duras') && (skill === 'Acrobacia' || skill === 'Reflexos') ? 5 : 0) +
    (age?.has('No Meu Tempo...') && (skill === 'Intuição' || skill === 'Vontade') ? 5 : 0) +
    (age?.has('Rabugento') && attribute === 'Car' && skill !== 'Intimidação' ? 5 : 0);
  const training = value?.overrides?.training ?? (value?.trained ? (profile.level >= 15 ? 6 : profile.level >= 7 ? 4 : 2) : 0);
  const appliesArmor = armorSkills.has(skill) || (skill === 'Atletismo' && swimming);
  const armor = appliesArmor
    ? profile.equipmentArmorPenalties?.[skill] ?? profile.armor + profile.shield :
      attribute === 'For' || attribute === 'Des' ? profile.unproficientArmor ?? 0 : 0;
  const condition = conditionSkillPenalty(profile.conditionEffects, skill, attribute, attack) +
    (appliesArmor ? profile.conditionEffects?.armorPenalty ?? 0 : 0);
  const size = skill === 'Furtividade' ? stealthBySize[profile.size] : 0;
  // The old editor stored a total. At the default profile only the training bonus needs to be subtracted.
  const other = value?.overrides?.other ?? value?.other ?? (value?.bonus === undefined ? 0 : Number(value.bonus) - (value.trained ? 2 : 0));
  const equipment = profile.equipment?.[skill] ?? 0;
  return { available, conditionBlocked, attribute, baseAttributeValue, attributeValue, half, training, armor, size, other, equipment, condition, agePenalty, devotionPenalty,
    total: available ? half + attributeValue + training + other + size + equipment - armor - condition - agePenalty - devotionPenalty : 0 };
}
