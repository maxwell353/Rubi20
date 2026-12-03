import { inventoryCatalog, inventoryReference } from './inventoryCatalog';
import { appliedInventoryUpgrades } from './inventory-upgrades';
import { powerKey } from './power-requirements';
import { partnerRanks } from './partners';
import { attackTest, criticalDamage, criticalProfile } from './sheet';
import type { Entry } from './sheet';
import { effectiveAttribute, signed, skills, skillTotal } from './skills';
import type { Skill, SkillProfile, SkillValue } from './skills';

const weaponBases = new Map(inventoryCatalog.filter(item => item.fields.category === 'Arma' && item.fields.purpose)
  .map(item => [powerKey(item.fields.name), item.fields]));

export function weaponGripLabel(item: Entry) {
  if (item.fields.category !== 'Arma') return '';
  const grip = item.fields.grip || weaponBases.get(powerKey(inventoryReference(item)?.fields.baseItemName ?? ''))?.grip;
  return grip === 'Leve' ? 'Leve (uma mão)' : grip === 'Dupla' ? 'Dupla (duas mãos)' : grip ?? '';
}
const proficiencyGroups: Record<string, string> = { marcial: 'armas marciais', 'arma de fogo': 'armas de fogo' };
const partnerDamageDice: Record<string, string[]> = {
  Atirador: ['1d6', '1d10', '2d8'],
  Fortão: ['1d8', '1d12', '3d6'],
  Assassino: ['1d6', '1d6', '2d6'],
  Grifo: ['1d8', '1d8', '1d8'],
  Gorlogg: ['1d6', '1d10', '2d8'],
  'Lobo-das-cavernas': ['', '1d8', '1d8'],
  'Lobo comum': ['', '1d8', '1d8'],
  'Corcel de Kally': ['1d6', '1d8', '1d8'],
  Leão: ['1d6', '1d6', '1d10'],
};

function weaponPartnerBonuses(partners: Entry[], ranged: boolean) {
  let attack = 0;
  let attackSource = '';
  const damage: { id: string; label: string; dice: string }[] = [];
  for (const { id, fields } of partners) {
    const type = fields.category;
    const rank = Math.max(0, partnerRanks.findIndex(rank => rank === fields.rank));
    const value = type === 'Combatente' ? 2 + rank : type === 'Paladino Único' ? (rank === 2 ? 3 : 2) : 0;
    if (value > attack) { attack = value; attackSource = fields.name || type; }
    if (type !== 'Assassino' && (ranged ? type !== 'Atirador' : type === 'Atirador')) continue;
    const dice = partnerDamageDice[type]?.[rank];
    if (dice) damage.push({ id, dice, label: `${fields.name || type} +${dice} · ${type === 'Assassino' ? 'ataque furtivo' : '1 vez por rodada'}` });
  }
  return { attack, attackSource, damage };
}

export type WeaponAttackAdjustments = { attack?: string; damage?: string; partnerId?: string; magicalFencing?: boolean };

