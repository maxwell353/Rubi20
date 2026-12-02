import referenceData from './bestiaryReferenceData.json';

export type ThreatCondition = { name: string; duration: string };
export type ThreatRoll = { name: string; dice: string; bonus: number };
export type ThreatAttack = {
  name: string; bonus: number; dice: string; damageBonus: number; damageType: string;
  extra: { dice: string; type: string }[]; margin: number; multiplier: number; conditions: ThreatCondition[];
};
export type ThreatPower = {
  name: string; effect: string; action?: string; mana?: number; rolls?: ThreatRoll[]; conditions?: ThreatCondition[];
  source?: string; improvements?: string;
};

export type Creature = {
  id: string;
  name: string;
  category: string;
  type: string;
  size: string;
  role: 'Solo' | 'Lacaio' | 'Especial';
  challenge: string;
  description: string;
  subtype?: string;
  imageUrl?: string;
  mana?: number;
  suggestedAttack?: number;
  suggestedDamage?: number;
  qualities?: string;
  attackDetails?: ThreatAttack[];
  spells?: ThreatPower[];
  defense: number;
  hp: number;
  initiative: string;
  perception: string;
  saves: [fortitude: string, reflexes: string, will: string];
  difficulty: number;
  speed: string;
  attributes: [strength: string, dexterity: string, constitution: string, intelligence: string, wisdom: string, charisma: string];
  attacks: string[];
  abilities: ThreatPower[];
  skills: string;
  equipment?: string;
  treasure: string;
  references?: { book: string; page?: number; image?: string }[];
  referenceText?: string;
  referenceRole?: Creature['role'];
  referenceStats?: { hp: string; defense: string };
  summaryOnly?: boolean;
};

const originalCreatures: Creature[] = [
  {
    id: 'vigia-do-brejo', name: 'Vigia do Brejo', category: 'Ermos', type: 'Monstro', size: 'Grande', role: 'Solo', challenge: '2',
    description: 'Um predador coberto de juncos que espera os viajantes nas travessias alagadas. Antes de atacar, bate a cauda na água para afastar os animais menores.',
    defense: 18, hp: 66, initiative: '+5', perception: '+8', saves: ['+9', '+5', '+3'], difficulty: 16, speed: '9m, natação 9m',
    attributes: ['4', '1', '3', '−3', '2', '−2'],
    attacks: ['Mordida +12 (2d6+5 perfuração)', 'Cauda +12 (1d8+5 impacto)'],
    abilities: [
      { name: 'Emboscada na água', effect: 'Na primeira rodada de um combate iniciado enquanto está submerso, o vigia recebe +2 no primeiro teste de ataque.' },
      { name: 'Arrastar para o brejo', effect: 'Ao acertar a cauda, pode puxar o alvo até 3m em sua direção. Reflexos CD 16 evita.' },
    ],
    skills: 'Atletismo +9, Furtividade +5, Sobrevivência +8', treasure: 'Nenhum.',
  },
  {
    id: 'sentinela-de-cinzas', name: 'Sentinela de Cinzas', category: 'Masmorras', type: 'Construto', size: 'Médio', role: 'Especial', challenge: '3',
    description: 'Um guardião de cerâmica negra com brasas acesas nas juntas. Permanece imóvel junto a portões selados até que alguém tente atravessá-los.',
    defense: 21, hp: 82, initiative: '+4', perception: '+6', saves: ['+11', '+4', '+7'], difficulty: 18, speed: '6m',
    attributes: ['4', '0', '4', '—', '1', '−2'],
    attacks: ['Alabarda +14 (2d8+4 corte; alcance 3m)'],
    abilities: [
      { name: 'Cinzas abrasadoras', effect: 'Uma vez por cena, como ação padrão, a sentinela libera cinzas em um cone de 6m. Criaturas na área sofrem 3d6 de fogo. Reflexos CD 18 reduz à metade.' },
      { name: 'Guarda do limiar', effect: 'Enquanto estiver adjacente ao portão que guarda, recebe +2 na Defesa.' },
    ],
    skills: 'Atletismo +10', equipment: 'Alabarda', treasure: 'Metade.',
  },
  {
    id: 'ossada-das-lanternas', name: 'Ossada das Lanternas', category: 'Mortos-vivos', type: 'Morto-vivo', size: 'Médio', role: 'Lacaio', challenge: '1/2',
    description: 'Restos de um antigo vigia que ainda percorre muralhas abandonadas. Sua lanterna de luz azul denuncia sua chegada no escuro.',
    defense: 14, hp: 13, initiative: '+3', perception: '+4', saves: ['+2', '+5', '+2'], difficulty: 12, speed: '9m',
    attributes: ['1', '2', '0', '−2', '0', '−1'],
    attacks: ['Lança +6 (1d6+2 perfuração)'],
    abilities: [
      { name: 'Luz denunciante', effect: 'Como ação de movimento, aponta a lanterna para uma criatura em alcance curto. A próxima tentativa de encontrá-la com Percepção até o início do turno da ossada recebe +2.' },
    ],
    skills: 'Vigilância representada por Percepção +4', equipment: 'Lança e lanterna', treasure: 'Nenhum.',
  },
];

