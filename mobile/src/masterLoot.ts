import { inventoryCatalog } from './inventoryCatalog';
import type { Entry } from './sheet';
import { treasureTable } from './treasureTable';

type Random = () => number;
type Table = [number, string][];
export type Upgrade = { name: string; effect: string; requirement?: string; source?: string; surcharge?: number };
export type LootResult = { title: string; details: string[] };
export type MasterItemMode = 'magic' | 'superior';
export type TreasureMultiplier = 'Padrão' | 'Metade' | 'Dobro';

const basic = 'Livro Básico — Jogo do Ano';
const upgradesFrom = (lines: string): Upgrade[] => lines.trim().split('\n').map(line => {
  const [name, effect, requirement] = line.split('|');
  return { name, effect, requirement };
});

const superiorCommon = upgradesFrom(`
Banhado a ouro|+2 em Diplomacia. O mestre pode aplicar –2 contra quem despreza ostentação.
Cravejado de gemas|+2 em Enganação.
Discreto|Ocupa 1 espaço a menos, mínimo 1, e dá +5 para ocultar o item.
Macabro|+2 em Intimidação e –2 em Diplomacia.
`);
const superiorWeapons = upgradesFrom(`
Certeira|+1 em testes de ataque.
Pungente|+2 em testes de ataque. Substitui o bônus de Certeira.|Certeira
Cruel|+1 nas rolagens de dano.
Atroz|+2 nas rolagens de dano. Substitui o bônus de Cruel.|Cruel
Equilibrada|+2 nos testes de manobra.
Harmonizada|Escolha uma habilidade ativada ao atacar ou agredir. Ela custa 1 PM a menos quando usada com a arma.|Outra melhoria
Injeção alquímica|Armazena duas doses de preparados ou água benta. Um acerto libera uma dose. Recarregar exige ação completa.
Maciça|Aumenta em 1 o multiplicador de crítico.
Precisa|Aumenta em 1 a margem de ameaça.
Mira telescópica|Alcance aumenta uma categoria e Ataque Furtivo pode alcançar distância média.
`);
const superiorArmor = upgradesFrom(`
Ajustada|Reduz a penalidade de armadura em 1.
Sob medida|Reduz em 2 a penalidade para o usuário escolhido. Para outros, funciona como Ajustada.|Ajustada
Delicada|Permite somar 1 ponto do atributo aplicável à Defesa ao usar armadura pesada.
Espinhosa|Ao agarrar ou ser agarrado, causa dano de perfuração igual à Força. Repete no início do turno enquanto a manobra durar.
Espinhoso|Aumenta em um passo o dano de ataque com escudo.
Polida|+5 no bônus de Defesa na primeira rodada de combate em ambiente iluminado.
Reforçada|Aumenta em 1 o bônus de Defesa e piora em 1 a penalidade de armadura.
Selada|+1 em testes de resistência.
`);
const superiorFocus = upgradesFrom(`
Canalizador|+1 no limite de PM para magias.
Energético|Magias causam +1d6 de dano do mesmo tipo.
Harmonizado|Escolha uma magia que custará 1 PM a menos. Trocar a magia exige um dia e T$ 100.
Poderoso|+1 na CD das magias.
Vigilante|+2 na Defesa.
`);
const weaponEnchants = upgradesFrom(`
Ameaçadora|Duplica a margem de ameaça.
Anticriatura|Escolha um tipo de criatura ou uma raça humanoide. Uma vez por rodada, por 2 PM ao atacar esse alvo, um acerto causa +4d8.
Arremesso|Pode ser arremessada em alcance curto ou aumenta em uma categoria o alcance de arremesso que já possui. Se livre, retorna após atacar. Pegá-la é uma reação.
Assassina|Os dados extras de Ataque Furtivo sobem para d8. Por 2 PM ao fazer o ataque furtivo, rerrole resultados 1 nesses dados.
Caçadora|Ignora camuflagem leve e total e cobertura leve. Armas à distância ganham uma categoria de alcance.
Congelante|+1d6 de frio. Uma vez por rodada, por 2 PM ao atacar, um acerto deixa o alvo enredado por uma rodada.
Conjuradora|Pode guardar uma magia de alvo criatura ou área. Ao acertar, pode descarregá-la no alvo ou ponto atingido como ação livre, sem custo.
Corrosiva|+1d6 de ácido. Uma vez por rodada, por 2 PM ao atacar, um acerto causa 4d4 de ácido na próxima rodada.
Dançarina|Ação de movimento e 1 PM para atacar sozinha uma criatura em alcance curto com as estatísticas normais. Duração sustentada.
Defensora|+2 na Defesa enquanto empunhada.
Destruidora|+2 no ataque e +2d8 de dano contra construtos e contra objetos na manobra quebrar.
Dilacerante|+10 de dano em acertos críticos.
Drenante|Em um crítico contra criatura viva, ela fica fraca e você ganha 2d10 PV temporários.
Elétrica|+1d6 de eletricidade. Uma vez por rodada, por 2 PM ao atacar, se acertar causa 3d8 de eletricidade a outra criatura em alcance curto.
Energética|+4 no ataque, ignora 20 pontos de RD, converte o dano em essência e ilumina como uma tocha.|Formidável
Excruciante|Um alvo vivo atingido fica fraco. Se já estava fraco, fica debilitado.
Flamejante|+1d6 de fogo. Uma vez por rodada, por 2 PM, substitua o ataque por 6d6 de fogo em um alvo em alcance médio (Reflexos CD For ou Des reduz à metade).
Formidável|+2 em testes de ataque e rolagens de dano.
Lancinante|Em um crítico, escolha +10 de dano ou multiplicar os bônus numéricos junto com os dados. Substitui Dilacerante.|Dilacerante
Magnífica|+4 em testes de ataque e rolagens de dano. Substitui Formidável.|Formidável
Piedosa|+1d8 de dano. Todo dano da arma é não letal. Alterne o efeito por 1 PM.
Profana|+2d8 de dano contra devotos que canalizam apenas energia positiva e criaturas bondosas, a critério do mestre.
Sagrada|+2d8 de dano contra devotos que canalizam apenas energia negativa e criaturas malignas, a critério do mestre.
Sanguinária|Criaturas vivas atingidas ficam sangrando. A perda de PV é cumulativa.
Trovejante|No crítico, o alvo pode ficar atordoado por uma rodada. Fortitude CD For ou Des evita. Uma vez por cena.
Tumular|+1d8 de trevas. Uma vez por rodada, por 2 PM, aumenta para +2d8 e o usuário perde 1d8 PV.
Veloz|Concede Ataque Extra com esta arma. Se já tiver a habilidade, seu custo com a arma diminui em 1 PM.
Venenosa|Uma vez por rodada, pague 2 PM ao atacar. Se acertar, o alvo perde 1d12 PV por rodada por 3 rodadas.
`);
const armorEnchants = upgradesFrom(`
Abascanto|Resistência a magia +5.
Abençoado|Redução de trevas 10 e +5 em testes de resistência contra necromancia.
Acrobático|+5 em Acrobacia. Ignore a penalidade deste item nesses testes.
Alado|Por 2 PM, recebe voo 12m com duração sustentada.
Animado|Ação de movimento e 1 PM fazem o escudo flutuar e fornecer Defesa sem ocupar a mão até o fim da cena. Só um escudo protege por vez.
Assustador|Ação de movimento e 2 PM. Inimigos em alcance curto ficam abalados pela cena se falharem em Vontade CD Car.
Cáustica|Redução de ácido 10. Ação de movimento e 2 PM acrescentam +1d4 de ácido aos ataques pela cena.
Defensor|Aumenta em 2 o bônus na Defesa.
Escorregadio|+10 em Acrobacia para escapar e nas manobras contra agarrar.
Esmagador|Apenas escudos. +2 em ataque e dano e um passo a mais no dano do escudo.
Fantasmagórico|Permite lançar Manto de Sombras.
Fortificado|Ignora o dano extra dos críticos e ataques furtivos com 25% de chance em escudos ou 50% em armaduras.
Gélido|Redução de frio 10. Ação de movimento e 2 PM dão 10 PV temporários até o fim da cena.
Guardião|Aumenta em 4 o bônus na Defesa, em substituição ao bônus de Defensor.|Defensor
Hipnótico|Ação padrão e 3 PM. Inimigos em alcance curto ficam fascinados por 1d6 rodadas se falharem em Vontade CD Car. O efeito termina se um afetado for atacado.
Ilusório|Ação de movimento e 1 PM disfarçam o item como roupa comum. Visão da Verdade revela a ilusão.
Incandescente|Redução de fogo 10. Ação de movimento e 2 PM fazem criaturas adjacentes sofrerem 1d6 de fogo no início de cada turno pela cena.
Invulnerável|RD 2 em escudos ou RD 5 em armaduras.
Opaco|Redução 10 contra ácido, eletricidade, fogo e frio.
Protetor|+2 nos testes de resistência.
Refletor|Uma vez por rodada ao ser alvo de magia, gaste PM iguais ao custo dela para devolvê-la ao conjurador, mantendo seus efeitos e CD.
Relampejante|Redução de eletricidade 10. Ação de movimento e 2 PM ativam arcos que causam 2d6 de eletricidade a quem atacar você corpo a corpo até o fim da cena.
Reluzente|Ação de movimento e 2 PM. Inimigos em alcance curto ficam cegos por uma rodada se falharem em Reflexos CD Car.
Sombrio|+5 em Furtividade e ignore a penalidade de armadura do item nesses testes.
Zeloso|Uma vez por rodada, por 1 PM, torne-se o alvo de um ataque contra um aliado adjacente.
`);

