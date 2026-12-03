import { inventoryReference } from './inventoryCatalog';
import type { Entry } from './sheet';
import { skills } from './skills';
import type { Attribute, Skill } from './skills';

type Target = Attribute | Skill;
type Modifiers = Partial<Record<Target, number>>;

// Modificadores gerais das descrições do catálogo. Bônus para usos específicos
// de uma perícia não alteram o total exibido na ficha.
const catalogModifiers: Record<string, Modifiers> = {
  'basic-armadura-armadura-acolchoada': { Fortitude: 2 },
  'basic-magico-amuleto-da-robustez': { Con: 2 },
  'basic-magico-brincos-da-sagacidade': { Int: 1 },
  'basic-magico-cinto-da-forca-do-gigante': { For: 2 },
  'basic-magico-cinto-do-campeao': { For: 1 },
  'basic-magico-coroa-majestosa': { Car: 2 },
  'basic-magico-couraca-do-comando': { Car: 1 },
  'basic-magico-estola-da-serenidade': { Sab: 2 },
  'basic-magico-luvas-da-delicadeza': { Des: 1 },
  'basic-magico-manoplas-da-forca-do-ogro': { For: 1 },
  'basic-magico-manto-do-fascinio': { Car: 1 },
  'basic-magico-manto-do-morcego': { Furtividade: 5 },
  'basic-magico-pingente-da-sensatez': { Sab: 1 },
  'basic-magico-pulseiras-da-celeridade': { Des: 2 },
  'basic-magico-tiara-da-sapiencia': { Int: 2 },
  'basic-magico-torque-do-vigor': { Con: 1 },
  'basic-vestuario-bandana': { Intimidação: 1 },
  'basic-vestuario-camisa-bufante': { Atuação: 1 },
  'basic-vestuario-capa-esvoacante': { Enganação: 1 },
  'basic-vestuario-capa-pesada': { Fortitude: 1 },
  'basic-vestuario-farrapos-de-ermitao': { Adestramento: 2, Diplomacia: -2 },
  'basic-vestuario-gorro-de-ervas': { Vontade: 1 },
  'basic-vestuario-luva-de-pelica': { Ladinagem: 1 },
  'basic-vestuario-manto-eclesiastico': { Religião: 1 },
  'basic-vestuario-robe-mistico': { Misticismo: 1 },
  'basic-vestuario-sapatos-de-camurca': { Acrobacia: 1 },
  'basic-vestuario-tabardo': { Diplomacia: 1 },
  'basic-vestuario-veste-de-seda': { Reflexos: 1 },
  'gods-vestuario-tonsura': { Intimidação: -5 },
  'heroes-arma-serrilheira': { Diplomacia: -2, Enganação: -2 },
  'heroes-armadura-cota-de-moedas': { Diplomacia: 2 },
  'heroes-ferramentas-apito-de-caca': { Adestramento: 1 },
  'heroes-magico-anel-da-beleza-ilusoria': { Adestramento: 5, Atuação: 5, Diplomacia: 5, Enganação: 5, Jogatina: 5 },
  'heroes-magico-bracadeiras-da-forca-do-colosso': { For: 4 },
  'heroes-magico-cinto-da-leveza-graciosa': { Acrobacia: 5 },
  'heroes-magico-colar-da-perseveranca': { Vontade: 5 },
  'heroes-magico-couraca-do-guardiao-celeste': { Car: 1 },
  'heroes-magico-escudo-da-luz-estelar': { Percepção: 5 },
  'heroes-magico-escudo-da-natureza-viva': { Fortitude: 2 },
  'heroes-magico-ocarina-da-melodia-distante': { Atuação: 2 },
  'heroes-vestuario-oculos-de-aeronauta': { Pilotagem: 1 },
  'threats-armadura-armadura-de-ossos': { Intimidação: 1 },
  'threats-armadura-veste-de-teia-de-aranha': { Furtividade: 5 },
};

const cumulativeItems = new Set(['heroes-arma-serrilheira', 'heroes-vestuario-oculos-de-aeronauta']);
export const catalogEquipmentModifiers = (entry: Entry): Modifiers => catalogModifiers[inventoryReference(entry)?.id ?? ''] ?? {};
const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const modifierTargets = new Map<string, Target>([
  ...skills.map(skill => [normalize(skill), skill] as const),
  ['força', 'For'], ['destreza', 'Des'], ['constituição', 'Con'],
  ['inteligência', 'Int'], ['sabedoria', 'Sab'], ['carisma', 'Car'],
].map(([name, target]) => [normalize(name), target as Target]));

export function parseEquipmentModifiers(text: string): Modifiers | undefined {
  const modifiers: Modifiers = {};
  if (!text.trim()) return modifiers;
  for (const part of text.split(/[,;\n]/)) {
    const match = /^(.+?)\s*([+\-−]\d{1,3})$/.exec(part.trim());
    const target = match && modifierTargets.get(normalize(match[1]));
    if (!target || !match || target in modifiers) return undefined;
    modifiers[target] = Number(match[2].replace('−', '-'));
  }
  return modifiers;
}

export function equippedModifiers(inventory: Entry[], takesDivineOrders = false, heavyArmorProficiency = false): Modifiers {
  const bonuses: Modifiers = {};
  const penalties: Modifiers = {};
  const cumulative: Modifiers = {};
  const cumulativeSources = new Set<string>();
  for (const entry of inventory) {
    if (entry.fields.equipped !== 'true' || Number(entry.fields.quantity) === 0) continue;
    const id = inventoryReference(entry)?.id ?? '';
    let modifiers = catalogModifiers[id];
    if (id === 'gods-vestuario-anel-eclesiastico' && takesDivineOrders) modifiers = { Diplomacia: 1, Intimidação: 1 };
    if (id === 'heroes-vestuario-elmo-leve' && !heavyArmorProficiency) modifiers = { Iniciativa: -2, Percepção: -2 };
    if (id === 'heroes-vestuario-elmo-pesado') {
      const penalty = heavyArmorProficiency ? -2 : -5;
      modifiers = { Iniciativa: penalty, Percepção: penalty };
    }
    const custom = entry.fields.equipmentModifiers;
    if (custom?.trim()) modifiers = parseEquipmentModifiers(custom) ?? modifiers;
    const upgrades = parseEquipmentModifiers(entry.fields.upgradeSkillModifiers ?? '');
    if (upgrades && Object.keys(upgrades).length) modifiers = { ...modifiers, ...upgrades };
    if (cumulativeItems.has(id)) {
      if (cumulativeSources.has(id)) continue;
      cumulativeSources.add(id);
      for (const [target, value] of Object.entries(modifiers ?? {}) as [Target, number][])
        cumulative[target] = (cumulative[target] ?? 0) + value;
      continue;
    }
    for (const [target, value] of Object.entries(modifiers ?? {}) as [Target, number][]) {
      if (value > 0) bonuses[target] = Math.max(bonuses[target] ?? 0, value);
      if (value < 0) penalties[target] = Math.min(penalties[target] ?? 0, value);
    }
  }
  const totals: Modifiers = {};
  for (const target of Object.keys({ ...bonuses, ...penalties, ...cumulative }) as Target[])
    totals[target] = (bonuses[target] ?? 0) + (penalties[target] ?? 0) + (cumulative[target] ?? 0);
  return totals;
}
