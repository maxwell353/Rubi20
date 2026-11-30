export const partnerRanks = ['Iniciante', 'Veterano', 'Mestre'] as const;
type Progression = readonly [string, string, string];

// Resumos do Livro Básico — Jogo do Ano, pp. 260–262.
const core: Record<string, Progression> = {
  Adepto: [
    'Suas magias de 1º círculo custam 1 PM a menos.',
    'Suas magias de 1º e 2º círculos custam 1 PM a menos.',
    'Suas magias de 1º e 2º círculos custam 1 PM a menos. Essa redução se acumula com outras reduções de custo.',
  ],
  Ajudante: [
    '+2 em duas perícias escolhidas pelo parceiro. Luta e Pontaria ficam de fora.',
    '+2 em três perícias escolhidas pelo parceiro. Luta e Pontaria ficam de fora.',
    '+4 em três perícias escolhidas pelo parceiro. Luta e Pontaria ficam de fora.',
  ],
  Assassino: [
    'Você ganha Ataque Furtivo +1d6. Se já tiver a habilidade, some os dados.',
    'Você ganha Ataque Furtivo +1d6, cumulativo com o seu, e o bônus por flanquear contra um inimigo por rodada.',
    'Você ganha Ataque Furtivo +2d6, cumulativo com o seu, e o bônus por flanquear contra um inimigo por rodada.',
  ],
  Atirador: [
    'Uma vez por rodada, acrescente +1d6 ao dano de um ataque à distância.',
    'Uma vez por rodada, acrescente +1d10 ao dano de um ataque à distância.',
    'Uma vez por rodada, acrescente +2d8 ao dano de um ataque à distância.',
  ],
  Combatente: [
    '+2 nos testes de ataque.',
    '+3 nos testes de ataque.',
    '+4 nos testes de ataque. Uma vez por rodada, gaste 5 PM para realizar um ataque extra.',
  ],
  Destruidor: [
    'Uma vez por rodada, como ação livre, gaste 1 PM para causar 2d6 de dano a um alvo em alcance curto. O parceiro define o tipo entre ácido, eletricidade, fogo e frio.',
    'Uma vez por rodada, como ação livre, cause 2d6 por 1 PM ou 4d6 por 2 PM a um alvo em alcance curto. O parceiro define o tipo entre ácido, eletricidade, fogo e frio.',
    'Uma vez por rodada, como ação livre, cause 2d6 por 1 PM ou 4d6 por 2 PM a um alvo em alcance curto, ou 6d6 por 4 PM numa área de 6 m de raio em alcance médio. Use o tipo de dano do parceiro.',
  ],
  Fortão: [
    'Uma vez por rodada, acrescente +1d8 ao dano de um ataque corpo a corpo.',
    'Uma vez por rodada, acrescente +1d12 ao dano de um ataque corpo a corpo.',
    'Uma vez por rodada, acrescente +3d6 ao dano de um ataque corpo a corpo.',
  ],
  Guardião: ['+2 na Defesa.', '+3 na Defesa.', '+4 na Defesa e +2 nos testes de resistência.'],
  Magivocador: [
    'Suas magias de dano ganham um dado extra do mesmo tipo.',
    'Suas magias de dano ganham um dado extra do mesmo tipo. A CD para resistir às suas magias aumenta em 1.',
    'Suas magias de dano ganham dois dados extras do mesmo tipo. A CD para resistir às suas magias aumenta em 2.',
  ],
  Médico: [
    'Uma vez por rodada, gaste 1 PM para curar 1d8+1 PV de uma criatura adjacente.',
    'Uma vez por rodada, em uma criatura adjacente, cure 1d8+1 PV por 1 PM ou gaste 3 PM para curar 3d8+3 PV ou remover uma condição prejudicial.',
    'Uma vez por rodada, em uma criatura adjacente, cure 1d8+1 PV por 1 PM, cure 3d8+3 PV ou remova uma condição prejudicial por 3 PM, ou cure 6d8+6 PV por 5 PM.',
  ],
  Perseguidor: [
    '+2 em Percepção e Sobrevivência.',
    '+2 em Percepção e Sobrevivência. Você pode usar Sentidos Aguçados.',
    '+2 em Percepção e Sobrevivência. Você pode usar Sentidos Aguçados e Percepção às Cegas.',
  ],
  Vigilante: [
    '+2 em Percepção e Iniciativa.',
    '+2 em Percepção e Iniciativa. Você pode usar Esquiva Sobrenatural.',
    '+2 em Percepção e Iniciativa. Você pode usar Esquiva Sobrenatural e Olhos nas Costas.',
  ],
};

const horse: Progression = [
  'Deslocamento de 12 m e uma ação de movimento extra por turno, apenas para se deslocar.',
  'Deslocamento de 15 m, uma ação extra para se deslocar por turno e +2 em ataques corpo a corpo.',
  'Deslocamento de 15 m, duas ações extras para se deslocar por turno e +2 em ataques corpo a corpo.',
];
const wolf: Progression = [
  'Deslocamento de 12 m e uma ação extra para se deslocar por turno.',
  'Deslocamento de 15 m, uma ação extra para se deslocar por turno e +1d8 em uma rolagem de dano corpo a corpo por rodada.',
  'Mantém os benefícios de veterano e, uma vez por rodada, pode tentar derrubar como ação livre após acertar um ataque corpo a corpo.',
];