const enchantPrice = [0, 18000, 36000, 72000];
const superiorPrice = [0, 300, 3000, 9000, 18000];
export function upgradePriceIncrease(mode: MasterItemMode, alreadyApplied: number) {
  const prices = mode === 'magic' ? enchantPrice : superiorPrice;
  return prices[alreadyApplied + 1] - prices[alreadyApplied];
}
const enchantCD = [0, 10, 15, 20];
const weaponEnchantLimits = [5,10,12,14,16,21,23,28,30,34,36,38,40,45,46,48,53,63,64,72,74,76,78,80,82,84,88,90];
const armorEnchantLimits = [6,10,12,14,16,18,22,32,34,36,38,40,44,54,56,58,62,68,72,78,80,84,86,88,90];
const weaponUpgradeWeights: Record<string, number> = {
  Atroz: 10, 'Banhado a ouro': 3, Certeira: 10, 'Cravejado de gemas': 3, Cruel: 10, Discreto: 3,
  Equilibrada: 5, Harmonizada: 4, 'Injeção alquímica': 5, Macabro: 2, Maciça: 10, 'Material especial': 10,
  'Mira telescópica': 5, Precisa: 10, Pungente: 10,
};
const armorUpgradeWeights: Record<string, number> = {
  Ajustada: 15, 'Banhado a ouro': 4, 'Cravejado de gemas': 4, Delicada: 5, Discreto: 4,
  Espinhosa: 5, Espinhoso: 5, Macabro: 3, 'Material especial': 10, Polida: 5, Reforçada: 25, Selada: 10, 'Sob medida': 10,
};
const focusUpgradeWeights: Record<string, number> = {
  'Banhado a ouro': 4, Canalizador: 31, 'Cravejado de gemas': 4, Discreto: 4, Energético: 15,
  Harmonizado: 15, Macabro: 3, 'Material especial': 9, Vigilante: 15,
};
const materials = [
  { name: 'Aço-rubi', prices: [6000, 3000, 6000, 3000, 6000], effects: ['Ignora RD 10 e a imunidade de lefou a críticos.', 'Pode ignorar dano extra de críticos e ataques furtivos.', 'Magias de dano ignoram RD 10 e imunidades de lefou.'] },
  { name: 'Adamante', prices: [3000, 6000, 18000, 6000, 3000], effects: ['Dano aumenta um passo.', 'RD 2 para escudo ou armadura leve e RD 5 para pesada.', 'Por +1 PM, rerrole resultados 1 no dano da magia.'] },
  { name: 'Gelo eterno', prices: [600, 1500, 3000, 1500, 3000], effects: ['+2 de dano de frio.', 'Redução de fogo 5 para escudo ou armadura leve e 10 para pesada.', 'Rerrole resultados 1 nos dados de dano de frio da magia.'] },
  { name: 'Madeira Tollon', prices: [1500, -1, -1, 1500, 1500], effects: ['Conta como mágica para RD. Habilidades ativadas ao atacar ou agredir custam 1 PM a menos.', 'Resistência a magia +2.', 'Resistência a magia +2.'] },
  { name: 'Matéria vermelha', prices: [1500, 6000, 18000, 6000, 3000], effects: ['+1d6 de dano e perda de 1 PV do usuário a cada acerto. Lefou e lefeu são imunes aos dois efeitos.', 'Chance de falha de 10% em escudos e armaduras leves ou 25% em armaduras pesadas. Lefeu ignoram.', 'Você e inimigos em alcance curto sofrem –2 nas resistências contra efeitos mágicos.'] },
  { name: 'Mitral', prices: [1500, 1500, 12000, 1500, 3000], effects: ['+1 na margem de ameaça e –1 espaço, mínimo 1.', '–2 na penalidade de armadura e –1 espaço, mínimo 1. Armaduras pesadas permitem até 2 pontos de Des na Defesa.', 'Por +2 PM, aumenta a CD da magia em 2. Ocupa –1 espaço, mínimo 1.'] },
];

const superiorTypes = ['Arma', 'Armadura', 'Escudo', 'Esotéricos', 'Ferramentas', 'Vestuário'];
const magicTypes = ['Arma', 'Armadura', 'Escudo'];
export const masterItemTypes = { superior: superiorTypes, magic: magicTypes };
export const rewardLevels = ['1/4', '1/2', ...Array.from({ length: 20 }, (_, i) => String(i + 1))];
const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const rand = (sides: number, random: Random) => Math.floor(random() * sides) + 1;
const choice = <T,>(items: T[], random: Random): T | undefined => items[rand(items.length, random) - 1];
const gp = (value: number) => value.toLocaleString('pt-BR');
const itemPrice = (item: Entry) => Number(item.fields.price?.replace(/\./g, '').replace(',', '.'));
const enchanted = (item: Entry) => /mágic|específico/i.test(item.fields.subcategory ?? '') || /-magico-/.test(item.fields.catalogId || item.id);
const ammo = (item: Entry) => /-municao-/.test(item.id);

function weightedUpgrade(rules: Upgrade[], weight: (rule: Upgrade) => number, random: Random) {
  const total = rules.reduce((sum, rule) => sum + weight(rule), 0);
  if (total <= 0) return choice(rules, random);
  let target = random() * total;
  return rules.find(rule => {
    target -= weight(rule);
    return target < 0;
  });
}

