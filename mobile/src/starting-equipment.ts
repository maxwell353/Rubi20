import { inventoryCatalog, inventoryCategories } from './inventoryCatalog';
import type { Entry } from './sheet';

const armorIds = ['armadura-de-couro', 'couro-batido', 'gibao-de-peles'];
export const equipmentById = new Map(inventoryCatalog.map(item => [item.id, item]));

// Livro Básico (Jogo do Ano), p. 140. O primeiro nível usa 4d6.
export const startingWealth = [0, 300, 600, 1000, 2000, 3000, 5000, 7000, 10000, 13000,
  19000, 27000, 36000, 49000, 66000, 88000, 110000, 150000, 200000, 260000];

export const equipmentPrice = (item: Entry) => item.fields.price
  ? Number(item.fields.price.replace(/\./g, '').replace(',', '.')) : Infinity;

export const startingEquipmentCatalog = inventoryCatalog.filter(item => {
  const { category, subcategory } = item.fields;
  return category !== 'Poções e pergaminhos' && category !== 'Acessórios mágicos' &&
    !subcategory?.includes('Mágico') && Number.isFinite(equipmentPrice(item));
});

const shopCategories = new Set(startingEquipmentCatalog.map(item => item.fields.category));
export const startingEquipmentCategories = inventoryCategories.filter(category => shopCategories.has(category));

export const requiresEquipmentAdaptation = (item: Entry) => ['Arma', 'Armadura', 'Escudo', 'Vestuário'].includes(item.fields.category);
export const isHeavyArmor = (item?: Entry) => item?.fields.subcategory === 'Armaduras Pesadas';

const originFixed: Record<string, string[]> = {
  Fazendeiro: ['basic-arma-lanca'],
  Mateiro: ['basic-arma-arco-curto', 'basic-municao-flechas-20', 'basic-equipamento-de-aventura-barraca', 'basic-ferramentas-equipamento-de-viagem'],
  Nômade: ['basic-arma-bordao', 'basic-ferramentas-equipamento-de-viagem'],
  Taverneiro: ['basic-arma-clava'],
  'Caçador de Ratos': ['basic-arma-clava'],
  Carcereiro: ['basic-equipamento-de-aventura-algemas', 'basic-equipamento-de-aventura-lampiao'],
  'Ferreiro Militar': ['heroes-arma-martelo-leve'],
  'Ladrão de Túmulos': ['basic-arma-lanca', 'basic-equipamento-de-aventura-pe-de-cabra'],
  Náufrago: ['basic-arma-arco-curto', 'basic-municao-flechas-20'],
  Servo: ['basic-arma-bordao'],
};
const giftCategories = ['Arma', 'Armadura', 'Escudo', 'Ferramentas', 'Vestuário'];
const pricedItems = (maximum: number, categories = giftCategories) => inventoryCatalog.filter(item =>
  categories.includes(item.fields.category) && !item.fields.subcategory?.includes('Mágico') && equipmentPrice(item) <= maximum);

