import { catalogEquipmentModifiers, parseEquipmentModifiers } from './equipment-modifiers';
import { inventoryReference } from './inventoryCatalog';
import { availableInventoryUpgrades, inventoryUpgradePool, upgradePriceIncrease } from './masterLoot';
import type { MasterItemMode, Upgrade } from './masterLoot';
import { criticalProfile } from './sheet';
import type { Entry } from './sheet';
import { defaultProfile, signed, skills, skillTotal } from './skills';
import type { Skill } from './skills';

type AppliedUpgrade = { mode: MasterItemMode; name: string; detail?: string };
const addOnFields = ['name', 'description', 'damage', 'damageType', 'critical', 'range', 'defense', 'penalty', 'space', 'bonus'] as const;
const derivedFields = ['appliedUpgrades', 'upgradeBase', 'upgradeDefense', 'upgradeDefenseAttribute', 'upgradeSpellLimit',
  'upgradeSpellDC', 'upgradeIgnoreArmorSkill', 'upgradeDamageExtra', 'upgradeSkillModifiers', 'upgradeTailoredTo', 'upgradeOtherPenalty'];

export const upgradeLabels = { superior: 'Melhorias', magic: 'Encantamentos' };

function stored<T>(value: string | undefined, fallback: T): T {
  try {
    return value ? JSON.parse(value) as T : fallback;
  } catch {
    return fallback;
  }
}

export function appliedInventoryUpgrades(item: Entry) {
  return stored<AppliedUpgrade[]>(item.fields.appliedUpgrades, []);
}

export function editableInventoryItem(item: Entry): Entry {
  const base = stored<Entry['fields'] | undefined>(item.fields.upgradeBase, undefined);
  return base ? { ...item, fields: { ...item.fields, ...base } } : item;
}

const replacedUpgradeNames: Record<string, string> = {
  Pungente: 'Certeira',
  Atroz: 'Cruel',
  'Sob medida': 'Ajustada',
  Potencializador: 'Canalizador',
  'Magnífica': 'Formidável',
  Lancinante: 'Dilacerante',
  'Guardião': 'Defensor',
};

function upgradedName(baseName: string, applied: AppliedUpgrade[]) {
  const replaced = new Set(applied.map(upgrade => replacedUpgradeNames[upgrade.name]));
  const [first, ...others] = applied.filter(upgrade => !replaced.has(upgrade.name))
    .map(upgrade => upgrade.name.replace('Material especial · ', ''));
  return first ? [baseName + ' ' + first, ...others].join(' · ') : baseName;
}

export function withInventoryUpgradeName(item: Entry): Entry {
  if (!item.fields.upgradeBase) return item;
  const name = upgradedName(editableInventoryItem(item).fields.name, appliedInventoryUpgrades(item));
  return name === item.fields.name ? item : { ...item, fields: { ...item.fields, name } };
}

export function inventoryUpgradeChoices(item: Entry, mode: MasterItemMode) {
  const applied = appliedInventoryUpgrades(item).filter(upgrade => upgrade.mode === mode);
  return applied.length >= (mode === 'magic' ? 3 : 4) ? [] :
    availableInventoryUpgrades(mode, editableInventoryItem(item), applied.map(upgrade => upgrade.name));
}

export function suggestedUpgradeCost(item: Entry, mode: MasterItemMode, rule: Upgrade) {
  const applied = appliedInventoryUpgrades(item).filter(upgrade => upgrade.mode === mode).length;
  const quantity = Number(item.fields.quantity);
  const units = Number.isSafeInteger(quantity) && quantity > 0 ? quantity : 1;
  const multiplier = item.fields.category === 'Munição' ? 0.5 : 1;
  return (upgradePriceIncrease(mode, applied) + (rule.surcharge ?? 0)) * multiplier * units;
}

function parseCoins(text: string, unit: number) {
  const input = text.trim();
  const brazilian = /^\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(input);
  const normalized = (brazilian ? input.replace(/\./g, '') : input).replace(',', '.');
  if (!/^\d+(?:\.\d{1,2})?$/.test(normalized)) return undefined;
  const amount = Number(normalized) * unit;
  const rounded = Math.round(amount);
  return Number.isSafeInteger(rounded) && Math.abs(amount - rounded) < 0.000001 ? rounded : undefined;
}