export function masterItems(mode: MasterItemMode, supplements: boolean) {
  return inventoryCatalog.filter(item => masterItemTypes[mode].includes(item.fields.category) &&
    !enchanted(item) && (mode !== 'magic' || !ammo(item)) && (supplements || item.id.startsWith('basic-')));
}

export function masterSpecificItems(supplements: boolean) {
  return candidates([...magicTypes, 'Acessórios mágicos'], supplements, enchanted);
}

export function describeSpecific(item: Entry): LootResult {
  return { title: item.fields.name, details: [item.fields.description, item.fields.price && `Preço de referência · T$ ${item.fields.price}`,
    item.fields.source].filter(Boolean) };
}

export function generateItem(mode: MasterItemMode, item: Entry, count: number, random: Random = Math.random,
  supplements = false, useTreasureWeights = false): LootResult | undefined {
  if (!Number.isInteger(count) || count < 1 || count > (mode === 'magic' ? 3 : 4)) return undefined;
  const { category, name, subcategory } = item.fields;
  const weapon = category === 'Arma';
  const shield = category === 'Escudo';
  const armor = category === 'Armadura';
  const heavy = /pesada/i.test(subcategory ?? '');
  const focus = category === 'Esotéricos';
  const materialIndex = weapon ? 0 : shield ? 3 : focus ? 4 : heavy ? 2 : 1;
  const materialGroup = weapon ? 0 : focus ? 2 : 1;
  const selected: Upgrade[] = [];
  let surcharge = 0;
  const specialty = weapon ? superiorWeapons : shield || armor ? superiorArmor : focus ? superiorFocus : [];
  const material: Upgrade = { name: 'Material especial', effect: '' };
  const modifiesSkill = /perícia|acrobacia|atuação|cavalgar|cura|diplomacia|engan[aç]|furtividade|ladinagem|misticismo|ofício|sobrevivência|intimidação|investigação/i
    .test(item.fields.description ?? '');
  const pool = mode === 'magic' ? [...(weapon ? weaponEnchants : armorEnchants), ...(supplements ? supplementEnchants(weapon) : [])] :
    [...superiorCommon, ...specialty, ...((weapon || armor || shield || focus) ? [material] : []),
      ...((category === 'Ferramentas' || category === 'Vestuário') && modifiesSkill ?
        [{ name: 'Aprimorado', effect: '+1 na perícia que o item modifica.' }] : []),
      ...(supplements ? supplementImprovements(item, modifiesSkill) : [])];
  while (selected.length < count) {
    const names = selected.map(value => value.name);
    const eligible = pool.filter(rule => upgradeAllowed(item, rule, names));
    const next = useTreasureWeights ? weightedUpgrade(eligible, rule => {
      if (rule.source) return 3;
      if (mode === 'magic') {
        const available = weapon ? weaponEnchants : armorEnchants;
        const limits = weapon ? weaponEnchantLimits : armorEnchantLimits;
        const index = available.indexOf(rule);
        return index >= 0 ? limits[index] - (limits[index - 1] ?? 0) : 0;
      }
      const weights = weapon ? weaponUpgradeWeights : armor || shield ? armorUpgradeWeights : focus ? focusUpgradeWeights : undefined;
      return weights ? weights[rule.name] ?? 0 : 1;
    }, random) : choice(eligible, random);
    if (!next) return undefined;
    if (next === material) {
      const woodWeapon = /^(arco|bordão|clava|lança|pique|tacape)\b/i.test(name);
      const picked = choice(materials.filter(value => value.prices[materialIndex] >= 0 &&
        (value.name !== 'Madeira Tollon' || focus || (weapon && woodWeapon) || (shield && /escudo leve/i.test(name)))), random)!;
      surcharge += picked.prices[materialIndex];
      selected.push({ name: `Material especial · ${picked.name}`, effect: picked.effects[materialGroup] +
        (picked.name === 'Matéria vermelha' ? ' O usuário sofre –2 em perícias de Carisma, exceto Intimidação.' : '') +
        ` Adicional de T$ ${gp(surcharge)}.` });
      pool.splice(pool.indexOf(material), 1);
    } else {
      selected.push(next);
    }
  }
  const additions = mode === 'magic' ? enchantPrice[count] : superiorPrice[count];
  const raise = mode === 'magic' ? enchantCD[count] : count * 5;
  const price = itemPrice(item);
  const title = `${name} · ${mode === 'magic' ? ['','mágico menor','mágico médio','mágico maior'][count] : 'superior'}`;
  return { title, details: [
    ...selected.map(rule => `${rule.name} · ${rule.effect}${rule.source ? ` (${rule.source})` : ''}`),
    Number.isFinite(price) ? `Preço de referência · T$ ${gp(price + additions + surcharge)}` : `Adicional ao preço base · T$ ${gp(additions + surcharge)}`,
    `Fabricação · +${raise} na CD de Ofício${mode === 'magic' ? ` · Sacrifício de ${count} PM` : ''}`,
    `${basic} · ${mode === 'magic' ? 'pp. 334–339' : 'pp. 164–168'}`,
  ] };
}

function upgradeAllowed(item: Entry, rule: Upgrade, names: string[]) {
  const { category, name, subcategory, purpose } = item.fields;
  const armor = category === 'Armadura';
  const shield = category === 'Escudo';
  const heavy = /pesada/i.test(subcategory ?? '');
  if (names.includes(rule.name)) return false;
  if (['Outra melhoria', 'Outro encanto'].includes(rule.requirement ?? '') ? !names.length :
    rule.requirement && !rule.requirement.split('/').some(requirement => names.includes(requirement))) return false;
  if (rule.name === 'Khalmyrita') return !names.includes('Nímbico');
  if (rule.name === 'Nímbico') return !names.includes('Khalmyrita');
  if (rule.name === 'Pulverizante') return !names.includes('Contido');
  if (rule.name === 'Contido') return !names.includes('Pulverizante');
  if (rule.name === 'Energética') return !names.includes('Magnífica');
  if (rule.name === 'Magnífica') return !names.includes('Energética');
  if (rule.name === 'Arremesso') return purpose === 'Corpo a corpo';
  if (rule.name === 'Crescente') return purpose === 'Corpo a corpo';
  if (rule.name === 'Mira telescópica') return category === 'Arma' && purpose === 'À distância' &&
    !/funda|azagaia|bumerangue|chakram|shuriken|arremesso/i.test(name);
  if (rule.name === 'Delicada') return armor && heavy && !names.includes('Reforçada');
  if (rule.name === 'Reforçada') return !names.includes('Delicada');
  if (rule.name === 'Selada') return armor && heavy;
  if (rule.name === 'Espinhosa') return armor;
  if (['Ancorada', 'Densa', 'Enraizada', 'Ligeira'].includes(rule.name)) return armor;
  if (['Espinhoso', 'Animado', 'Esmagador'].includes(rule.name)) return shield;
  if (rule.name === 'Discreto') return !names.includes('Brasonado');
  if (rule.name === 'Brasonado') return !names.includes('Discreto');
  if (rule.name === 'Precisa') return !names.includes('Maciça');
  if (rule.name === 'Maciça') return !names.includes('Precisa');
  return true;
}

