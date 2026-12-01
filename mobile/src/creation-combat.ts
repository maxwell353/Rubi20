import { classVariants } from './character-options';
import { randomDuendeAbility } from './race-rules';
import { powerKey } from './power-requirements';
import type { Entry } from './sheet';
import type { Attribute, SkillProfile } from './skills';
import { isHeavyArmor } from './starting-equipment';

// Características de classe do Livro Básico (Jogo do Ano) e de Heróis de Arton.
type ClassStats = [firstHP: number, nextHP: number, mana: number, manaAttribute?: Attribute];
const classStats: Record<string, ClassStats> = {
  Arcanista: [8, 2, 6, 'Int'], Bárbaro: [24, 6, 3], Bardo: [12, 3, 4, 'Car'],
  Bucaneiro: [16, 4, 3], Caçador: [16, 4, 4], Cavaleiro: [20, 5, 3],
  Clérigo: [16, 4, 5, 'Sab'], Druida: [16, 4, 4, 'Sab'], Guerreiro: [20, 5, 3],
  Inventor: [12, 3, 4], Ladino: [12, 3, 4], Lutador: [20, 5, 3], Nobre: [16, 4, 4],
  Paladino: [20, 5, 3, 'Car'], Treinador: [12, 3, 4],
  Burguês: [12, 3, 4], Ermitão: [12, 3, 4, 'Sab'], Magimarcialista: [16, 4, 4, 'Car'],
  Santo: [20, 5, 4, 'Car'], Usurpador: [16, 4, 5, 'Car'], Ventanista: [12, 3, 4, 'Car'],
};
const parents = Object.fromEntries(Object.entries(classVariants).map(([base, variant]) => [variant, base]));

export function creationCombat(classes: string[], attributes: SkillProfile['attributes'], powers: Entry[], inventory: Entry[], origin?: string) {
  const level = classes.length;
  const counts = new Map<string, number>();
  const names = new Set(powers.map(power => powerKey(power.fields.name)));
  const has = (name: string) => names.has(powerKey(name));
  let hp = 0;
  let mp = 0;
  for (const [index, name] of classes.entries()) {
    const [first, next, mana, stat] = classStats[name] ?? classStats[parents[name]];
    const key = name === 'Arcanista' && has('Feiticeiro') ? 'Car' : stat;
    hp += Math.max(1, (index === 0 ? first : next) + attributes.Con);
    mp += mana + (!counts.has(name) && key ? attributes[key] : 0);
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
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
  if (has('Combalido')) hp = Math.max(1, hp - level);
  if (superior('Rubra')) mp += 4 * (powers.filter(power => power.fields.type === 'Tormenta').length + 2 +
    (has('Deformidade') || has('Disforme') ? 2 : 0));
  hp += (has('Coração de Pedra') ? level : 0) +
    (has('Vitalidade das Fadas') ? attributes.Car + Math.max(0, level - 1) : 0);
  hp += (has('Duro como Pedra') ? level + 2 : 0) + (has('Quase Anão') ? level : 0) +
    (has('Vitalidade') ? level : 0) + (origin === 'Náufrago' ? 5 : 0) + (has('Vigor Brutal') ? attributes.For : 0) + (has('Sarado') ? attributes.For : 0);
  mp += (has('Sangue Mágico') ? level : 0) + (has('Sangue Élfico') ? Math.ceil(level / 2) : 0) +
    (has('Vontade de Ferro') ? Math.floor(level / 2) : 0) + (origin === 'Náufrago' ? 2 : 0) +
    (has('Totem Espiritual') ? attributes.Sab : 0) + (has('Elo com a Natureza') ? attributes.Sab : 0) +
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
  let defense = 10 + (heavy ? 0 : agility) +
    Number(armor?.fields.defense ?? 0) + Number(shield?.fields.defense ?? 0);
  defense += ['Couro Rígido', 'Reptiliano', 'Paquidérmico', 'Presentes de Sszzaas']
    .filter(has).length + 2 * ['Chassi de Ferro', 'Peças Metálicas', 'Escamas Elementais', 'Escamas Dracônicas', 'Herança de Kundali', 'Esquiva'].filter(has).length;
  if (has('Desprotegido')) defense -= 2;
  if (has('Carapaça')) {
    const tormenta = powers.filter(power => power.fields.type === 'Tormenta').length +
      (has('Deformidade') || has('Disforme') ? 2 : 0);
    defense += 1 + Math.floor(Math.max(0, tormenta - 1) / 2);
  }
  if (!heavy) {
    const skin = has('Casca Grossa');
    if (skin) defense += Math.min(attributes.Con, level) + Math.floor((baseLevel('Lutador') - 3) / 4);
    const fur = has('Tanga de Peles') && !armor;
    if (fur) {
      const bonus = Math.floor((baseLevel('Bárbaro') + 1) / 4);
      defense += (skin ? 0 : attributes.Con) + bonus;
    }
    if (has('Carapaça Kappa')) defense += skin || fur ? 2 : Math.min(attributes.Con, level);
    if (has('Esquiva Sagaz')) defense += 1 + Math.floor((baseLevel('Bucaneiro') - 3) / 4);
    if (has('Insolência')) defense += Math.min(attributes.Car, level);
  }
  if (shield && has('Estilo de Arma e Escudo')) defense += 2;
  if (!shield && weapon?.fields.purpose === 'Corpo a corpo' && weapon.fields.grip !== 'Duas mãos' &&
    has('Estilo de Uma Arma')) defense += 2;
  if (heavy && has('Encouraçado')) defense += 2 + 2 * powers.filter(power =>
    /\bencouracado\b/.test(powerKey(power.fields.requirements ?? ''))).length;
  return { hp: { max: hp, current: hp }, mp: { max: Math.max(0, mp), current: Math.max(0, mp) }, defense, speed: '' };
}