export const upgradeCostInCopper = (text: string) => parseCoins(text, 10);
export const formatTibars = (copper: number) => (copper / 10).toLocaleString('pt-BR');

function tibarBalances(wallet: Record<string, string>) {
  const silver = parseCoins(wallet.TS?.trim() || '0', 10);
  const copper = parseCoins(wallet.TC?.trim() || '0', 1);
  const gold = parseCoins(wallet.TO?.trim() || '0', 100);
  if (silver === undefined || copper === undefined || gold === undefined || !Number.isSafeInteger(silver + copper + gold)) return undefined;
  return { silver, copper, gold };
}

export function tibarBalance(wallet: Record<string, string>) {
  const balances = tibarBalances(wallet);
  return balances && balances.silver + balances.copper + balances.gold;
}

export function payInventoryUpgrade(wallet: Record<string, string>, cost: number) {
  if (!Number.isSafeInteger(cost) || cost < 0) return undefined;
  if (!cost) return wallet;
  const balances = tibarBalances(wallet);
  if (!balances || cost > balances.silver + balances.copper + balances.gold) return undefined;
  const fromSilver = Math.min(cost, balances.silver);
  const fromCopper = Math.min(cost - fromSilver, balances.copper);
  const fromGold = Math.min(balances.gold, Math.ceil((cost - fromSilver - fromCopper) / 100) * 100);
  const change = fromSilver + fromCopper + fromGold - cost;
  return {
    ...wallet,
    ...(fromSilver || change >= 10 ? { TS: String((balances.silver - fromSilver + Math.floor(change / 10) * 10) / 10) } : {}),
    ...(fromCopper || change % 10 ? { TC: String(balances.copper - fromCopper + change % 10) } : {}),
    ...(fromGold ? { TO: String((balances.gold - fromGold) / 100) } : {}),
  };
}

const detailLabels: Record<string, string> = {
  Anticriatura: 'Tipo de criatura ou raça humanoide',
  Harmonizada: 'Habilidade de ataque',
  Harmonizado: 'Magia',
  Inscrito: 'Divindade',
  'Canônico': 'Divindade',
  Devotado: 'Poder concedido',
  Inquisidor: 'Divindade maior',
  'Sob medida': 'Nome do usuário',
  Aprimorado: 'Perícia beneficiada',
  Ajudante: 'Perícia beneficiada',
  Multifuncional: 'Outra perícia do mesmo atributo-chave',
  'Material especial · Couro de dragão': 'Tipo de dano do sopro',
};

export function inventoryUpgradeDetailLabel(name: string) {
  return detailLabels[name];
}

const normalizeText = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function skillUpgradeTarget(detail: string) {
  const parsed = parseEquipmentModifiers(detail + ' +1');
  return parsed && Object.keys(parsed).length === 1 ? skills.find(skill => skill in parsed) : undefined;
}

function itemSkillTargets(item: Entry) {
  const catalog = catalogEquipmentModifiers(item);
  const custom = parseEquipmentModifiers(item.fields.equipmentModifiers ?? '') ?? {};
  const description = normalizeText(item.fields.description ?? '');
  return skills.filter(skill => skill in catalog || skill in custom ||
    new RegExp('\\b' + normalizeText(skill) + '\\b').test(description));
}

const diceSteps = ['1', '1d2', '1d3', '1d4', '1d6', '1d8', '1d10', '1d12', '3d6', '4d6', '4d8', '4d10', '4d12'];
const damageAliases: Record<string, string> = { '2d4': '1d8', '2d6': '1d12', '3d4': '1d12' };
const heavierDamage: Record<string, string> = { '2d8': '3d8', '3d8': '4d8', '2d10': '3d10', '3d10': '4d10' };
const lowerDamage: Record<string, string> = {
  '2d4': '1d6', '2d6': '1d10', '3d4': '1d10', '2d8': '2d6', '2d10': '2d8', '3d8': '2d8', '3d10': '2d10',
};