function supplementEnchants(weapon: boolean): Upgrade[] {
  if (!weapon) return [
    ...upgradesFrom(`
Abissal|Redução de ácido e fogo 10. Uma vez por rodada, por 1 PM causa 2d6 de ácido ou fogo a uma criatura adjacente.
Ancorada|+5 em Atletismo para escalar. Por 1 PM, recebe escalada 12m sustentada.
Anulador|Uma vez por rodada, ao ser alvo de magia, gaste 3 PM por círculo para anulá-la.|Abascanto
Arbóreo|Resistência a magia divina +5. Pode lançar Controlar Plantas CD Sab ou, se já conhece, reduz seu custo em 1 PM.
Astuto|+5 em Intuição e Percepção. Uma vez por rodada, por 3 PM detecta criaturas escondidas ou invisíveis em alcance curto.
Densa|Inimigos em alcance curto perdem 3m de deslocamento. Uma vez por rodada, ação de movimento e 2 PM os deixam abalados e lentos por 1d4 rodadas se falharem na resistência CD For ou Des.
Égide|+5 ao bônus do item contra ataques à distância. Uma vez por cena, por 3 PM, ignore dano de um ataque à distância.
Enraizada|+5 para resistir a derrubar e empurrar. Por 2 PM, ganha +5 ao resistir a outro efeito de movimento.
Esmérico|Redução de ácido 10 e resistência a veneno +5. Por 1 PM, estende a proteção aos aliados próximos enquanto sustentar.
Estígio|Uma vez por cena, por 5 PM, fique com 1 PV ao ser reduzido a 0 PV ou menos.|Abençoado
`).map(rule => ({ ...rule, source: 'Heróis de Arton · p. 258' })),
    ...upgradesFrom(`
Etéreo|Uma vez por cena, por 3 PM fica incorpóreo por uma rodada. Se terminar dentro de objeto sólido, é expulso e perde 1d12 PV por 1,5m.
Geomântico|RD 10 contra impacto e fortificação 25%. Pode lançar Controlar Terra CD Car ou, se já conhece, reduz seu custo em 1 PM.
Ligeira|Vista ou remova a armadura com uma ação livre.
Luminescente|Pode lançar Luz CD Car com aprimoramentos de clérigo do mesmo nível. Se já conhece, custa 1 PM a menos. Criaturas sensíveis a luz fazem Vontade ou ficam cegas por uma rodada, uma vez por cena.
Prístino|Resistência a necromancia e veneno +5. Por 2 PM, remove doente, enjoado ou envenenado de criatura adjacente.
Purificador|Resistência a medo e mental +5. Por 2 PM, deixe aliado em alcance curto repetir uma resistência contra um desses efeitos, uma vez por efeito.
Reanimador|Pode lançar Curar Ferimentos CD Sab ou, se já conhece, reduz seu custo em 1 PM.
Replicante|Quando atingido corpo a corpo, por 1 PM causa 2d6 do mesmo dano ao atacante e reduz em igual quantidade o dano sofrido.
Resiliente|Resistência a atordoamento, paralisia e petrificação +5. Por 1 PM, repita seu teste para cancelar uma dessas condições, uma vez por efeito.
Vórtice|Por 1 PM, puxa criatura em alcance curto até um ponto adjacente. Fortitude CD For evita.
`).map(rule => ({ ...rule, source: 'Heróis de Arton · p. 259' })),
  ];
  return upgradesFrom(`
Alvorada|+1d8 de luz contra mortos-vivos ou sensíveis a luz. Por 2 PM, tente cegar em alcance curto por uma rodada.
Anátema|Ao atingir uma criatura, reduz a CD de suas habilidades mágicas em 2 por uma rodada.
Brumosa|Ao acertar, recebe camuflagem leve por uma rodada.
Cantante|+2 em Atuação. Por 1 PM, aliados em alcance curto recebem +1 em ataque por uma rodada.
Ciclônica|+2 em testes contra manobras. Uma vez por rodada, por 1 PM, empurre 3m as criaturas num cone de 9m. Fortitude CD For ou Des evita.
Crescente|Por 2 PM, cresce até o fim do turno. Dano sobe um passo e alcance aumenta em 1,5m.
Cristalina|+1d6 de luz. Uma vez por rodada, por 1 PM ao atacar, um acerto deixa o alvo ofuscado por uma rodada.
Cronal|Por 3 PM ao atacar, role dois dados e use o melhor. O próximo atacante contra você usa o pior de dois dados.|Formidável
Cuidadora|Ao errar, +2 na Defesa por uma rodada. Uma vez por rodada, por 2 PM ao sofrer dano, ganha RD 10 contra ele.
Espreitadora|Ao atacar, por 2 PM, pode deixar o alvo desprevenido. Vontade CD For ou Des evita, uma vez por cena por criatura.
Frenética|Ao acertar um inimigo, por 1 PM, recebe +1 em ataque e dano com a arma pela cena, cumulativo até +5.
Gárgula|Por 2 PM, convoque uma gárgula parceira combatente iniciante pela cena.
Horrenda|+2 em Intimidação e –1 PM no custo das habilidades de medo.
Infestada|Ao acertar um inimigo, por 2 PM, causa perda de 2d6 PV por veneno e deixa enjoado por 1d4 rodadas. Fortitude CD For ou Des evita a condição.
Manáfaga|Ao atingir, Vontade CD For ou Des evita. Se falhar, ganha 1 PM temporário e o alvo perde 1d4 PM.|Formidável
Indignada|Ao errar, +2 no próximo teste de ataque até o fim da cena, cumulativo com outros itens.
Rebote|Cada erro contra inimigo dá uma carga, máximo 3. Ao acertar, gasta todas e causa +1d6 por carga.
`).map(rule => ({ ...rule, source: 'Heróis de Arton · p. 256' })).concat(upgradesFrom(`
Reflexiva|Uma vez por rodada, pague PM iguais ao círculo da magia que o tem como alvo para refleti-la com a mesma CD e efeitos.|Cristalina
Ressonante|Ao acertar, por 2 PM provoque uma onda noutra criatura em alcance curto. Se o mesmo ataque vencer a Defesa dela, causa metade do dano original, como psíquico.
Sepulcral|Ao acertar usando PM de Tumular, o alvo não recupera PV por 1d4 rodadas.|Tumular
Sombria|+2 em Furtividade enquanto empunhada, cumulativo com outros itens. Permite lançar Escuridão. Se já puder lançá-la, custa 1 PM a menos.
Vampírica|Por 1 PM ao atacar, causa +2d6 de trevas e cura você em valor igual ao dano de trevas do efeito.
`).map(rule => ({ ...rule, source: 'Heróis de Arton · p. 257' })));
}