const mounts: Record<string, Progression> = {
  Cavalo: horse,
  Pônei: horse,
  'Cão de caça': [
    'Deslocamento de 9 m, faro e uma ação extra para se deslocar por turno.',
    'Deslocamento de 12 m, faro, uma ação extra para se deslocar por turno e +2 na Defesa.',
    'Mantém os benefícios de veterano e, uma vez por rodada, pode tentar derrubar como ação livre após acertar um ataque corpo a corpo.',
  ],
  'Lobo-das-cavernas': wolf,
  'Lobo comum': wolf,
  Grifo: [
    '+1d8 em uma rolagem de dano corpo a corpo por rodada. Ainda é filhote e não pode ser montado.',
    '+1d8 em uma rolagem de dano corpo a corpo por rodada. Pode ser montado e fornece voo de 18 m.',
    'Mantém os benefícios de veterano e concede uma ação extra por turno, apenas para se deslocar.',
  ],
  Gorlogg: [
    'Deslocamento de 12 m e +1d6 em uma rolagem de dano corpo a corpo por rodada.',
    'Deslocamento de 12 m e +1d10 em uma rolagem de dano corpo a corpo por rodada.',
    'Deslocamento de 15 m e +2d8 em uma rolagem de dano corpo a corpo por rodada.',
  ],
  Trobo: [
    'Deslocamento de 9 m, uma ação extra para se deslocar por turno e +1 nos testes de resistência.',
    'Deslocamento de 12 m, uma ação extra para se deslocar por turno e +2 nos testes de resistência.',
    'Deslocamento de 12 m, uma ação extra para se deslocar por turno e +5 nos testes de resistência.',
  ],
};

// Heróis de Arton, p. 241. Os perfis listam as estatísticas de cada integrante.
const groups: Record<string, Progression> = {
  'Bando Duyshidakk': [
    '5 combatentes. Deslocamento 9 m, Defesa 15 e dano 1d6+1 de corte.',
    '6 combatentes. Deslocamento 9 m, Defesa 15 e dano 1d6+1 de corte.',
    '7 combatentes. Deslocamento 9 m, Defesa 15 e dano 2d4+2 de corte.',
  ],
  'Esqueletos Animados': [
    '4 esqueletos. Deslocamento 9 m, Defesa 18 e dano 1d6+1 de corte.',
    '5 esqueletos. Deslocamento 9 m, Defesa 18, dano 1d6+1 de corte e redução 5 contra corte, frio e perfuração.',
    '6 esqueletos. Deslocamento 9 m, Defesa 18, dano 1d8+2 de corte e redução 5 contra corte, frio e perfuração.',
  ],
  'Pelotão de Infantaria': [
    '4 infantes. Deslocamento 9 m, Defesa 16 e dano 2d4+1 de corte.',
    '5 infantes. Deslocamento 9 m, Defesa 16 e dano 2d4+1 de corte.',
    '6 infantes. Deslocamento 9 m, Defesa 18 e dano 2d4+1 de corte.',
  ],
  Tripulação: [
    '4 tripulantes. Deslocamento 9 m, Defesa 14, dano 1d6 de corte e +1 em Pilotagem.',
    '5 tripulantes. Deslocamento 9 m, Defesa 14, dano 1d6 de corte e +2 em Pilotagem.',
    '6 tripulantes. Deslocamento 9 m, Defesa 14, dano 1d8 de corte e +5 em Pilotagem.',
  ],
  'Turba de Camponeses': [
    '6 camponeses. Deslocamento 9 m, Defesa 10 e dano 1d6 de perfuração.',
    '8 camponeses. Deslocamento 9 m, Defesa 10 e dano 1d6 de perfuração.',
    '10 camponeses. Deslocamento 9 m, Defesa 10 e dano 1d6+1 de perfuração.',
  ],
  'Unidade de Arqueiros': [
    '4 arqueiros. Deslocamento 9 m, Defesa 14 e dano 1d6 de perfuração. Podem atingir inimigos em alcance curto sem cobertura.',
    '5 arqueiros. Deslocamento 9 m, Defesa 14 e dano 1d6 de perfuração. Podem atingir inimigos em alcance curto sem cobertura.',
    '6 arqueiros. Deslocamento 9 m, Defesa 14 e dano 1d8 de perfuração. Podem atingir inimigos em alcance curto sem cobertura.',
  ],
};

