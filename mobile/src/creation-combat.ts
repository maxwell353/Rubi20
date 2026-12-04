import { classVariants } from './character-options';
import { randomDuendeAbility } from './race-rules';
import { powerKey } from './power-requirements';
import type { Entry } from './sheet';
import type { Attribute, SkillProfile } from './skills';
import { equippedUpgradeDefense, isHeavyArmor } from './starting-equipment';

// Características de classe do Livro Básico (Jogo do Ano) e de Heróis de Arton.
type ClassStats = [firstHP: number, nextHP: number, mana: number, manaAttribute?: Attribute];
const classStats: Record<string, ClassStats> = {
  Arcanista: [8, 2, 6, 'Int'], Bárbaro: [24, 6, 3], Bardo: [12, 3, 4, 'Car'],
  Bucaneiro: [16, 4, 3], Caçador: [16, 4, 4], Cavaleiro: [20, 5, 3],
  Clérigo: [16, 4, 5, 'Sab'], Frade: [12, 3, 6, 'Sab'], Druida: [16, 4, 4, 'Sab'], Guerreiro: [20, 5, 3],
  Inventor: [12, 3, 4], Ladino: [12, 3, 4], Lutador: [20, 5, 3], Nobre: [16, 4, 4],
  Paladino: [20, 5, 3, 'Car'], Treinador: [12, 3, 4],
  Burguês: [12, 3, 4], Ermitão: [12, 3, 4, 'Sab'], Magimarcialista: [16, 4, 4, 'Car'],
  Santo: [20, 5, 4, 'Car'], Usurpador: [16, 4, 5, 'Car'], Ventanista: [12, 3, 4, 'Car'],
};
const parents = Object.fromEntries(Object.entries(classVariants).map(([base, variant]) => [variant, base]));

export const callusedArmsDefenseLabel = 'Braços Calejados (Força)';