function supplementImprovements(item: Entry, modifiesSkill: boolean): Upgrade[] {
  const category = item.fields.category;
  const tool = category === 'Ferramentas' || category === 'Vestuário';
  const religious = ['Armadura', 'Escudo', 'Ferramentas', 'Vestuário'].includes(category);
  const heroRules = [
    ...(category === 'Escudo' ? upgradesFrom('Balístico|Ataque com escudo pode gastar uma bala para +2d6 de dano. Capacidade 2, recarga com ação completa.|Reforçada') : []),
    ...(['Armadura', 'Vestuário'].includes(category) ? upgradesFrom('Deslumbrante|+1 na CD das habilidades baseadas em Carisma.|Banhado a ouro/Cravejado de gemas') : []),
    ...(category === 'Arma' && /corte|perfuração/i.test(item.fields.damageType ?? '') ?
      upgradesFrom('Farpada|Críticos deixam o alvo sangrando e impõem –5 nos testes de Constituição para remover a condição até o fim da cena.|Cruel') : []),
    ...(category === 'Arma' && item.fields.purpose === 'Corpo a corpo' ? upgradesFrom('Guarda|+1 na Defesa e nos testes contra manobras.') : []),
    ...(category === 'Armadura' ? upgradesFrom(
      'Injetora|Ação de movimento para ingerir uma dose de preparado ou poção armazenada. Capacidade de uma dose e recarga com ação completa.\n' +
      'Prudente|Com a regra Falhas Críticas, uma vez por dia role duas vezes na tabela e escolha um resultado.',
    ) : []),
    ...(category === 'Munição' ? upgradesFrom(
      'Fósforo|O dano diminui um passo. Ao atingir, deixa o alvo ofuscado por uma rodada.\n' +
      'Incendiária|+1 de dano de fogo. Se acertar por 5 ou mais, deixa o alvo em chamas.',
    ) : []),
    ...(category === 'Arma' && ((item.fields.purpose === 'Corpo a corpo' && /impacto/i.test(item.fields.damageType ?? '')) ||
      /arma de fogo/i.test(item.fields.proficiency ?? '')) ? upgradesFrom(
        'Pressurizada|Ação completa para pressurizar. Descarregue ao atacar para ganhar +2 no ataque e no dano.',
      ) : []),
    ...(category === 'Esotéricos' ? upgradesFrom('Potencializador|Aumenta para +2 o bônus no limite de PM para magias.|Canalizador') : []),
    ...(tool ? upgradesFrom('Brasonado|No primeiro teste de Diplomacia para mudar atitude na cena, pode usar outra perícia beneficiada pelo item contra quem aprecia ostentação.\nUsado|Uma vez por dia, rerrole um 1 natural em teste de perícia com o item. Só é adquirido de segunda mão.') : []),
  ];
  const threatRules = [
    ...(category === 'Arma' ? upgradesFrom('Penetrante|Ignora 5 pontos da RD do alvo.|Cruel') : []),
    ...(tool && modifiesSkill ? upgradesFrom('Multifuncional|Escolha outra perícia do mesmo atributo. O item também funciona nela, exceto em testes de ataque.') : []),
  ];
  const godRules = [
    ...(category === 'Arma' ? upgradesFrom('Conduíte|Reduz em 1 PM o custo de Abençoar Arma nesta arma.') : []),
    ...(religious ? upgradesFrom('Diligente|Reduz em 1 PM o custo de Prece de Combate.\nInscrito|Conta como símbolo sagrado da divindade inscrita, incluindo +1 em resistências para seus devotos.') : []),
    ...((religious || category === 'Arma') ? upgradesFrom('Canônico|Se for devoto da divindade inscrita, ganha +1 na CD de habilidades mágicas.\nDevotado|Escolha um poder concedido que custa PM. Seu custo diminui em 1 PM.|Inscrito') : []),
  ];
  return [
    ...heroRules.map(rule => ({ ...rule, source: 'Heróis de Arton · pp. 239–240' })),
    ...threatRules.map(rule => ({ ...rule, source: 'Ameaças de Arton · p. 399' })),
    ...godRules.map(rule => ({ ...rule, source: 'Deuses de Arton · p. 54' })),
  ];
}

const esotericEnchants = upgradesFrom(`
Abafador|Se uma criatura falhar na resistência contra sua magia, a CD das habilidades dela diminui em 2 por uma rodada.
Bélico|Magias de dano causam +1d10 de essência.
Caridoso|Ao gastar pelo menos 1 PM para lançar magia em um aliado, ganha 1 PM temporário para aprimorar a próxima magia na cena, fora do limite.
Chocante|Magias elétricas causam um dado extra e deixam o alvo ofuscado por uma rodada.
Clemente|Magias de cura curam um dado extra.
Contido|Por +1 PM, sua magia pode causar dano não letal.
Embusteiro|O esotérico parece um item mundano. Concede Magia Discreta; se já possui, reduz seu custo em 1 PM e soma Carisma à CD para perceber a magia.
Emergencial|Uma vez por rodada, por 4 PM, lance como reação uma magia de cura de execução de movimento, padrão ou completa em você ou aliado próximo que sofreu dano.
Encadeado|Uma vez por cena, ao reduzir um inimigo a 0 PV com magia, pode causar metade do dano a outro inimigo no alcance original, sujeito à resistência original.
Escultor|Por 1 PM, converta cone em linha (dobro do comprimento) ou linha em cone (um terço do comprimento).
Frugal|Aceite –2 na CD de uma magia que afete inimigos e permita resistência para gastar 2 PM a menos.
Glacial|Magias de frio causam um dado extra e deixam os alvos vulneráveis por uma rodada.
Imperioso|A ação para comandar seus efeitos de magia diminui uma categoria. Apenas um comando pode ser livre por rodada.
Implacável|Por +2 PM, afete um alvo em alcance sem linha de efeito se o vê ou o viu no último turno.|Outro encanto
Incriminador|Uma vez por cena, por 3 PM, crie a ilusão de que outra criatura em alcance médio lançou sua magia. Quem a identificar pode desacreditar com Vontade, CD da magia.
Inflamável|Magias de fogo causam um dado extra e deixam o alvo em chamas. Se já deixarem, aumentam o dano das chamas em +1d6.
Inquisidor|+1 na CD de magia divina contra não devotos do deus inscrito, ou +2 se você tiver Devoto Fiel desse deus.
Insistente|Efeitos normalmente aplicados ao lançar uma magia de dano contínuo também se aplicam na segunda rodada.
Khalmyrita|Pode usar a média dos dados para efeitos variáveis de magia. Incompatível com Nímbico.
Majestoso|+1 na CD das magias arcanas, ou +2 se você tiver a habilidade de classe Magias.|Outro encanto
Nímbico|Pode rerrolar dados de efeitos variáveis até seus PM atuais e perde 1 PM por resultado par adicional. Incompatível com Khalmyrita.
Pulverizante|Por 2 PM, desintegre uma criatura reduzida a 0 PV pela magia e seus itens mundanos. Incompatível com Contido.|Outro encanto
Retaliador|Para cada 10 pontos de dano inimigo evitados por RD de uma de suas magias, +1 à CD da próxima magia de dano até o fim do próximo turno.
Sanguessuga|Se pelo menos um inimigo falhar na resistência da sua magia, você recebe 10 PV temporários.
Traiçoeiro|Incluir um aliado numa magia hostil impõe –2 à resistência de todos os afetados. O aliado não pode resistir, ser imune nem se beneficiar do efeito.
Verdugo|Na primeira vez por cena que reduzir um inimigo a 0 PV com uma magia, suas magias ganham +1 de dano por dado até o fim da cena.
`).map(rule => ({ ...rule, source: 'Heróis de Arton · pp. 260–261' }));

const accessoryEnchants = upgradesFrom(`
Aconchegante|Melhora o descanso em uma categoria.
Ajudante|Aumenta em +2 o bônus da ferramenta em uma perícia.
Autoritário|+2 em Intimidação, cumulativo com outros bônus do item, e +2 à CD de efeitos de medo.
Compacto|O equipamento não ocupa espaços.
Imaculado|+2 em Diplomacia, cumulativo com outros bônus do item, e +2 à CD dos efeitos de aparente inofensividade ou nobreza.
Insinuante|+2 em Enganação, cumulativo com outros bônus do item, e +2 à CD de efeitos mentais.
Ligeiro|Vista ou retire o item como ação livre.
Prontidão|Se estiver em alcance curto, pode empunhar ou guardar o item como ação livre ou sacá-lo como parte de uma reação que o utilize.
`).map(rule => ({ ...rule, source: 'Heróis de Arton · p. 262' }));