export function equippedWeaponAttack(weapon: Entry, profile: SkillProfile, training: Partial<Record<Skill, SkillValue>>,
  proficiencies: ReadonlySet<string>, abilities: Entry[], partners: Entry[] = [], adjustments: WeaponAttackAdjustments = {},
  inspiration = 0) {
  const reference = inventoryReference(weapon);
  const base = weaponBases.get(powerKey(reference?.fields.baseItemName ?? ''));
  const fields = { ...base, ...weapon.fields };
  const name = powerKey(reference?.fields.baseItemName || reference?.fields.name || weapon.fields.name);
  const ranged = fields.purpose === 'À distância';
  const thrown = ranged && /^(azagaia|bumerangue|chakram|shuriken|dardo|bola|rede)\b/.test(name);
  const standardSkill = skills.find(value => powerKey(value) === powerKey(fields.skill ?? '')) ?? (ranged ? 'Pontaria' : 'Luta');
  const knows = (name: string) => abilities.some(entry => powerKey(entry.fields.name) === name);
  const canUseMagicalFencing = inspiration > 0 && knows('esgrima magica') &&
    (fields.grip === 'Leve' || fields.grip === 'Uma mão') &&
    (fields.purpose === 'Corpo a corpo' && standardSkill === 'Luta' ||
      ranged && standardSkill === 'Pontaria' && knows('balada do atirador'));
  const skill = canUseMagicalFencing && adjustments.magicalFencing ? 'Atuação' : standardSkill;
  const finesse = !ranged && fields.grip === 'Leve' && abilities.some(entry => powerKey(entry.fields.name) === 'acuidade com arma');
  const skillValue = training[skill];
  const useDexterity = finesse && effectiveAttribute(profile, 'Des') > effectiveAttribute(profile, 'For');
  const skillResult = skillTotal(skill, useDexterity && skill === 'Luta' && !skillValue?.attribute ?
    { trained: false, ...skillValue, attribute: 'Des' } : skillValue, profile, false, ranged ? 'ranged' : 'melee');
  const condition = profile.conditionEffects;
  const blockedBy = condition?.unableToAct || (condition?.has('Paralisado') ? 'Paralisado' :
    condition?.has('Agarrado') && fields.grip !== 'Leve' ? 'Agarrado' : undefined);
  const proficiency = powerKey(fields.proficiency ?? '');
  const required = proficiencyGroups[proficiency] ?? (proficiency === 'exotica' ? name : '');
  const proficient = !required || proficiencies.has(required);
  const itemBonus = Number(fields.bonus) || 0;
  const partner = weaponPartnerBonuses(partners, ranged);
  const manualAttack = (adjustments.attack ?? '').trim();
  const manualDamage = (adjustments.damage ?? '').replace(/\s+/g, '');
  const validAttackAdjustment = !manualAttack || /^[+-]?\d{1,4}$/.test(manualAttack);
  const diceAdjustment = /^[+-]?(\d{0,2})d(\d{1,4})$/i.exec(manualDamage);
  const validDamageAdjustment = !manualDamage || /^[+-]?\d{1,4}$/.test(manualDamage) ||
    !!diceAdjustment && Number(diceAdjustment[1] || 1) > 0 && Number(diceAdjustment[2]) >= 2 && Number(diceAdjustment[2]) <= 1000;
  const bonus = skillResult.total + itemBonus + partner.attack + inspiration - (proficient ? 0 : 5);
  const manualAttackBonus = validAttackAdjustment ? Number(manualAttack) : 0;
  const baseDamage = fields.damage?.replace(/\s+/g, '') ?? '';
  const validDamage = /^[+-]?(?:\d*d\d+|\d+)(?:[+-](?:\d*d\d+|\d+))*$/i.test(baseDamage);
  const attribute = fields.attribute === 'Não' ? 0 : fields.attribute === 'Sim' || !ranged || thrown ?
    effectiveAttribute(profile, useDexterity ? 'Des' : 'For') : 0;
  const extras = (fields.upgradeDamageExtra ?? '').split(' · ').flatMap(extra => {
    const match = /^\+(\d+(?:d\d+)?)\b/i.exec(extra);
    return match ? ['+' + match[1]] : [];
  }).join('');
  const stats = criticalProfile(fields.critical);
  const addAttribute = attribute ? signed(attribute) : '';
  const upgrades = appliedInventoryUpgrades(weapon);
  const criticalBonus = upgrades.some(upgrade => upgrade.name === 'Dilacerante' || upgrade.name === 'Lancinante') ? '+10' : '';
  const partnerDice = partner.damage.find(option => option.id === adjustments.partnerId)?.dice;
  const extraDamage = extras + (partnerDice ? '+' + partnerDice : '') +
    (validDamageAdjustment && manualDamage ? (/^[+-]/.test(manualDamage) ? '' : '+') + manualDamage : '');
  return {
    ...stats, skill, proficient, itemBonus, partner, canUseMagicalFencing, validAttackAdjustment, validDamageAdjustment,
    blockedBy, conditionPenalty: skillResult.condition, manualAttackBonus,
    test: skillResult.available && validAttackAdjustment && !blockedBy ? attackTest(String(bonus)) : '',
    damage: validDamage && validDamageAdjustment ? baseDamage + addAttribute + extraDamage : '',
    critical: validDamage && validDamageAdjustment ? criticalDamage(baseDamage, stats.multiplier) + addAttribute + extraDamage + criticalBonus : '',
    damageTypes: [fields.damageType, fields.upgradeDamageExtra].filter(Boolean).join(' · '),
  };
}