export function creationCombat(classes: string[], attributes: SkillProfile['attributes'], powers: Entry[], inventory: Entry[], origin?: string, arcanePath?: string) {
  const level = classes.length;
  const counts = new Map<string, number>();
  const names = new Set(powers.map(power => powerKey(power.fields.name)));
  const has = (name: string) => names.has(powerKey(name));
  let hp = 0;
  let mp = 0;
  const manaAttributes = new Set<Attribute>();
  for (const [index, name] of classes.entries()) {
    const [first, next, mana, stat] = classStats[name] ?? classStats[parents[name]];
    const key = name === 'Arcanista' && (has('Feiticeiro') || arcanePath === 'Feiticeiro') ? 'Car' : stat;
    hp += Math.max(1, (index === 0 ? first : next) + attributes.Con);
    mp += mana;
    if (key) manaAttributes.add(key);
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  if (has('Totem Espiritual') || has('Elo com a Natureza')) manaAttributes.add('Sab');
  for (const attribute of manaAttributes) mp += attributes[attribute];
  const baseLevel = (base: string) => [...counts].reduce((sum, [name, count]) =>
    sum + (name === base || parents[name] === base ? count : 0), 0);
  const patamar = level <= 4 ? 1 : level <= 10 ? 2 : level <= 16 ? 3 : 4;
  const superior = (lineage: string) => powers.some(entry => entry.fields.name === 'Herança Superior' && entry.fields.lineage === lineage);
  if (has('Linhagem Dracônica')) hp += attributes.Car * (superior('Dracônica') ? 2 : 1);
  if (has('Herança de Vitalia')) hp += 5 * patamar;
  if (has('Herança de Drashantyr')) mp++;
  if (has(randomDuendeAbility)) mp += 2;
  if (has('Advogado')) mp++;
  if (has('Marcado pelo Passado')) mp -= level;
  if (has('Melancólico')) mp -= level;
  if (has('Combalido')) hp = Math.max(1, hp - level);
  if (superior('Rubra')) mp += 4 * (powers.filter(power => power.fields.type === 'Tormenta').length + 2 +
    (has('Deformidade') || has('Disforme') ? 2 : 0));
  hp += (has('Coração de Pedra') ? level : 0) +
    (has('Vitalidade das Fadas') ? attributes.Car + Math.max(0, level - 1) : 0);
  hp += (has('Duro como Pedra') ? level + 2 : 0) + (has('Quase Anão') ? level : 0) +
    (has('Vitalidade') ? level : 0) + (origin === 'Náufrago' ? 5 : 0) + (has('Vigor Brutal') ? attributes.For : 0) + (has('Sarado') ? attributes.For : 0);
  mp += (has('Sangue Mágico') ? level : 0) + (has('Sangue Élfico') ? Math.ceil(level / 2) : 0) +
    (has('Vontade de Ferro') ? Math.floor(level / 2) : 0) + (origin === 'Náufrago' ? 2 : 0) +
    (has('Coração Heroico') ? 3 * (1 + [5, 11, 17].filter(threshold => level >= threshold).length) : 0) +
    (has('Bênção do Mana') ? Math.ceil(level / 2) : 0) + (has('Espiritualista') ? Math.ceil(level / 2) : 0) +
    (has('Poder Mágico') ? baseLevel('Arcanista') : 0) + (has('Xamã Místico') ? baseLevel('Druida') : 0);
  const armor = inventory.find(({ fields }) => fields.category === 'Armadura' && fields.equipped === 'true');
  const shield = inventory.find(({ fields }) => fields.category === 'Escudo' && fields.equipped === 'true');
  const weapon = inventory.find(({ fields }) => fields.category === 'Arma' && fields.equipped === 'true');
  const heavy = isHeavyArmor(armor);
  const agility = Math.max(attributes.Des,
    has('Autoconfiança') ? attributes.Car : attributes.Des,
    armor && has('Couraceiro') ? attributes.Int : attributes.Des);
  const agilitySource = agility === attributes.Des ? 'Destreza' :
    has('Autoconfiança') && agility === attributes.Car ? 'Carisma (Autoconfiança)' : 'Inteligência (Couraceiro)';
  const defenseParts = [
    { label: 'Base', value: 10 },
    { label: heavy ? `${agilitySource} (armadura pesada)` : agilitySource,
      value: heavy ? Math.max(0, Math.min(agility, Number(armor?.fields.upgradeDefenseAttribute) || 0)) : agility },
    { label: armor?.fields.name || 'Armadura', value: Number(armor?.fields.defense ?? 0) || 0 },
    { label: shield?.fields.name || 'Escudo', value: Number(shield?.fields.defense ?? 0) || 0 },
  ];
  const bonus = (label: string, value: number) => defenseParts.push({ label, value });
  const upgradedGear = equippedUpgradeDefense(inventory);
  if (upgradedGear) defenseParts.push(upgradedGear);
  const fighterLevel = baseLevel('Lutador');
  if (!armor && fighterLevel > 0 && has('Braços Calejados')) {
    bonus(callusedArmsDefenseLabel, Math.min(attributes.For, fighterLevel));
  }
  for (const name of ['Couro Rígido', 'Reptiliano', 'Paquidérmico', 'Presentes de Sszzaas']) if (has(name)) bonus(name, 1);
  for (const name of ['Chassi de Ferro', 'Peças Metálicas', 'Escamas Elementais', 'Escamas Dracônicas', 'Herança de Kundali', 'Esquiva'])
    if (has(name)) bonus(name, 2);
  if (has('Desprotegido')) bonus('Desprotegido', -2);
  if (has('Carapaça')) {
    const tormenta = powers.filter(power => power.fields.type === 'Tormenta').length +
      (has('Deformidade') || has('Disforme') ? 2 : 0);
    bonus('Carapaça', 1 + Math.floor(Math.max(0, tormenta - 1) / 2));
  }
  if (!heavy) {
    const skin = has('Casca Grossa');
    if (skin) bonus('Casca Grossa', Math.min(attributes.Con, level) + Math.floor((fighterLevel - 3) / 4));
    const fur = has('Tanga de Peles') && !armor;
    if (fur) bonus('Tanga de Peles', (skin ? 0 : attributes.Con) + Math.floor((baseLevel('Bárbaro') + 1) / 4));
    if (has('Carapaça Kappa')) bonus('Carapaça Kappa', skin || fur ? 2 : Math.min(attributes.Con, level));
    if (has('Esquiva Sagaz')) bonus('Esquiva Sagaz', 1 + Math.floor((baseLevel('Bucaneiro') - 3) / 4));
    if (has('Insolência')) bonus('Insolência', Math.min(attributes.Car, level));
  }
  if (shield && has('Estilo de Arma e Escudo')) bonus('Estilo de Arma e Escudo', 2);
  if (!shield && weapon?.fields.purpose === 'Corpo a corpo' && weapon.fields.grip !== 'Duas mãos' &&
    has('Estilo de Uma Arma')) bonus('Estilo de Uma Arma', 2);
  if (heavy && has('Encouraçado')) bonus('Encouraçado', 2 + 2 * powers.filter(power =>
    /\bencouracado\b/.test(powerKey(power.fields.requirements ?? ''))).length);
  if (has('Abatido')) hp = Math.max(1, hp - 2 * level);
  const defense = defenseParts.reduce((sum, part) => sum + part.value, 0);
  return { hp: { max: hp, current: hp }, mp: { max: Math.max(0, mp), current: Math.max(0, mp) }, defense, defenseParts, speed: '' };
}