export function inventoryUpgradePool(mode: MasterItemMode, item: Entry): Upgrade[] {
  const { category, subcategory, name, description, damageType } = item.fields;
  if (enchanted(item) || category === 'Acessórios mágicos') return [];
  const weapon = category === 'Arma';
  const armor = category === 'Armadura';
  const shield = category === 'Escudo';
  const heavy = /pesada/i.test(subcategory ?? '');
  const focus = category === 'Esotéricos';
  const tool = category === 'Ferramentas';
  const clothing = category === 'Vestuário';
  const modifiesSkill = /perícia|acrobacia|adestramento|atuação|atletismo|cavalgar|conhecimento|cura|diplomacia|engan[aç]|fortitude|furtividade|guerra|iniciativa|intimidação|intuição|investigação|jogatina|ladinagem|misticismo|nobreza|ofício|percepção|pilotagem|reflexos|religião|sobrevivência|vontade/i
    .test(description ?? '');
  if (category === 'Munição') {
    const projectile = normalize(name);
    const damageType = item.fields.damageType ||
      (/^(pedras?|bolas? de ferro|flechas? de caca)\b/.test(projectile) ? 'Impacto' : 'Perfuração');
    const asWeapon = { ...item, fields: { ...item.fields, category: 'Arma', purpose: 'À distância', damageType, proficiency: '' } };
    const weaponRules = inventoryUpgradePool(mode, asWeapon).filter(rule =>
      !['Mira telescópica', 'Conduíte'].includes(rule.name));
    return mode === 'superior' ? [...weaponRules, ...supplementImprovements(item, modifiesSkill)] : weaponRules;
  }
  if (mode === 'magic') {
    if (weapon || armor || shield) return [
      ...(weapon ? weaponEnchants : armorEnchants).map(rule => ({ ...rule, source: basic + ' · pp. 334–339' })),
      ...supplementEnchants(weapon),
    ];
    if (focus) return esotericEnchants;
    if (!tool && !clothing && category !== 'Equipamento de Aventura') return [];
    return accessoryEnchants.filter(rule =>
      rule.name === 'Compacto' || rule.name === 'Prontidão' || (rule.name === 'Ajudante' ? tool && modifiesSkill : clothing));
  }
  const supplemental = supplementImprovements(item, modifiesSkill);
  if (!superiorTypes.includes(category)) return [];
  const materialIndex = weapon ? 0 : shield ? 3 : focus ? 4 : heavy ? 2 : 1;
  const materialGroup = weapon ? 0 : focus ? 2 : 1;
  const specialMaterials: Upgrade[] = weapon || armor || shield || focus ? materials.filter(material => material.prices[materialIndex] >= 0 &&
    (material.name !== 'Madeira Tollon' || focus || (weapon && /^(arco|bordão|clava|lança|pique|tacape|flechas?|virotes?|dardos?)\b/i.test(name)) ||
      (shield && /escudo leve/i.test(name)))).map(material => ({
        name: 'Material especial · ' + material.name,
        surcharge: material.prices[materialIndex],
        effect: material.effects[materialGroup] +
          (material.name === 'Matéria vermelha' ? ' O usuário sofre –2 em perícias de Carisma, exceto Intimidação.' : '') +
          ` Adicional de T$ ${gp(material.prices[materialIndex])}.`,
        source: basic + ' · pp. 166–168',
      })) : [];
  if (armor || shield || focus) specialMaterials.push({
    name: 'Material especial · Couro de dragão', source: basic + ' · p. 311',
    effect: focus ? 'Por 1 PM, +1 de dano por dado em magia do tipo do sopro.' :
      `+${heavy ? 2 : 1} na Defesa, RD ${heavy ? 20 : 10} contra o tipo do sopro e resistência a magia +${heavy ? 5 : 2}.`,
  });
  const supplementaryMaterialPrices: Record<string, number[]> = {
    'Casco de monstro': [750, 750, 6000, 750, 6000],
    Lanajuste: [600, 1500, 3000, 1500, 3000],
    Prata: [600, 1500, 3000, 1500, 400],
  };
  if (weapon || armor || shield || focus) specialMaterials.push(...upgradesFrom(`
Casco de monstro|${weapon ? 'Conta como arma primitiva.' : focus ? 'Ao lançar magia, RD 5 contra o próximo dano até a próxima rodada.' : 'Reduz a penalidade em 1. Em armaduras pesadas, permite até 1 ponto de Des na Defesa.'} Um item mundano de casco sofre +1 por dado de impacto.
Couraça de kaiju|${weapon ? 'Aumenta o dano um passo. Por 2 PM, ignora efeitos que reduzem o dano do ataque, exceto RD.' : focus ? 'Por 2 PM, ignora efeitos que reduzem o dano da magia, exceto RD e resistências da própria magia.' : `RD ${heavy ? 20 : 10}/mágico.`}
${armor || focus ? 'Couro de bulette|' + (focus ? 'Rerrole resultados 1 no dano de magias de ácido.' : `Escavação com metade do deslocamento e redução de ácido ${heavy ? 10 : 5}.`) : ''}
${!weapon || /corte|perfuração/i.test(damageType ?? '') ? 'Cristal de sol|' + (weapon ? '+2 de dano de fogo.' : focus ? 'Por 1 PM, a magia de fogo incendeia quem falhar na resistência ou aumenta as chamas em +1d6.' : 'Role dois dados e use o melhor em resistências contra frio.') : ''}
Lanajuste|${weapon ? 'Ignora penalidades de combate submerso e pode ser usada por devotos do Oceano.' : focus ? 'Rerrole resultados 1 no dano de magias de corte.' : `Redução de corte ${heavy ? 10 : 5}.`}
Pena de kraken|${weapon ? 'Aumenta o dano dois passos em críticos, antes da multiplicação.' : focus ? 'Bônus numérico do esotérico aumenta em +1.' : `Quem errar um ataque corpo a corpo perde ${heavy ? 10 : 5} PV.`}
Prata|${weapon ? '+2 de dano em espíritos e mortos-vivos e conta como arma mágica contra eles.' : focus ? '+2 de dano de magias em espíritos e mortos-vivos.' : `RD ${heavy ? 10 : 5} contra espíritos e mortos-vivos.`} Pode ser combinada com outro material, contando separadamente.
Quitina Razza|${weapon || focus ? 'Ao obter o máximo em dado de dano básico, role um dado extra. Repita se obtiver o máximo novamente.' : `+${heavy ? 2 : 1} na Defesa e +${heavy ? 5 : 2} em Percepção.`}
`.replace(/^\s*\n/gm, '')).map(rule => ({
    ...rule, name: 'Material especial · ' + rule.name, source: 'Ameaças de Arton · pp. 399–401',
    surcharge: supplementaryMaterialPrices[rule.name]?.[materialIndex],
  })));
  return [
    ...[...superiorCommon, ...(weapon ? superiorWeapons : armor || shield ? superiorArmor : focus ? superiorFocus : []),
      ...(tool || clothing ? modifiesSkill ? [{ name: 'Aprimorado', effect: '+1 na perícia modificada pelo item.' }] : [] : []),
    ].map(rule => ({ ...rule, source: basic + ' · pp. 164–168' })),
    ...supplemental, ...specialMaterials,
  ];
}