export function startingKit(firstClass: string | undefined, proficiencies: ReadonlySet<string>, origin?: string, spoils = false) {
  const weapon = (proficiency: string) => startingEquipmentCatalog.filter(({ fields }) =>
    fields.category === 'Arma' && fields.proficiency === proficiency);
  const armor = armorIds.map(id => equipmentById.get(`basic-armadura-${id}`)!);
  if (proficiencies.has('armaduras pesadas')) armor.push(equipmentById.get('basic-armadura-brunea')!);
  const choices = [{ id: 'simple', label: 'Arma simples', options: weapon('Simples') }];
  if (proficiencies.has('armas marciais')) choices.push({ id: 'martial', label: 'Arma marcial', options: weapon('Marcial') });
  if (!['Arcanista', 'Necromante'].includes(firstClass ?? '')) choices.push({ id: 'armor', label: 'Armadura', options: armor });
  const fixed = ['basic-equipamento-de-aventura-mochila', 'basic-equipamento-de-aventura-saco-de-dormir', 'basic-vestuario-traje-de-viajante'];
  if (proficiencies.has('escudos')) fixed.push('basic-escudo-escudo-leve');
  fixed.push(...(originFixed[origin ?? ''] ?? []));
  const originOptions: Record<string, Entry[]> = {
    Guarda: weapon('Marcial'), Soldado: weapon('Marcial'),
    Gladiador: [...weapon('Marcial'), ...weapon('Exótica')],
    Selvagem: weapon('Simples'),
    'Herói Camponês': [...weapon('Simples'), ...inventoryCatalog.filter(item =>
      item.fields.category === 'Ferramentas' && item.fields.name.startsWith('Instrumentos'))],
    'Cão de Briga': [equipmentById.get('basic-vestuario-manopla')!, ...weapon('Marcial')],
    Carcereiro: pricedItems(500, ['Arma']),
    'Citadino Abastado': pricedItems(500, ['Arma', 'Armadura', 'Ferramentas', 'Vestuário']),
    Insciente: pricedItems(100, ['Arma', 'Ferramentas']).filter(item =>
      item.fields.category !== 'Arma' || item.fields.proficiency === 'Simples'),
    Seguidor: pricedItems(100),
    Forasteiro: pricedItems(100),
    Trabalhador: ['maca', 'lanca'].map(id => equipmentById.get(`basic-arma-${id}`)!),
    Escravo: ['maca', 'lanca'].map(id => equipmentById.get(`basic-arma-${id}`)!),
  };
  if (origin && originOptions[origin]?.length) choices.push({
    id: `origin:${origin}`, label: `Equipamento de ${origin}`, options: originOptions[origin],
  });
  if (origin === 'Catador da Catástrofe') {
    const options = pricedItems(150, ['Equipamento de Aventura']);
    choices.push({ id: 'scavenged-1', label: 'Equipamento de aventura', options },
      { id: 'scavenged-2', label: 'Segundo equipamento de aventura', options });
  }
  if (spoils) choices.push({ id: 'spoils', label: 'Espólio', options: inventoryCatalog.filter(item => equipmentPrice(item) <= 2000) });
  return { choices, fixed };
}

export function equippedStartingItems(items: Entry[], equipped: Partial<Record<string, string>>): Entry[] {
  return items.map(item => ({
    ...item,
    fields: { ...item.fields, equipped: String(equipped[item.fields.category] === item.id) },
  }));
}

export function equipmentSkillPenalties(inventory: Entry[], proficiencies?: ReadonlySet<string>, wearer?: string) {
  const equipped = inventory.filter(({ fields }) => fields.equipped === 'true');
  const penalty = ({ fields }: Entry) => {
    const value = Math.abs(Number(fields.penalty?.replace('−', '-'))) || 0;
    return fields.upgradeTailoredTo && wearer && fields.upgradeTailoredTo.toLocaleLowerCase('pt-BR') !== wearer.toLocaleLowerCase('pt-BR') ?
      Number(fields.upgradeOtherPenalty) || 0 : value;
  };
  const maxPenalty = (category: string, items: Entry[]) =>
    Math.max(0, ...items.filter(item => item.fields.category === category).map(penalty));
  const unproficient = proficiencies ? equipped.filter(item =>
    item.fields.category === 'Armadura' && !proficiencies.has(isHeavyArmor(item) ? 'armaduras pesadas' : 'armaduras leves') ||
    item.fields.category === 'Escudo' && !proficiencies.has('escudos')) : [];
  return {
    armor: maxPenalty('Armadura', equipped), shield: maxPenalty('Escudo', equipped),
    unproficientArmor: maxPenalty('Armadura', unproficient) + maxPenalty('Escudo', unproficient),
    equipmentArmorPenalties: Object.fromEntries(['Acrobacia', 'Furtividade'].map(skill => {
      const applicable = equipped.filter(({ fields }) => !fields.upgradeIgnoreArmorSkill?.split('|').includes(skill));
      return [skill, maxPenalty('Armadura', applicable) + maxPenalty('Escudo', applicable)];
    })),
  };
}

export function equippedUpgradeDefense(inventory: Entry[]) {
  return inventory.reduce<{ label: string; value: number } | undefined>((best, item) => {
    const value = Number(item.fields.upgradeDefense) || 0;
    return item.fields.equipped === 'true' && value > (best?.value ?? 0) ? { label: item.fields.name, value } : best;
  }, undefined);
}