type ReferenceCreature = Omit<Creature, 'role'> & { role?: Creature['role'] };

const communitySummaries: Creature[] = ([
  ['cavaleiro-negro', 'Cavaleiro Negro', 'Mortos-Vivos', 'Morto-vivo', 'Médio', 'Solo', '5', 'Inspirado no Cavaleiro Negro de Dark Souls.'],
  ['serpe-galrasia', 'Serpe de Galrasia', 'Outro', 'Monstro', 'Enorme', 'Solo', '5', ''],
  ['marcrosias-cywryx', 'Marcrosias Cywryx', 'Outro', 'Humanoide', 'Médio', 'Solo', '10', ''],
  ['soberano-caido', 'Soberano Caído', 'Mortos-Vivos', 'Morto-vivo', 'Médio', 'Especial', '8', ''],
] as const).map(([id, name, category, type, size, role, challenge, description]) => ({
  id: `ref-comunidade-${id}`, name, category, type, size, role, referenceRole: role, challenge, description,
  summaryOnly: true, defense: 0, hp: 0, initiative: '—', perception: '—', saves: ['—', '—', '—'],
  difficulty: 0, speed: '—', attributes: ['—', '—', '—', '—', '—', '—'], attacks: [], abilities: [],
  skills: '—', treasure: '—', references: [{ book: 'Bestiário da Comunidade', image: 'Captura de tela 2026-12-01 083924.png' }],
}));

export const bestiary: Creature[] = [
  ...originalCreatures,
  ...communitySummaries,
  {
    id: 'ref-automagnum-opus', name: 'Autômagnum Opus', category: 'Outro',
    type: 'Construto', size: 'Médio', role: 'Especial', referenceRole: 'Especial', challenge: '3',
    description: 'Um construto de madeira, metal e engrenagens expostas que conduz o combate como uma apresentação musical. Sua estrutura em forma de gaiola carrega fitas que balançam enquanto ele marca o ritmo.',
    defense: 18, hp: 75, initiative: '+9', perception: '+2', saves: ['0', '+15', '+3'],
    difficulty: 19, speed: '12m (8q)', attributes: ['2', '6', '3', '—', '-1', '6'],
    qualities: 'Visão no escuro, redução de dano 5 e Evasão.',
    attacks: ['Duas garras +14 (1d3+6, 20/x2).', 'Pés de Compasso +14 (1d6+6, 19/x3).'],
    abilities: [
      { name: 'Mecanismos Performáticos', action: 'Movimento', effect: 'Ativa uma aura de 9m. Para mantê-la, o Autômagnum Opus deve se deslocar ao menos 6m em cada turno, sem passar pelos mesmos quadrados. Ele e os aliados na aura podem fazer uma ação de movimento adicional por turno e recebem +2 nos testes de resistência e na Defesa.' },
      { name: 'Metrônomo', effect: 'No início de cada turno, alterna entre Tique e Taque, começando em Tique. O compasso dura até o início do turno seguinte. Tique reduz o deslocamento à metade e concede +2 na Defesa. Taque dobra o deslocamento, concede +2 em testes de ataque e acrescenta +1d8 ao dano de um acerto, uma vez na rodada.' },
      { name: 'Melodia de Repetição', effect: 'No início do turno, criaturas a até 9m que ouvem o tique-taque fazem Vontade (CD 19). Quem falha fica Sincronizado e deve repetir, na mesma ordem, as ações que o construto executou no turno anterior, incluindo deslocamento e ataques quando possível. A sequência é atualizada a cada turno. Um sucesso concede imunidade à habilidade até o fim da cena.' },
      { name: 'Evasão', action: 'Passiva', effect: 'Se passar num teste de Reflexos contra um efeito que causaria dano, evita todo o dano.' },
    ],
    skills: 'Acrobacia +9, Atletismo +5, Atuação +9, Enganação +9, Furtividade +9, Iniciativa +9, Percepção +2.',
    treasure: 'Padrão.',
    references: [{ book: 'Bestiário da Comunidade', image: 'Captura de tela 2026-12-01 084034.png' }],
  },
  ...(referenceData as unknown as ReferenceCreature[]).map(creature => ({
    ...creature,
    role: creature.role ?? 'Especial',
    referenceRole: creature.role,
  })),
];

export function bestiaryRole(creature: Creature) {
  return creature.references?.length ? creature.referenceRole : creature.role;
}