export function availableInventoryUpgrades(mode: MasterItemMode, item: Entry, names: string[]) {
  return inventoryUpgradePool(mode, item).filter(rule =>
    upgradeAllowed(item, rule, names) && (rule.name === 'Material especial · Prata' ||
      !rule.name.startsWith('Material especial · ') ||
      !names.some(name => name.startsWith('Material especial · ') && name !== 'Material especial · Prata')))
    .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
}

const wealth: { tiers: number[]; dice: string; names: string[] }[] = [
  { tiers: [25, 0, 0], dice: '4d4', names: ['Ágata', 'Hematita'] },
  { tiers: [40, 0, 0], dice: '1d4x10', names: ['Quartzo rosa', 'Topázio', 'Rolo de linho'] },
  { tiers: [55, 10, 0], dice: '2d4x10', names: ['Bracelete de ouro', 'Vaso de prata'] },
  { tiers: [70, 30, 0], dice: '4d6x10', names: ['Ametista', 'Pérola branca', 'Tapeçaria de lã'] },
  { tiers: [85, 50, 5], dice: '1d6x100', names: ['Alexandrita', 'Pérola negra', 'Espada cerimonial'] },
  { tiers: [95, 65, 15], dice: '2d6x100', names: ['Pente com gemas', 'Harpa ornamentada'] },
  { tiers: [99, 80, 25], dice: '2d8x100', names: ['Opala negra', 'Pintura antiga', 'Lingote de ouro'] },
  { tiers: [100, 90, 40], dice: '4d10x100', names: ['Esmeralda', 'Pingente de safira', 'Manto de veludo e seda'] },
  { tiers: [0, 95, 60], dice: '6d12x100', names: ['Anel de prata e safira', 'Diamante branco', 'Ídolo de ouro'] },
  { tiers: [0, 99, 75], dice: '2d10x1.000', names: ['Diamante vermelho', 'Anel de ouro e rubi'] },
  { tiers: [0, 100, 85], dice: '6d8x1.000', names: ['Coroa de ouro com gemas', 'Baú de mitral com diamantes'] },
  { tiers: [0, 0, 95], dice: '1d10x10.000', names: ['Arca de lingotes e pedras preciosas'] },
  { tiers: [0, 0, 100], dice: '4d12x10.000', names: ['Sala forrada de moedas'] },
];

function diceTotal(expression: string, random: Random) {
  const match = /^(\d+)(?:d(\d+)(?:\+(\d+))?)?(?:x([\d.]+))?$/i.exec(expression);
  if (!match) return 0;
  const [, times, sides, bonus, multiplier] = match;
  const dice = sides ? Array.from({ length: Number(times) }, () => rand(Number(sides), random)).reduce((a, b) => a + b, 0) : Number(times);
  return (dice + Number(bonus ?? 0)) * Number(multiplier?.replace(/\./g, '') ?? 1);
}

const table = (values: string) => values.split(';').map(value => {
  const [max, ...name] = value.trim().split(' ');
  return [Number(max), name.join(' ')] as [number, string];
});
const tableValue = (list: Table, roll: number) => list.find(([limit]) => roll <= limit)?.[1] ?? '—';

const diverse = table('2 Ácido;4 Água benta;5 Alaúde élfico;6 Algemas;8 Baga-de-fogo;23 Bálsamo restaurador;24 Bandana;25 Bandoleira de poções;30 Bomba;31 Botas reforçadas;32 Camisa bufante;33 Capa esvoaçante;34 Capa pesada;35 Casaco longo;36 Chapéu arcano;38 Coleção de livros;40 Cosmético;42 Dente-de-dragão;43 Enfeite de elmo;44 Elixir do amor;46 Equipamento de viagem;56 Essência de mana;57 Estojo de disfarces;58 Farrapos de ermitão;59 Flauta mística;66 Fogo alquímico;67 Gorro de ervas;69 Líquen lilás;70 Luneta;71 Luva de pelica;73 Maleta de medicamentos;74 Manopla;75 Manto eclesiástico;78 Mochila de aventureiro;80 Musgo púrpura;81 Organizador de pergaminhos;83 Ossos de monstro;85 Pó de cristal;87 Pó de giz;88 Pó do desaparecimento;89 Robe místico;91 Saco de sal;92 Sapatos de camurça;94 Seixo de âmbar;95 Sela;96 Tabardo;97 Traje da corte;99 Terra de cemitério;100 Veste de seda');
const equipmentTables = [
  table('3 Adaga;5 Alabarda;7 Alfange;10 Arco curto;13 Arco longo;15 Azagaia;16 Balas (20);18 Besta leve;20 Besta pesada;23 Bordão;24 Chicote;27 Cimitarra;30 Clava;31 Corrente de espinhos;33 Espada bastarda;38 Espada curta;43 Espada longa;46 Flechas (20);49 Florete;51 Foice;53 Funda;55 Gadanho;56 Katana;59 Lança;60 Lança montada;63 Maça;66 Machadinha;67 Machado anão;70 Machado de batalha;73 Machado de guerra;74 Machado táurico;76 Mangual;77 Marreta;80 Martelo de guerra;83 Montante;84 Mosquete;85 Pedras (20);88 Picareta;90 Pique;92 Pistola;93 Rede;96 Tacape;98 Tridente;100 Virotes (20)'),
  table('5 Armadura de couro;10 Brunea;25 Armadura completa;30 Cota de malha;45 Couraça;55 Couro batido;65 Escudo leve;80 Escudo pesado;85 Gibão de peles;90 Loriga segmentada;100 Meia armadura'),
  table('10 Bolsa de pó;25 Cajado arcano;35 Cetro elemental;42 Costela de lich;50 Dedo de ente;55 Luva de ferro;65 Medalhão de prata;75 Orbe cristalino;85 Tomo hermético;100 Varinha arcana'),
];
const potions = table('1 Abençoar Alimentos (óleo);3 Área Escorregadia (granada);6 Arma Mágica (óleo);7 Compreensão;15 Curar Ferimentos (2d8+2 PV);18 Disfarce Ilusório;20 Escuridão (óleo);22 Luz (óleo);24 Névoa (granada);26 Primor Atlético;28 Proteção Divina;30 Resistência a Energia;32 Sono;33 Suporte Ambiental;34 Tranca Arcana (óleo);35 Visão Mística;36 Vitalidade Fantasma;38 Escudo da Fé (duração cena);40 Alterar Tamanho;42 Aparência Perfeita;43 Armamento da Natureza (óleo);49 Bola de Fogo (granada);51 Camuflagem Ilusória;53 Concentração de Combate (duração cena);62 Curar Ferimentos (4d8+4 PV);66 Físico Divino;68 Mente Divina;70 Metamorfose;75 Purificação;77 Velocidade;79 Vestimenta da Fé (óleo);80 Voz Divina;82 Arma Mágica (óleo, bônus +3);88 Curar Ferimentos (7d8+7 PV);89 Físico Divino (três atributos);92 Invisibilidade (duração cena);96 Bola de Fogo (granada, 10d6);100 Curar Ferimentos (11d8+11 PV)');
const accessoryLimits = [
  [2,7,12,14,19,24,29,34,40,46,52,59,65,71,77,82,84,89,96,98,100],
  [4,8,10,14,18,24,30,34,38,42,46,50,54,58,64,68,74,80,86,88,94,100],
  [2,4,9,15,21,27,34,40,46,52,57,60,67,72,77,82,87,89,94,96,98,100],
];
const specificLimits = [
  [5,15,25,30,35,40,45,50,55,60,67,72,77,82,87,92,95,100],
  [10,20,25,32,42,49,59,66,76,83,88,93,100],
];
const rankNames = ['menor', 'médio', 'maior'];
function candidates(categories: string[], supplements: boolean, filter: (item: Entry) => boolean) {
  return inventoryCatalog.filter(item => categories.includes(item.fields.category) && filter(item) && (supplements || item.id.startsWith('basic-')));
}

