import { abilityCatalog } from './abilityCatalog';
import { deityGroups } from './character-options';
import { choiceFromEntry, generalPowers, spellChoice } from './creation-powers';
import type { PowerChoice } from './creation-powers';
import { deityDetails } from './deity-details';
import { spellCatalog } from './spellCatalog';

// Livro Básico, pp. 38–39, e Deuses de Arton, p. 33.
export const sorcererLineages: Record<string, [basic: string, improved: string, superior: string]> = {
  Dracônica: [
    'Escolha ácido, eletricidade, fogo ou frio. Some seu Carisma aos PV iniciais e receba RD 5 ao tipo escolhido.',
    'Magias do tipo escolhido custam –1 PM e causam +1 de dano por dado.',
    'Some o dobro do Carisma aos PV iniciais e torne-se imune ao tipo escolhido. Ao reduzir um inimigo a 0 PV com uma magia desse tipo, ganhe PM temporários iguais ao círculo dela.',
  ],
  Feérica: [
    'Recebe treinamento em Enganação e aprende uma magia arcana ou divina de 1º círculo de Encantamento ou Ilusão.',
    'Suas magias de Encantamento e Ilusão custam –1 PM e têm +2 na CD de resistência.',
    'Recebe +2 em Carisma. Se uma criatura resistir à sua magia de Encantamento ou Ilusão, fica alquebrado até o fim da cena.',
  ],
  Rubra: [
    'Recebe um poder da Tormenta. Pode perder outro atributo em lugar de Carisma pelos poderes da Tormenta.',
    'Escolha uma magia por poder da Tormenta que possui. Elas custam –1 PM. Escolha outra ao adquirir novo poder da Tormenta. Esta herança também conta como poder da Tormenta, exceto para a perda de Carisma.',
    'Recebe +4 PM por poder da Tormenta. Esta herança também conta como poder da Tormenta, exceto para a perda de Carisma.',
  ],
  Abençoada: [
    'Escolha um deus maior e aprenda uma magia divina de 1º círculo. Pode aprender magias divinas de 1º círculo como magias de feiticeiro. No 2º nível de arcanista, recebe um poder concedido do deus escolhido com aprovação do mestre. A bênção e a devoção são escolhas independentes.',
    'Magias divinas de círculo até sua Sabedoria custam –1 PM. Pode aprender magias divinas de 2º e 3º círculos como feiticeiro.',
    'Recebe +1 em Sabedoria. Aprende uma magia divina por círculo acessível até sua Sabedoria, com possibilidade de troca diária por outra do mesmo círculo. Pode aprender magias divinas de 4º e 5º círculos.',
  ],
};

function lineagePower(id: string, name: string, description: string): PowerChoice {
  return choiceFromEntry({ id, fields: {
    name, description, category: 'Habilidade de classe', type: 'Classe', group: 'Arcanista', activation: 'Passiva',
  } });
}

export const lineageOptions = Object.entries(sorcererLineages).map(([lineage, [basic, improved, superior]]) => ({
  ...lineagePower(`sorcerer-lineage:${lineage}`, `Linhagem ${lineage}`,
    `Básica. ${basic}\n\nAprimorada. ${improved}\n\nSuperior. ${superior}`),
  lineage, ...(lineage === 'Feérica' ? { training: 'Enganação' as const } : {}),
}));

export const dragonElements = ['Ácido', 'Eletricidade', 'Fogo', 'Frio'].map(element =>
  lineagePower(`sorcerer-element:${element}`, element, `Tipo de dano da Linhagem Dracônica: ${element.toLowerCase()}.`));

export const patrons = deityGroups[0].names.map(patron => ({
  ...lineagePower(`sorcerer-patron:${patron}`, `Bênção de ${patron}`, deityDetails[patron].description),
  patron,
}));

const firstCircle = spellCatalog.filter(spell => spell.fields.circle === '1º');
export const feySpells = firstCircle.filter(spell => ['Encantamento', 'Ilusão'].includes(spell.fields.school)).map(spell => spellChoice(spell));
export function divineSpellsOfCircle(circle: number) {
  return spellCatalog.filter(spell => spell.fields.circle === `${circle}º` && spell.fields.category === 'Divina')
    .map(spell => spellChoice(spell));
}

export const divineSpells = divineSpellsOfCircle(1);
export const crimsonPowers = generalPowers.filter(choice => choice.ability?.fields.type === 'Tormenta');

export function patronGifts(patron: string) {
  const powers = deityDetails[patron]?.powers ?? [];
  return abilityCatalog.filter(entry => entry.fields.type === 'Concedido' && powers.includes(entry.fields.name))
    .map(entry => ({ ...choiceFromEntry(entry), lineageGift: true }));
}

export function lineageUpgrade(choice: PowerChoice, lineage?: string): PowerChoice {
  if (!lineage || !['Herança Aprimorada', 'Herança Superior'].includes(choice.name)) return choice;
  const superior = choice.name === 'Herança Superior';
  const description = sorcererLineages[lineage][superior ? 2 : 1];
  const fixedAttributeBonus = superior
    ? lineage === 'Abençoada' ? { attribute: 'Sab' as const, amount: 1 } :
      lineage === 'Feérica' ? { attribute: 'Car' as const, amount: 2 } : undefined : undefined;
  return { ...choice, description, fixedAttributeBonus, ability: choice.ability && {
    ...choice.ability, fields: { ...choice.ability.fields, description, lineage },
  } };
}