function changeDamageStep(formula: string, amount: number) {
  return formula.replace(/^(?:\d+d\d+|1(?=$|[+-]))/i, dice => {
    const alias = damageAliases[dice] ?? dice;
    const index = diceSteps.indexOf(alias);
    return amount > 0 ? heavierDamage[dice] ?? (index < 0 ? dice : diceSteps[Math.min(diceSteps.length - 1, index + 1)]) :
      lowerDamage[dice] ?? (index < 0 ? dice : diceSteps[Math.max(0, index - 1)]);
  });
}

function increaseRange(text: string, amount: number) {
  if (!amount) return text;
  const ranges = ['Curto', 'Médio', 'Longo', 'Extremo'];
  if (/^\d+(?:[.,]\d+)?\s*m$/i.test(text)) {
    const steps = [9, 30, 90, 300];
    const meters = Number(text.replace(/\s*m$/i, '').replace(',', '.'));
    const index = steps.indexOf(meters);
    if (index >= 0) return `${steps[Math.min(steps.length - 1, index + amount)]}m`;
  }
  const index = ranges.findIndex(range => range.toLowerCase() === text.toLowerCase());
  return index < 0 ? text : ranges[Math.min(ranges.length - 1, index + amount)];
}

export function applyInventoryUpgrades(base: Entry, applied = appliedInventoryUpgrades(base)): Entry {
  const fields = { ...base.fields };
  for (const field of derivedFields) delete fields[field];
  if (!applied.length) return { ...base, fields };
  fields.catalogId ||= inventoryReference(base)?.id ?? '';
  fields.upgradeBase = JSON.stringify(Object.fromEntries(addOnFields.map(key => [key, base.fields[key] ?? ''])));
  fields.appliedUpgrades = JSON.stringify(applied);
  const active = new Set(applied.map(upgrade => upgrade.name));
  const has = (name: string) => active.has(name);
  const armor = fields.category === 'Armadura';
  const shield = fields.category === 'Escudo';
  const heavy = /pesada/i.test(fields.subcategory ?? '');
  const hasArmor = armor || shield;
  const material = (name: string) => has('Material especial · ' + name);
  const attack = (has('Pungente') ? 2 : Number(has('Certeira'))) +
    (has('Magnífica') || has('Energética') ? 4 : has('Formidável') ? 2 : 0) + (has('Esmagador') ? 2 : 0);
  const damageBonus = (has('Atroz') ? 2 : Number(has('Cruel'))) +
    (has('Magnífica') ? 4 : has('Formidável') || has('Esmagador') ? 2 : 0);
  if (attack) fields.bonus = signed((Number(fields.bonus) || 0) + attack);
  if (hasArmor) {
    const addedDefense = Number(has('Reforçada')) + (has('Guardião') ? 4 : has('Defensor') ? 2 : 0) +
      (material('Quitina Razza') || material('Couro de dragão') ? heavy ? 2 : 1 : 0);
    if (addedDefense) fields.defense = signed((Number(fields.defense) || 0) + addedDefense);
    const penaltyReduction = (has('Sob medida') ? 2 : Number(has('Ajustada'))) +
      (material('Mitral') ? 2 : 0) + Number(material('Casco de monstro')) - Number(has('Reforçada'));
    const originalPenalty = Math.abs(Number(fields.penalty?.replace('−', '-')) || 0);
    if (penaltyReduction) fields.penalty = String(-Math.max(0, originalPenalty - penaltyReduction));
    if (has('Sob medida')) {
      fields.upgradeTailoredTo = applied.find(upgrade => upgrade.name === 'Sob medida')?.detail ?? '';
      fields.upgradeOtherPenalty = String(Math.max(0, originalPenalty - penaltyReduction + 1));
    }
  }
  const wornDefense = Math.max(has('Defensora') || has('Vigilante') ? 2 : 0, has('Guarda') ? 1 : 0);
  fields.upgradeDefense = String(wornDefense);
  fields.upgradeDefenseAttribute = heavy ? String(material('Mitral') ? 2 : has('Delicada') || material('Casco de monstro') ? 1 : 0) : '';
  fields.upgradeSpellLimit = has('Potencializador') ? '2' : has('Canalizador') ? '1' : '';
  fields.upgradeSpellDC = has('Poderoso') ? '1' : '';
  fields.upgradeIgnoreArmorSkill = [has('Acrobático') && 'Acrobacia', has('Sombrio') && 'Furtividade'].filter(Boolean).join('|');
  if (has('Compacto')) fields.space = '0';
  else if (has('Discreto') || material('Mitral')) {
    const space = Number(fields.space?.replace(',', '.'));
    if (space > 1) fields.space = String(Math.max(1, space - Number(has('Discreto')) - Number(material('Mitral')))).replace('.', ',');
  }
  if (fields.category === 'Arma' || shield && (has('Espinhoso') || has('Esmagador'))) {
    const adjustedCritical = has('Maciça') || has('Precisa') || has('Ameaçadora') || material('Mitral');
    if (adjustedCritical) {
      const critical = criticalProfile(fields.critical);
      const margin = 21 - (21 - critical.margin) * (has('Ameaçadora') ? 2 : 1) - Number(has('Precisa')) - Number(material('Mitral'));
      fields.critical = `${Math.max(2, margin)}/x${critical.multiplier + Number(has('Maciça'))}`;
    }
    const steps = Number(material('Adamante') || material('Couraça de kaiju')) +
      Number(has('Espinhoso')) + Number(has('Esmagador')) - Number(has('Fósforo'));
    const initialDamage = fields.damage || (shield ? /pesado/i.test(fields.name) ? '1d6' : '1d4' : '');
    let damage = initialDamage;
    for (let step = 0; step < Math.abs(steps); step++) damage = changeDamageStep(damage, Math.sign(steps));
    if (damage) fields.damage = damage + (damageBonus ? signed(damageBonus) : '');
    const extras = [
      ['Congelante', '1d6 frio'], ['Corrosiva', '1d6 ácido'], ['Elétrica', '1d6 eletricidade'], ['Flamejante', '1d6 fogo'],
      ['Tumular', '1d8 trevas'], ['Cristalina', '1d6 luz'], ['Piedosa', '1d8 não letal'],
      ['Material especial · Gelo eterno', '2 frio'], ['Material especial · Cristal de sol', '2 fogo'],
    ].filter(([name]) => has(name)).map(([, value]) => '+' + value);
    fields.upgradeDamageExtra = extras.join(' · ');
    if (has('Energética')) fields.damageType = 'Essência';
    if (has('Arremesso') && !fields.range) fields.range = 'Curto';
    else fields.range = increaseRange(fields.range ?? '', Number(has('Arremesso')) +
      Number(has('Mira telescópica')) + Number(has('Caçadora') && fields.purpose === 'À distância'));
  }
  if (fields.category === 'Munição' && has('Fósforo') && fields.damage) fields.damage = changeDamageStep(fields.damage, -1);
  if (has('Incendiária')) fields.upgradeDamageExtra = [fields.upgradeDamageExtra, '+1 fogo'].filter(Boolean).join(' · ');
  const skillBonuses: Partial<Record<Skill, number>> = {};
  const baseBonuses = parseEquipmentModifiers(fields.equipmentModifiers ?? '') ?? {};
  const referenceBonuses = catalogEquipmentModifiers(base);
  const addSkill = (skill: Skill, value: number, cumulative = false) => {
    const itemBonus = baseBonuses[skill] ?? referenceBonuses[skill] ?? 0;
    const current = skillBonuses[skill] ?? itemBonus;
    skillBonuses[skill] = cumulative || current * value < 0 ? current + value : value > 0 ? Math.max(current, value) : Math.min(current, value);
  };
  if (has('Banhado a ouro')) addSkill('Diplomacia', 2);
  if (has('Cravejado de gemas')) addSkill('Enganação', 2);
  if (has('Macabro')) { addSkill('Intimidação', 2); addSkill('Diplomacia', -2); }
  if (has('Selada') || has('Protetor')) {
    const resistance = has('Protetor') ? 2 : 1;
    for (const skill of ['Fortitude', 'Reflexos', 'Vontade'] as const) addSkill(skill, resistance);
  }
  if (has('Acrobático')) addSkill('Acrobacia', 5);
  if (has('Sombrio')) addSkill('Furtividade', 5);
  if (has('Sombria')) addSkill('Furtividade', 2, true);
  if (has('Horrenda')) addSkill('Intimidação', 2);
  if (has('Cantante')) addSkill('Atuação', 2);
  if (has('Astuto')) { addSkill('Intuição', 5); addSkill('Percepção', 5); }
  if (hasArmor && material('Quitina Razza')) addSkill('Percepção', heavy ? 5 : 2);
  if (has('Autoritário')) addSkill('Intimidação', 2, true);
  if (has('Imaculado')) addSkill('Diplomacia', 2, true);
  if (has('Insinuante')) addSkill('Enganação', 2, true);
  for (const { name, detail } of applied) {
    if (!detail || (name !== 'Aprimorado' && name !== 'Ajudante')) continue;
    const skill = skillUpgradeTarget(detail);
    if (skill) addSkill(skill, name === 'Ajudante' ? 2 : 1, true);
  }
  const multifunction = applied.find(upgrade => upgrade.name === 'Multifuncional')?.detail;
  const extraSkill = multifunction ? skillUpgradeTarget(multifunction) : undefined;
  if (extraSkill) {
    const attribute = skillTotal(extraSkill, undefined, defaultProfile).attribute;
    const candidates = itemSkillTargets(base).filter(other =>
      other !== extraSkill && skillTotal(other, undefined, defaultProfile).attribute === attribute);
    const bonus = Math.max(0, ...candidates.map(other => skillBonuses[other] ?? baseBonuses[other] ?? referenceBonuses[other] ?? 0));
    if (bonus) addSkill(extraSkill, bonus);
  }
  fields.upgradeSkillModifiers = Object.entries(skillBonuses).map(([skill, bonus]) => skill + ' ' + signed(bonus)).join(', ');
  fields.name = upgradedName(base.fields.name, applied);
  const rules = new Map([
    ...inventoryUpgradePool('superior', base), ...inventoryUpgradePool('magic', base),
  ].map(rule => [rule.name, rule]));
  fields.description = [base.fields.description, ...applied.map(({ name, detail }) => {
    const rule = rules.get(name);
    return `${name}${detail ? ' (' + detail + ')' : ''}. ${rule?.effect ?? ''}${rule?.source ? ' (' + rule.source + ')' : ''}`.trim();
  })].filter(Boolean).join('\n\n');
  return { ...base, fields };
}