function equipmentRoll(group: number, supplements: boolean, random: Random, upgrade: boolean) {
  const categories = group === 0 ? ['Arma'] : group === 1 ? ['Armadura', 'Escudo'] : ['Esotéricos'];
  const pool = candidates(categories, supplements, item => !enchanted(item) && (!upgrade || !ammo(item)));
  if (supplements) return choice(pool, random);
  const named = tableValue(equipmentTables[group], rand(100, random));
  return pool.find(item => normalize(item.fields.name) === normalize(named)) ??
    (upgrade ? choice(pool, random) : { id: '', fields: { name: named } });
}

export function treasureChallenge(nd: string, quantity: number) {
  const base = nd === '1/4' ? 0.25 : nd === '1/2' ? 0.5 : Number(nd);
  const computed = base < 1 ? base * quantity : Math.floor(base + 2 * Math.log2(quantity));
  const tableND = computed >= 1 ? String(Math.min(20, Math.floor(computed))) : computed >= 0.5 ? '1/2' : '1/4';
  return { computed, tableND };
}

function groupOf(die: number, magic: boolean) {
  return magic ? die <= 2 ? 0 : die === 3 ? 1 : 2 : die <= 3 ? 0 : die <= 5 ? 1 : 2;
}

function treasureItem(value: string, supplements: boolean, random: Random, rerollType: number): string[] {
  if (value === '—') return ['Nenhum item.'];
  if (value === 'Diverso') {
    const extra = supplements && rand(2, random) === 2 ? choice(candidates(['Equipamento de Aventura', 'Alquímicos', 'Vestuário', 'Ferramentas'],
      true, item => !item.id.startsWith('basic-') && !enchanted(item)), random) : undefined;
    return [extra ? `Diverso · ${extra.fields.name}` : `Diverso · ${tableValue(diverse, rand(100, random))}`];
  }
  const potion = /^(\S+) poç/.exec(value);
  if (potion) {
    return Array.from({ length: diceTotal(potion[1], random) }, () => {
      const percentile = Math.min(100, rand(100, random) + (value.includes('+%') ? 20 : 0));
      return `Poção · ${tableValue(potions, percentile)}`;
    });
  }
  const magic = value.startsWith('Mágico');
  const die = rerollType || rand(6, random);
  const group = groupOf(die, magic);
  if (value.startsWith('Equipamento')) {
    const item = equipmentRoll(group, supplements, random, false);
    return item ? [`Equipamento · ${item.fields.name}`] : [value];
  }
  if (magic) {
    const rank = rankNames.findIndex(name => value.includes(name));
    if (rank < 0) return [value];
    if (group === 2) {
      const pool = candidates(['Acessórios mágicos'], supplements, item => normalize(item.fields.subcategory ?? '').includes(['menor', 'medi', 'maior'][rank]));
      const roll = rand(100, random);
      const index = accessoryLimits[rank].findIndex(max => roll <= max);
      const item = supplements || pool.length !== accessoryLimits[rank].length ? choice(pool, random) : pool[index];
      return item ? [item.fields.name, `Acessório ${rankNames[rank]} · T$ ${item.fields.price}`, item.fields.description].filter(Boolean) : [value];
    }
    const specificPool = rank === 2 && rand(100, random) >= 91 ?
      candidates(group === 0 ? ['Arma'] : ['Armadura', 'Escudo'], supplements, enchanted) : [];
    const specificRoll = specificPool.length ? rand(100, random) : 0;
    const specific = !supplements && specificPool.length === specificLimits[group].length ?
      specificPool[specificLimits[group].findIndex(max => specificRoll <= max)] : choice(specificPool, random);
    if (specific) return [specific.fields.name, `Item específico · T$ ${specific.fields.price}`, specific.fields.description].filter(Boolean);
    const item = equipmentRoll(group, supplements, random, true);
    const generated = item && generateItem('magic', item, rank + 1, random, supplements, true);
    return generated ? [generated.title, ...generated.details] : [value];
  }
  const item = equipmentRoll(group, supplements, random, true);
  const count = Number(/\((\d)/.exec(value)?.[1]);
  const generated = item && generateItem('superior', item, count, random, supplements, true);
  return generated ? [generated.title, ...generated.details] : [value];
}

export function rollTreasures(nd: string, quantity: number, multiplier: TreasureMultiplier, each: boolean,
  supplements: boolean, random: Random = Math.random): LootResult | undefined {
  if (!treasureTable[nd] || !Number.isInteger(quantity) || quantity < 1 || quantity > 50) return undefined;
  const { computed, tableND } = treasureChallenge(nd, quantity);
  const rolledND = each ? nd : tableND;
  const row = treasureTable[rolledND];
  const times = (each ? quantity : 1) * (multiplier === 'Dobro' ? 2 : 1);
  const details: string[] = [];
  for (let i = 0; i < times; i++) {
    const cashRoll = rand(100, random);
    const itemRoll = rand(100, random);
    const money = tableValue(row.money, cashRoll);
    const item = tableValue(row.items, itemRoll);
    details.push(`Rolagem ${i + 1} · Dinheiro ${cashRoll}% · Itens ${itemRoll}%`);
    const coin = /^(\S+) (TC|T\$|TO)$/.exec(money);
    const riches = /^(\S+) riquezas? (menor(?:es)?|médias?|maior(?:es)?)/.exec(money);
    if (coin) {
      const amount = diceTotal(coin[1], random);
      details.push(`${coin[2]} ${gp(multiplier === 'Metade' ? Math.floor(amount / 2) : amount)}`);
    } else if (riches) {
      const rank = riches[2].startsWith('menor') ? 0 : riches[2].startsWith('médi') ? 1 : 2;
      const amount = diceTotal(riches[1], random);
      for (let n = 0; n < amount; n++) {
        const percentile = Math.min(100, rand(100, random) + (money.includes('+%') ? 20 : 0));
        const found = wealth.find(value => value.tiers[rank] >= percentile)!;
        details.push(`Riqueza · ${choice(found.names, random)} · T$ ${gp(diceTotal(found.dice, random))}`);
      }
    } else details.push('Nenhuma moeda ou riqueza.');
    if (item.endsWith('2D')) {
      const first = rand(6, random);
      const second = rand(6, random);
      details.push(`Tipo de item · role duas vezes e escolha · d6 = ${first} ou ${second}`,
        'Opção 1', ...treasureItem(item.slice(0, -2), supplements, random, first),
        'Opção 2', ...treasureItem(item.slice(0, -2), supplements, random, second));
    } else details.push(...treasureItem(item, supplements, random, 0));
  }
  if (!each && String(computed) !== tableND && !(computed === 0.25 && tableND === '1/4') && !(computed === 0.5 && tableND === '1/2')) {
    details.unshift(`ND calculado ${gp(computed)} · Linha consultada ND ${tableND}`);
  }
  details.push(`${basic} · Tabelas 8-1 a 8-15 (pp. 328–343)`);
  return { title: `Recompensa · ND ${rolledND} · ${multiplier}`, details };
}