// Deuses de Arton, p. 236.
const divine: Record<string, Progression> = {
  'Paladino Único': [
    '+2 nos testes de ataque e na Defesa.',
    '+2 nos testes de ataque e na Defesa. Use Golpe Divino como paladino do seu nível. Se já tiver a habilidade, ela custa 1 PM a menos.',
    '+3 nos testes de ataque e na Defesa. Use Golpe Divino e Cura Pelas Mãos como paladino do seu nível. Habilidades que você já tem custam 1 PM a menos.',
  ],
  'Devotos Fervorosos': [
    '6 devotos em um único grupo. Cada um tem deslocamento 9 m, Defesa 10 + sua Sabedoria, 1 PV e dano 1d6+1 de perfuração.',
    '7 devotos em um único grupo. Cada um tem deslocamento 9 m, Defesa 10 + sua Sabedoria, 1 PV e dano 1d6+1 de perfuração.',
    '9 devotos em um único grupo. Cada um tem deslocamento 9 m, Defesa 10 + sua Sabedoria, 1 PV e dano 1d8+1 de perfuração.',
  ],
};

const threats: Record<string, Progression> = {
  'Hiena (perseguidora)': [
    '+2 em Furtividade e Sobrevivência.',
    '+2 em Furtividade e Sobrevivência. Use Oportunismo, ou pague 1 PM a menos se já tiver o poder.',
    '+2 em Furtividade e Sobrevivência. Use Oportunismo e Sentidos Aguçados. Se já tiver Oportunismo, ele custa 1 PM a menos.',
  ],
  Hienodonte: [
    'Deslocamento de 12 m e uma ação extra para se deslocar por turno.',
    'Mantém os benefícios de iniciante e concede Oportunismo. Se já tiver o poder, ele custa 1 PM a menos.',
    'Mantém os benefícios de veterano e permite tentar derrubar como ação livre após acertar um ataque corpo a corpo.',
  ],
  'Corcel de Kally': [
    'Deslocamento de 12 m e +1d6 em uma rolagem de dano corpo a corpo por rodada.',
    'Deslocamento terrestre e de voo de 12 m. O bônus no dano corpo a corpo passa a +1d8.',
    'Deslocamento terrestre e de voo de 18 m. Mantém +1d8 no dano corpo a corpo e, uma vez por rodada, permite gastar 2 PM para causar 3d8 de fogo em cone de 6 m (Reflexos, CD Car, reduz à metade).',
  ],
  Homúnculo: [
    'Seus venenos causam a perda de 1 PV adicional por dado.',
    'Mantém o bônus aos venenos. Uma vez por rodada, gaste 1 PM ao atacar. Se acertar, o alvo perde 1d12 PV por veneno.',
    'A perda adicional dos seus venenos passa a 2 PV por dado. Mantém o efeito de ataque do grau veterano.',
  ],
  Leão: [
    'Deslocamento de 12 m e +1d6 no dano corpo a corpo, uma vez por rodada.',
    'Mantém os benefícios de iniciante. Em uma investida, dobre o bônus no dano corpo a corpo.',
    'Deslocamento de 15 m e +1d10 no dano corpo a corpo, uma vez por rodada. Dobre o bônus em uma investida.',
  ],
  Pantera: [
    'Uma vez por rodada, ao causar dano com um ataque corpo a corpo, você pode deixar o alvo sangrando.',
    'Mantém o efeito de iniciante e aumenta em 2 a CD para remover sangramentos que você provocar.',
    'Mantém os benefícios de veterano. Remover um sangramento provocado por você exige dois sucessos.',
  ],
  Tigre: [
    'Deslocamento de 12 m e +5 em Iniciativa.',
    'Mantém os benefícios de iniciante. Na primeira rodada, receba +5 em ataques e danos com armas.',
    'Deslocamento de 15 m e uma ação extra para se deslocar por turno. Mantém +5 em Iniciativa e os bônus da primeira rodada.',
  ],
  'Urso das Cavernas': [
    'Deslocamento de 12 m e redução de dano 2.',
    'Mantém os benefícios de iniciante. Uma vez por rodada, ao acertar um ataque corpo a corpo, pode agarrar como ação livre. A mão fica livre e o limite é um inimigo agarrado dessa forma.',
    'A redução de dano passa a 5. Mantém o deslocamento de 12 m e o efeito de agarrar do grau veterano.',
  ],
  'Urso das Neves': [
    'Deslocamento de 12 m e redução de frio 5.',
    'Deslocamento terrestre e de natação de 12 m, com redução de frio 10.',
    'Deslocamento terrestre e de natação de 12 m, com redução de frio 20.',
  ],
};

const catalogs = [
  { label: 'Tipos básicos', source: 'Livro Básico · pp. 260–261', entries: core },
  { label: 'Montarias', source: 'Livro Básico · p. 262', entries: mounts },
  { label: 'Capangas', source: 'Heróis de Arton · p. 241', entries: groups },
  { label: 'Parceiros divinos', source: 'Deuses de Arton · p. 236', entries: divine },
  { label: 'Montarias e parceiros especiais', source: 'Ameaças de Arton', entries: threats },
];

export const partnerGroups = catalogs.map(({ label, entries }) => ({ label, types: Object.keys(entries) }));

export function partnerDetails(type?: string, rank?: string) {
  if (!type) return undefined;
  const catalog = catalogs.find(({ entries }) => Object.hasOwn(entries, type));
  if (!catalog) return undefined;
  const index = partnerRanks.findIndex(value => rank === value);
  return { description: catalog.entries[type][Math.max(0, index)], source: catalog.source };
}