export function addInventoryUpgrade(item: Entry, mode: MasterItemMode, name: string, detail: string) {
  if (!inventoryUpgradeChoices(item, mode).some(rule => rule.name === name)) return undefined;
  const parameter = detail.trim();
  if (inventoryUpgradeDetailLabel(name) && !parameter) return undefined;
  if (['Aprimorado', 'Ajudante', 'Multifuncional'].includes(name)) {
    const skill = skillUpgradeTarget(parameter);
    if (!skill) return undefined;
    const targets = itemSkillTargets(editableInventoryItem(item));
    if (name === 'Multifuncional') {
      if (targets.includes(skill) || skill === 'Luta' || skill === 'Pontaria' ||
        !targets.some(other => skillTotal(other, undefined, defaultProfile).attribute === skillTotal(skill, undefined, defaultProfile).attribute)) return undefined;
    } else if (!targets.includes(skill)) return undefined;
  }
  return applyInventoryUpgrades(editableInventoryItem(item), [
    ...appliedInventoryUpgrades(item), { mode, name, detail: parameter || undefined },
  ]);
}

export function removeInventoryUpgrade(item: Entry, mode: MasterItemMode, name: string) {
  const base = editableInventoryItem(item);
  const remaining = appliedInventoryUpgrades(item).filter(upgrade => upgrade.mode !== mode || upgrade.name !== name);
  const rules = inventoryUpgradePool(mode, base);
  const names = remaining.filter(upgrade => upgrade.mode === mode).map(upgrade => upgrade.name);
  const invalid = rules.some(rule => names.includes(rule.name) && rule.requirement &&
    (['Outra melhoria', 'Outro encanto'].includes(rule.requirement) ? names.length === 1 :
      !rule.requirement.split('/').some(requirement => names.includes(requirement))));
  return invalid ? undefined : applyInventoryUpgrades(base, remaining);
}
