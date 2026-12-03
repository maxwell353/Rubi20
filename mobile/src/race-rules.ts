import { suraggelHeritages } from './suraggel-heritages';
import { attributes } from './skills';
import type { Attribute, SkillProfile } from './skills';
import type { Entry } from './sheet';

type Modifiers = Partial<Record<Attribute, number>>;
type Power = [name: string, description: string, mana?: number];
type Rule = {
  fixed?: Modifiers;
  count?: number;
  amount?: number;
  exclude?: Attribute | Attribute[];
  powers?: Power[];
  size?: SkillProfile['size'];
};
type RaceRule = Rule & { groups?: { label: string; options: Record<string, Rule>; distinct?: boolean; repeatable?: string }[] };
export type RaceSelection = { options: Record<string, string>; bonuses: Record<string, Attribute[]>; randomDuende?: boolean };

const construct: Power = ['Criatura Artificial', 'Construto com visão no escuro e imunidade a cansaço, metabolismo e veneno. Não respira, come ou dorme. Descansa inerte por 8 horas. Cura mundana e alimentação não funcionam. Use Ofício (artesão) no lugar de Cura.'];
const purpose: Power = ['Propósito de Criação', 'Escolha um poder geral em lugar de uma origem.'];
const chassi: Power = ['Chassi', 'Leva um dia para vestir ou retirar armadura acoplada, que não ocupa espaço no limite de itens vestidos.'];
const trog: Power[] = [
  ['Mau Cheiro', 'Ação padrão. Criaturas próximas, exceto trogs, testam Fortitude ou ficam enjoadas.', 2],
  ['Mordida', 'Arma natural de mordida. Pode fazer um ataque extra ao agredir com outra arma.', 1],
  ['Sangue Frio', 'Sofre +1 de dano por dado de dano de frio.'],
];
const osteon: Power[] = [
  ['Memória Póstuma', 'Escolha uma perícia treinada, um poder geral ou uma habilidade de outra raça humanoide. Neste último caso, adote também o tamanho da raça escolhida.'],
  ['Natureza Esquelética', 'Morto-vivo com visão no escuro e imunidade a cansaço, metabolismo, trevas e veneno. Não respira, come ou dorme. Cura mágica de luz causa dano.'],
  ['Preço da Não Vida', 'Passe oito horas sob luz das estrelas ou no subterrâneo para recuperar PV e PM.'],
];
const moreau = (attribute: Attribute, powers: Power[], size?: Rule['size']): Rule =>
  ({ fixed: { [attribute]: 1 }, count: 2, powers, size });
const scent: Power = ['Faro', 'Contra inimigos próximos que não consegue ver, não fica desprevenido e a camuflagem total causa 20% de chance de falha.'];
const elemental = (name: string, damage: string): Rule => ({
  powers: [[name, `Imune a ${damage}. Dano mágico desse tipo cura PV iguais à metade do dano.`]],
});
const golemSources = {
  'Água': elemental('Fonte Elemental: Água', 'frio'),
  'Ar': elemental('Fonte Elemental: Ar', 'eletricidade'),
  'Fogo': elemental('Fonte Elemental: Fogo', 'fogo'),
  'Terra': elemental('Fonte Elemental: Terra', 'ácido'),
  'Alquímica': { powers: [['Fonte Alquímica', 'Ingira um item alquímico com uma ação padrão para recuperar 1 PM.']] },
  'Sagrada': { powers: [['Fonte Sagrada', 'Escolha uma magia divina de 1º círculo (atributo-chave Sabedoria). Pode trocá-la por ritual com pergaminho.']] },
  'Vapor': { powers: [['Fonte de Vapor', 'Imune a fogo, que aumenta o deslocamento em 4,5m por 1 rodada. Frio deixa lento. Pode gastar PM para soprar fogo em cone de 4,5m.']] },
} satisfies Record<string, Rule>;
const golemSizes = {
  Pequeno: { size: 'Pequeno', fixed: { Des: 1 } },
  Médio: { size: 'Médio' },
  Grande: { size: 'Grande', fixed: { Des: -1 } },
} satisfies Record<string, Rule>;
const pickPowers = (label: string, count: number, powers: Power[], repeatable?: string): NonNullable<RaceRule['groups']> => {
  const options = Object.fromEntries(powers.map(power => [power[0], { powers: [power] }]));
  return Array.from({ length: count }, (_, index) => ({
    label: `${label} ${index + 1}`, options, distinct: true, repeatable,
  }));
};
export const duendeGiftGroups = pickPowers('Presente de Magia e de Caos', 3, [
  ['Afinidade Elemental', 'Escolha água, fogo ou vegetação para receber os benefícios e as magias correspondentes (atributo-chave Carisma).'],
  ['Encantar Objetos', 'Ação de movimento para aplicar um encanto sem pré-requisitos a um item até o fim da cena ou até usar o poder novamente.', 3],
  ['Enfeitiçar', 'Lança Enfeitiçar e usa aprimoramentos segundo os círculos de um arcanista do mesmo nível.'],
  ['Invisibilidade', 'Lança Invisibilidade e usa aprimoramentos segundo os círculos de um arcanista do mesmo nível.'],
  ['Língua da Natureza', '+2 em Adestramento e Sobrevivência. Fala com animais e plantas.'],
  ['Maldição', 'Ação padrão contra criatura em alcance curto. Escolha a resistência e o efeito ao adquirir o poder.', 3],
  ['Mais Lá do que Aqui', 'Ação padrão para fazer quase todo o corpo desaparecer pela cena, recebendo camuflagem leve e +5 em Furtividade.', 2],
  ['Metamorfose Animal', 'Ação completa para assumir uma forma selvagem básica escolhida. Pode falar e lançar magias nessa forma.', 3],
  ['Sonhos Proféticos', 'Uma vez por cena, role 1d20 e guarde o resultado para substituir uma rolagem de teste de criatura em alcance curto.', 3],
  ['Velocidade do Pensamento', 'Faça uma ação padrão adicional no primeiro turno da cena em troca de pular o turno da segunda rodada.', 2],
  ['Visão Feérica', 'Visão na penumbra e Visão Mística permanente com o aprimoramento para enxergar criaturas e objetos invisíveis.'],
  ['Voo', 'Paira a 1,5m com deslocamento base +3m. Pode voar com deslocamento base +6m por rodada.', 1],
]);
const dragonBlessings = pickPowers('Bênção de Kallyadranoch', 2, [
  ['Armamento Kallyanach', 'Escolha cauda, chifres ou mordida (1d6). Pode fazer um ataque extra com a arma natural ao agredir com outra arma.', 1],
  ['Asas Dracônicas', 'Voa com deslocamento 9m por rodada. Fica vulnerável enquanto voa assim.', 1],
  ['Escamas Elementais', '+2 na Defesa e aumenta para 10 a redução de dano da Herança Dracônica.'],
  ['Prática Arcana', 'Escolha uma magia arcana de 1º círculo que cause dano do tipo associado à sua herança (atributo-chave Inteligência).'],
  ['Sentidos Dracônicos', 'Recebe faro e visão no escuro.'],
  ['Sopro de Dragão', 'Ação padrão. Cone de 6m que causa 1d12 do tipo da herança (Ref CD Con reduz à metade). A cada quatro níveis após o primeiro, pode gastar +1 PM por +1d12.', 1],
], 'Prática Arcana');
const koboldTalents = pickPowers('Talento do Bando', 2, [
  ['Amontoados', 'Conta como Grande para espaço e manobras. Pode mudar a disposição dos quatro cubos de 1,5m ao se deslocar.'],
  ['Armadilha Terrível', 'Escolha uma magia de 1º círculo ofensiva para sua armadilha. Funciona como engenhoca, acionada com Sobrevivência.'],
  ['O Ousado', 'Uma vez por cena, separe um kobold do bando. A partir da próxima rodada ele pode se mover e causar 2d4 de corte com ação padrão.', 1],
  ['Os do Fundo', 'Com Organizadinhos, ganha um braço para empunhar um item. Pode atacar com a arma leve nesse braço ao agredir com outra arma.', 1],
  ['Organizadinhos', 'Pode usar Destreza para o limite de carga e aproveitar um item vestido adicional.'],
  ['Pestes Oportunistas', 'Uma vez por rodada, causa +1d6 de dano contra alvo já ferido nessa rodada. Aumenta um passo por patamar além de iniciante.'],
  ['Somos Explosivos', 'Ação completa. Gaste PV até seu nível para causar 1d6 de impacto por PV gasto em área (Ref CD Des reduz à metade).', 1],
  ['Tática de Enxame', 'Assuma forma de enxame com duração sustentada. Pode ocupar espaço de inimigos e fica imune a manobras.', 2],
], 'Armadilha Terrível');

export const raceRules: Record<string, RaceRule> = {
  Humano: { count: 3, powers: [['Versátil', 'Treine duas perícias à escolha. Você pode trocar uma delas por um poder geral.']] },
  Anão: { fixed: { Con: 2, Sab: 1, Des: -1 }, powers: [
    ['Conhecimento das Rochas', 'Visão no escuro e +2 em Percepção e Sobrevivência no subterrâneo.'],
    ['Devagar e Sempre', 'Deslocamento 6m, sem redução por armadura ou carga.'],
    ['Duro como Pedra', '+3 PV no primeiro nível e +1 por nível seguinte.'],
    ['Tradição de Heredrimm', 'Trata armas tradicionais anãs como simples e recebe +2 em ataques com elas.'],
  ] },
  Dahllan: { fixed: { Sab: 2, Des: 1, Int: -1 }, powers: [
    ['Amiga das Plantas', 'Pode lançar Controlar Plantas (atributo-chave Sabedoria).'],
    ['Armadura de Allihanna', 'Endurece a pele para receber +2 na Defesa até o fim da cena.', 1],
    ['Empatia Selvagem', 'Comunica-se com animais e pode usar Adestramento para mudar a atitude deles.'],
  ] },
  Elfo: { fixed: { Int: 2, Des: 1, Con: -1 }, powers: [
    ['Graça de Glórienn', 'Deslocamento 12m.'], ['Sangue Mágico', '+1 PM por nível.'],
    ['Sentidos Élficos', 'Visão na penumbra e +2 em Misticismo e Percepção.'],
  ] },
  Goblin: { fixed: { Des: 2, Int: 1, Car: -1 }, size: 'Pequeno', powers: [
    ['Engenhoso', 'Sem penalidade em perícias por falta de ferramentas. Se usar a ferramenta necessária, recebe +2 no teste.'],
    ['Espelunqueiro', 'Visão no escuro e deslocamento de escalada.'],
    ['Peste Esguia', 'Pequeno com deslocamento de 9m.'], ['Rato das Ruas', '+2 em Fortitude e recuperação normal mesmo em condições ruins.'],
  ] },
  Lefou: { fixed: { Car: -1 }, count: 3, exclude: 'Car', powers: [
    ['Cria da Tormenta', 'Monstro com +5 em resistência contra efeitos da Tormenta e de lefeu.'],
    ['Deformidade', '+2 em duas perícias escolhidas. Pode trocar um bônus por um poder da Tormenta.'],
  ] },
  Minotauro: { fixed: { For: 2, Con: 1, Sab: -1 }, powers: [
    ['Chifres', 'Arma natural de chifres. Pode atacar com eles uma vez por rodada após agredir com outra arma.', 1],
    ['Couro Rígido', '+1 na Defesa.'], scent, ['Medo de Altura', 'Fica abalado adjacente a uma queda de 3m ou mais.'],
  ] },
  Qareen: { fixed: { Car: 2, Int: 1, Sab: -1 }, powers: [
    ['Desejos', 'Magias pedidas por outra criatura desde o último turno custam 1 PM a menos.'],
    ['Resistência Elemental', 'Escolha ácido, eletricidade, fogo, frio, luz ou trevas. Recebe RD 10 contra o tipo escolhido.'],
    ['Tatuagem Mística', 'Você pode lançar uma magia de 1º círculo a sua escolha, arcana ou divina (atributo-chave Carisma). Se aprender essa magia novamente, seu custo diminui em 1 PM.'],
  ], groups: [{ label: 'Resistência Elemental', options: { Ácido: {}, Eletricidade: {}, Fogo: {}, Frio: {}, Luz: {}, Trevas: {} } }] },
  Golem: { fixed: { For: 1, Car: -1 }, powers: [chassi, construct, purpose], groups: [
    { label: 'Chassi', options: {
      Barro: { fixed: { Con: 2 }, powers: [['Chassi de Barro', 'Ignora terreno difícil e atravessa espaços apertados. Precisa de água diariamente para recuperar PM em descanso.']] },
      Bronze: { count: 2, powers: [['Chassi de Bronze', 'Armadura pesada e carga não reduzem deslocamento. A armadura é vestida normalmente e conta no limite.']] },
      Carne: { fixed: { For: 1, Con: 2, Car: -1 }, powers: [['Chassi de Carne', 'Deslocamento 6m sem redução por armadura ou carga. Imune a metamorfose e trevas. Dano mágico de fogo ou frio deixa lento por 1d4 rodadas.']] },
      Espelhos: { fixed: { Car: 2, Sab: 1, Con: -1 }, powers: [['Chassi de Espelhos', 'Copia uma habilidade de classe usada por criatura visível em alcance curto até o fim do próximo turno.', 1]] },
      Ferro: { fixed: { For: 1, Con: 1 }, powers: [['Chassi de Ferro', 'Deslocamento 6m sem redução por armadura ou carga, +2 na Defesa e penalidade de armadura –2.']] },
      'Gelo Eterno': { fixed: { Con: 2 }, powers: [['Chassi de Gelo Eterno', 'Deslocamento 6m sem redução por armadura ou carga. Imune a frio e RD 10 contra fogo.']] },
      Pedra: { fixed: { Con: 2 }, powers: [['Chassi de Pedra', 'Não pode correr. Deslocamento 6m sem redução por armadura ou carga. RD 5 a corte, fogo e perfuração.']] },
      Sucata: { fixed: { For: 1, Con: 1 }, powers: [['Chassi de Sucata', 'Deslocamento 6m sem redução por armadura ou carga. Cuidados com Ofício (artesão) dão +2 PV por nível em vez de +1.']] },
    } },
    { label: 'Tamanho', options: golemSizes }, { label: 'Fonte de energia', options: golemSources },
  ] },
  Hynne: { fixed: { Des: 2, Car: 1, For: -1 }, size: 'Pequeno', powers: [
    ['Arremessador', 'Dano de fundas e armas de arremesso aumenta um passo.'],
    ['Pequeno e Rechonchudo', 'Deslocamento 6m, +2 em Enganação e pode usar Destreza em Atletismo.'],
    ['Sorte Salvadora', 'Pode repetir um teste de resistência.', 1],
  ] },
  Kliren: { fixed: { Int: 2, Car: 1, For: -1 }, powers: [
    ['Híbrido', 'Treine uma perícia à escolha.'], ['Engenhosidade', 'Some Inteligência a um teste de perícia que não seja ataque.', 2],
    ['Ossos Frágeis', 'Sofre +1 de dano por dado de impacto.'], ['Vanguardista', 'Proficiência com armas de fogo e +2 em um Ofício.'],
  ] },
  Medusa: { fixed: { Des: 2, Car: 1 }, powers: [
    ['Cria de Megalokk', 'Monstro com visão no escuro.'], ['Natureza Venenosa', 'Resistência a veneno e pode envenenar uma arma.'],
    ['Olhar Atordoante', 'Ação de movimento para tentar atordoar uma criatura próxima.'],
  ] },
  Osteon: { fixed: { Con: -1 }, count: 3, exclude: 'Con', powers: [['Armadura Óssea', 'RD 5 contra corte, frio e perfuração.'], ...osteon] },
  'Sereia/Tritão': { count: 3, powers: [
    ['Canção dos Mares', 'Escolha duas magias entre Amedrontar, Comando, Despedaçar, Enfeitiçar, Hipnotismo e Sono (atributo-chave Carisma).'],
    ['Mestre do Tridente', 'Tridente conta como arma simples. +2 no dano de azagaias, lanças e tridentes.'],
    ['Transformação Anfíbia', 'Respira na água, nada 12m e anda 9m em terra. Precisa de contato diário com água para recuperar PM em descanso.'],
  ] },
  Sílfide: { fixed: { Car: 2, Des: 1, For: -2 }, size: 'Minúsculo', powers: [
    ['Asas de Borboleta', 'Paira a 1,5m com deslocamento 9m. Pode voar 12m por rodada ao gastar PM.', 1],
    ['Espírito da Natureza', 'Espírito com visão na penumbra que fala com animais.'],
    ['Magia das Fadas', 'Escolha duas magias entre Criar Ilusão, Enfeitiçar, Luz e Sono (atributo-chave Carisma).'],
  ] },
  Suraggel: { powers: [['Herança Divina', 'Espírito com visão no escuro.']], groups: [
    { label: 'Ascendência', options: {
      Aggelus: { fixed: { Sab: 2, Car: 1 } },
      Sulfure: { fixed: { Des: 2, Int: 1 } },
    } },
    { label: 'Herança planar', options: Object.fromEntries(Object.entries(suraggelHeritages).map(([name, heritage]) =>
      [name, { powers: [[`Herança de ${name}`, heritage.description]] }])) },
  ] },
  Trog: { fixed: { Con: 2, For: 1, Int: -1 }, powers: [...trog, ['Reptiliano', 'Monstro com visão no escuro e +1 na Defesa.']] },
  'Trog anão': { fixed: { Con: 2, For: 1, Int: -1, Des: -1 }, powers: [...trog, ['Quase Anão', 'Monstro com visão no escuro e +1 PV por nível. Deslocamento 6m sem redução por armadura ou carga.']] },
  Duende: { count: 2, powers: [
    ['Espírito', 'Você é uma criatura do tipo espírito.'],
    ['Aversão a Ferro', 'Sofre +1 de dano por dado de armas de ferro ou aço e 1d6 por rodada ao empunhar ou vestir itens desses materiais.'],
    ['Aversão a Sinos', 'O som de sinos deixa alquebrado e esmorecido até o fim da cena. Role 1d6 ao iniciar uma cena urbana com templo. Em 1, ouve um sino.'],
    ['Tabu', 'Defina seu tabu com o mestre.'],
  ], groups: [
    { label: 'Natureza', options: {
      Animal: { count: 1 },
      Vegetal: { powers: [['Natureza Vegetal', 'Imune a atordoamento e metamorfose. Efeitos contra plantas monstruosas também podem afetar você.'],
        ['Florescer Feérico', 'Gaste até sua Constituição em PM para curar 2d8 PV por PM no início de seu próximo turno.']] },
      Mineral: { powers: [['Natureza Mineral', 'Imune a efeitos de metabolismo, RD 5 a corte, fogo e perfuração. Alimentação não funciona.']] },
    } },
    { label: 'Tamanho', options: {
      Minúsculo: { size: 'Minúsculo', fixed: { For: -1 } }, Pequeno: { size: 'Pequeno' },
      Médio: { size: 'Médio' }, Grande: { size: 'Grande', fixed: { Des: -1 } },
    } },
    ...duendeGiftGroups,
  ] },
  Eiradaan: { fixed: { Sab: 2, Car: 1, For: -1 }, powers: [
    ['Essência Feérica', 'Espírito com visão na penumbra que fala com animais.'],
    ['Magia Instintiva', 'Pode usar Sabedoria como atributo-chave de magias arcanas e de Misticismo. Recebe 1 PM para aprimorar a magia que estiver lançando.'],
  ] },
  Galokk: { fixed: { For: 1, Con: 1, Car: -1 }, count: 1, size: 'Grande', powers: [
    ['Força dos Titãs', 'Em ataque corpo a corpo ou de arremesso, resultados máximos nos dados de dano geram dados extras até o limite da sua Força.', 1],
    ['Meio-Gigante', 'Humanoide gigante de tamanho Grande. Pode usar Força em Intimidação.'],
  ] },
  'Meio-Elfo': { fixed: { Int: 1 }, count: 2, exclude: 'Con', powers: [
    ['Ambição Herdada', 'Escolha um poder geral ou poder único de origem.'],
    ['Entre Dois Mundos', '+1 em perícias baseadas em Carisma.'], ['Sangue Élfico', 'Visão na penumbra e +1 PM por nível ímpar.'],
  ] },
  Sátiro: { fixed: { Car: 2, Des: 1, Sab: -1 }, powers: [
    ['Festeiro Feérico', 'Espírito com visão na penumbra e +2 em Atuação e Fortitude.'],
    ['Instrumentista Mágico', 'Com um instrumento em mãos, lança Amedrontar, Enfeitiçar, Hipnotismo e Sono (atributo-chave Carisma).'],
    ['Marrada', 'Arma natural de 1d6 de impacto. Pode atacar com ela após agredir com outra arma.', 1],
    ['Pernas Caprinas', 'Deslocamento 12m e pode usar Destreza em Atletismo.'],
  ] },
  Bugbear: { fixed: { For: 2, Des: 1, Car: -1 }, powers: [
    ['Empunhadura Poderosa', 'Ao usar armas de uma categoria de tamanho acima, a penalidade de ataque cai para –2.'],
    ['Saborear Pavor', 'Pode usar Força em Intimidação. Perto de criatura abalada ou apavorada, recebe bônus de ataque igual à penalidade da condição.'], ['Sentidos de Predador', 'Recebe faro e visão no escuro.'],
  ] },
  Centauro: { fixed: { Sab: 2, For: 1, Int: -1 }, size: 'Grande', powers: [
    ['Avantajado', 'Grande, com deslocamento 12m.'], ['Cascos', 'Arma natural de 1d8 de impacto. Pode fazer um ataque extra depois de agredir com outra arma.', 1],
    ['Ginete Natural', 'Pode usar habilidades de combate montado como se estivesse em uma montaria.'],
  ] },
  Ceratops: { fixed: { Con: 2, For: 1, Des: -1, Int: -1 }, size: 'Grande', powers: [
    ['Chifres', 'Arma natural de 1d8 de perfuração. Pode fazer um ataque extra depois de agredir com outra arma.', 1], ['Paquidérmico', '+1 na Defesa. Pode usar Força em Intimidação.'],
    ['Papel Tribal', 'Treine Cura, Intimidação, Ofício ou Sobrevivência.'], ['Medo de Altura', 'Fica abalado perto de quedas.'],
  ] },
  'Elfo-do-mar': { fixed: { Des: 2, Con: 1, Int: -1 }, powers: [
    ['Arsenal do Oceano', 'Proficiência e +2 em ataques com arpão, rede e tridente. Se receber a proficiência novamente, pode tratar a arma como leve.'],
    ['Dependência de Água', 'Após um dia sem contato com água, não recupera PM com descanso até voltar à água.'],
    ['Cria das Águas', 'Deslocamento de natação igual ao terrestre e visão na penumbra. Na água, tem percepção às cegas e +2 em Defesa, Furtividade e Sobrevivência.'],
  ] },
  Finntroll: { fixed: { Int: 2, Con: 1, For: -1 }, powers: [
    ['Corpo Vegetal', 'Monstro com natureza vegetal e visão no escuro.'], ['Presença Arcana', '+2 em Misticismo e resistência a magia +2.'],
    ['Intolerância a Luz', 'Sensibilidade a luz. Não pode regenerar sob luz do sol ou similar.'], ['Regeneração Vegetal', 'Recupera 5 PV uma vez por rodada. Não cura dano de ácido ou fogo.', 1],
  ] },
  Gnoll: { fixed: { Con: 2, Sab: 1, Int: -1 }, powers: [
    scent, ['Mordida', 'Arma natural de 1d6 de perfuração. Pode fazer um ataque extra depois de agredir com outra arma.', 1], ['Oportunista', '+2 no dano contra criaturas feridas por outras desde seu último turno.'],
    ['Rendição', 'Se um inimigo se rende, ganha 1d4 PM temporários cumulativos. Fica alquebrado se continuar lutando com até um quarto de seus PV.'],
  ] },
  Harpia: { fixed: { Des: 2, Car: 1, Int: -1 }, powers: [
    ['Asas de Abutre', 'Paira a 1,5m com deslocamento 12m. Sem armadura pesada, pode voar 12m por rodada.', 1], ['Cria de Masmorra', 'Monstro com visão no escuro e +2 em Intimidação e Sobrevivência.'],
    ['Grito Aterrorizante', 'Ação padrão. Criaturas em alcance curto ficam abaladas (Von CD Car evita).', 1], ['Pés Rapinantes', 'Garras de 1d6 de corte. Pode fazer um ataque extra com garra livre ao agredir com outra arma.', 1],
  ] },
  Hobgoblin: { fixed: { Con: 2, Des: 1, Car: -1 }, powers: [
    ['Arte da Guerra', 'Treinado em Guerra e proficiente em armas marciais. Se receber a proficiência de novo, +2 no dano com essas armas.'], ['Metalurgia Hobgoblin', '+2 em Ofício (armeiro). Quando treinado, pode fabricar armas e armaduras com uma melhoria. Se já puder fazê-lo, paga ¼ do preço das melhorias.'],
    ['Táticas de Guerrilha', 'Visão no escuro e +2 em Furtividade.'],
  ] },
  Kallyanach: { groups: [
    { label: 'Bônus de atributos', options: { '+2 em um atributo': { count: 1, amount: 2 }, '+1 em dois atributos': { count: 2 } } },
    { label: 'Herança Dracônica', options: Object.fromEntries(['Ácido', 'Eletricidade', 'Fogo', 'Frio', 'Luz', 'Trevas'].map(damage => [
      damage, { powers: [['Herança Dracônica', `Monstro com redução 5 contra ${damage.toLowerCase()}.`]] },
    ])) },
    ...dragonBlessings,
  ] },
  Kaijin: { fixed: { For: 2, Con: 1, Car: -2 }, powers: [
    ['Couraça Rubra', 'RD 2. Conta como poder da Tormenta, exceto para perda de Carisma.'], ['Cria da Tormenta', 'Monstro com +5 em resistência a efeitos da Tormenta e de lefeu. Efeitos da Tormenta que poupam lefou também poupam você.'],
    ['Disforme', 'Só veste e empunha itens mágicos ou adaptados. Conta como poder da Tormenta, exceto para perda de Carisma.'],
    ['Terror Vivo', 'Pode usar Força em Intimidação. Escolha um poder da Tormenta que não conte para perda de Carisma.'],
  ] },
  Kappa: { fixed: { Des: 2, Con: 1, Car: -1 }, powers: [
    ['Alma da Água', 'Espírito com deslocamento de natação igual ao terrestre.'], ['Carapaça Kappa', 'Não pode ser flanqueado. Tem cobertura leve se submerso ou caído. Sem armadura pesada, soma Con à Defesa até o nível ou recebe +2 se já soma Con.'], ['Tigela D’água', 'Se falhar por 5 ou mais ao resistir a agarrar, derrubar ou empurrar, derrama a água da cabeça e fica enjoado até enchê-la.'], ['Cura das Águas', 'Pode lançar Curar Ferimentos (atributo-chave Sabedoria) enquanto a água da cabeça estiver cheia.'],
  ] },
  Kobolds: { fixed: { Des: 2, For: -1 }, powers: [
    ['Ajuntamento Escamoso', 'Uma criatura Média de dois braços que passa por espaços de criaturas Pequenas. Tem vulnerabilidade a dano em área. Contra efeito de alvo único sem dano, rola dois dados na resistência e usa o melhor.'],
    ['Praga Monstruosa', 'Monstro com visão no escuro e +2 em Sobrevivência.'],
    ['Sensibilidade a Luz', 'Fica ofuscado sob luz do sol ou similar.'],
  ], groups: koboldTalents },
  Mashin: { fixed: { For: 1, Car: -1 }, count: 2, size: 'Médio', powers: [
    chassi, construct, purpose, ['Chassi Mashin', 'Treine duas perícias à escolha, podendo substituir uma por uma maravilha mecânica.'],
  ], groups: [{ label: 'Fonte de energia', options: golemSources }] },
  'Meio-orc': { fixed: { For: 2 }, count: 1, exclude: ['For', 'Car'], powers: [
    ['Adaptável', '+2 em Intimidação e treine uma perícia à escolha.'],
    ['Criatura das Profundezas', 'Visão no escuro e +2 em Percepção e Sobrevivência no subterrâneo.'], ['Sangue Orc', '+1 no dano de armas corpo a corpo e de arremesso. Conta como orc para efeitos de raça.'],
  ] },
  Minauro: { fixed: { For: 1 }, count: 2, powers: [
    scent, ['Mente Aberta', '+2 em Diplomacia e Investigação.'], ['Plurivalente', 'Escolha um poder geral.'],
  ] },
  Moreau: { groups: [{ label: 'Herança', options: {
    Búfalo: moreau('For', [['Chifres', 'Arma natural de 1d6 de perfuração. Pode fazer um ataque extra depois de agredir com outra arma.', 1], scent, ['Marrada Impressionante', '+2 em investida e empurrar. Pode usar Força em Intimidação.']]),
    Coelho: moreau('Des', [['Patas Ligeiras', 'Deslocamento 12m. Pode correr e investir fora de linha reta.'], ['Pé de Coelho', 'Role dois dados e use o melhor em perícia de Destreza, exceto ataque.', 1], ['Senso de Preservação', 'Visão na penumbra e +2 em Percepção e Reflexos.']]),
    Coruja: moreau('Sab', [['Espreitador', 'Visão no escuro e +2 em Percepção e Vontade.'], ['Garras', 'Armas naturais de garra.', 1], ['Sapiência', 'Pode lançar uma magia de 1º círculo.']]),
    Crocodilo: moreau('Con', [['Mordida Poderosa', 'Arma natural de mordida.', 1], ['Predador Aquático', 'Deslocamento de natação e furtividade na água.'], ['Surto Reptiliano', 'Uma vez por cena, faz uma ação de movimento adicional.', 1]]),
    Gato: moreau('Car', [['As Muitas Vidas de um Gato', 'Sua agilidade ajuda a evitar ferimentos.'], ['Garras', 'Armas naturais de garra.', 1], ['Sentidos Felinos', 'Visão na penumbra e +2 em Furtividade e Percepção.']]),
    Hiena: moreau('Sab', [['Destemor', 'Recebe bônus de dano e resistência em situações de medo.'], scent, ['Mordida', 'Arma natural de mordida.', 1]]),
    Leão: moreau('For', [['Mordida', 'Arma natural de mordida.', 1], ['Rugido Imponente', 'Inimigos próximos sofrem –2 no dano por uma rodada.', 1], ['Sentidos da Realeza', 'Visão na penumbra e +2 em Intimidação e Percepção.']]),
    Lobo: moreau('Car', [scent, ['Mordida', 'Arma natural de mordida.', 1], ['Táticas de Matilha', 'Recebe bônus ao lutar junto a aliados.']]),
    Morcego: moreau('Des', [['Asas', 'Pode pairar e voar.'], ['Criatura da Noite', 'Visão no escuro e +2 em Furtividade e Percepção.'], ['Ecolocalização', 'Percepção às cegas em alcance médio por uma rodada.', 1]]),
    Raposa: moreau('Int', [['Agarra-me Se Puderes', 'Deslocamento 12m e visão na penumbra.'], ['Esperteza Vulpina', '+2 em duas perícias elegíveis à escolha.'], scent]),
    Serpente: moreau('Int', [['Arborícola', 'Deslocamento de escalada.'], ['Constritor', '+2 para agarrar e em dano contra criaturas agarradas.'], ['Instintos Traiçoeiros', 'Visão no escuro e +2 em Diplomacia e na CD de efeitos mentais.']]),
    Urso: moreau('Con', [['Abraço de Urso', 'Grande e pode usar Constituição em Intimidação.'], scent, ['Mordida', 'Arma natural de mordida.', 1]], 'Grande'),
  } }] },
  Nagah: { powers: [
    ['Cauda', 'Arma natural de 1d6 de impacto. Pode fazer um ataque extra depois de agredir com outra arma.', 1], ['Inocência Dissimulada', '+2 em Enganação. Pode substituir por Enganação um teste de perícia originalmente baseada em Int, Sab ou Car.', 2],
    ['Presentes de Sszzaas', 'Visão na penumbra, +1 na Defesa e resistência a veneno +5.'], ['Fraquezas Ofídicas', 'Sofre +1 de dano por dado de frio e –5 em resistências contra Músicas de bardo.'],
  ], groups: [{ label: 'Variante', options: { Macho: { fixed: { For: 1, Des: 1, Con: 1 } }, Fêmea: { fixed: { Int: 1, Sab: 1, Car: 1 } } } }] },
  Nezumi: { fixed: { Con: 2, Des: 1, Int: -1 }, size: 'Pequeno', powers: [
    ['Empunhadura Poderosa', 'Ao usar armas de uma categoria de tamanho acima, a penalidade de ataque cai para –2.'],
    ['Pequeno, Mas Não Metade', 'Pequeno, com deslocamento 9m, +2 em Intimidação e resistência a medo +5 contra criaturas maiores.'], ['Roedor', 'Mordida de 1d6 de corte. Pode fazer ataque extra após agredir com outra arma. Crítico avaria a armadura ou aumenta o multiplicador em +1 contra alvo sem armadura.', 1],
    ['Sentidos Murídeos', 'Faro e visão na penumbra.'],
  ] },
  Ogro: { fixed: { For: 3, Con: 2, Int: -1, Car: -1 }, size: 'Grande', powers: [
    ['Quanto Maior o Tamanho…', 'Humanoide gigante Grande com visão na penumbra.'], ['…Maior a Porrada!', 'Ao acertar um ataque corpo a corpo, causa +1d8 de dano do mesmo tipo.', 1],
    ['Camada de Ingenuidade', '–5 em Intuição e Vontade.'],
  ] },
  Orc: { fixed: { For: 2, Con: 1, Int: -1 }, powers: [
    ['Feroz', '+2 no dano de armas corpo a corpo e de arremesso. Ao sofrer dano de inimigo, o bônus sobe para +4 até o fim do próximo turno.'], ['Habitante das Cavernas', 'Visão no escuro e +2 em Percepção e Sobrevivência no subterrâneo. Tem sensibilidade a luz.'],
    ['Vigor Brutal', '+2 em Fortitude e soma Força ao total de PV.'],
  ] },
  Pteros: { fixed: { Sab: 2, Des: 1, Int: -1 }, powers: [
    ['Ligação Natural', 'Vínculo com uma criatura de Int –3 ou maior. Comunicam-se mentalmente em alcance longo e sabem a direção e distância entre si.'], ['Mãos Rudimentares', 'Só empunha itens mágicos ou adaptados. Seus itens iniciais e os recebidos por origem ou habilidades já são adaptados.'],
    ['Pés Rapinantes', 'Garras de 1d6 de corte. Pode fazer um ataque extra com garra livre ao agredir com outra arma.', 1],
  ] },
  Soterrado: { fixed: { Con: -1 }, count: 3, exclude: 'Con', powers: [
    ['Abraço Gélido', '+2 para agarrar e +2 de dano de frio em ataques desarmados e com armas naturais.'],
    ['Esquife de Gelo', 'RD 5 a corte e perfuração e RD 10 a frio. Sofre +1 de dano por dado de fogo.'], ...osteon.slice(1),
  ] },
  Tabrachi: { fixed: { Con: 2, For: 1, Car: -1 }, powers: [
    ['Batráquio', 'Visão na penumbra e deslocamento de natação igual ao terrestre.'], ['Linguarudo', 'Arma natural de 1d4 de impacto, alcance 3m e +2 para desarmar ou derrubar. Pode atacar com ela após agredir com outra arma.', 1],
    ['Saltador', '+10 em Atletismo para saltar.'],
  ] },
  Tengu: { fixed: { Des: 2, Int: 1 }, powers: [
    ['Asas Desorientadoras', 'Com as asas livres, recebe Finta Aprimorada ou aumenta o bônus da finta para +5 se já a possui.'],
    ['Caminhante do Céu', 'Paira com deslocamento 9m ou voa 12m por rodada ao gastar PM.', 1],
    ['Espírito Corvino', 'Espírito com visão no escuro e +2 em Percepção.'],
  ] },
  Velocis: { fixed: { Des: 2, Sab: 1, Int: -1 }, powers: [
    ['Através de Espinheiros', 'Resistência a corte e perfuração 2. Terreno difícil natural não reduz deslocamento.'], ['Sentidos Selvagens', '+2 em Sobrevivência, visão na penumbra e faro.'],
    ['Velocista da Planície', 'Deslocamento 12m. Pode usar Destreza em Atletismo. Ao correr ou saltar, role dois dados e use o melhor.'],
  ] },
  Voracis: { fixed: { Des: 2, Con: 1, Int: -1 }, powers: [
    ['Garras', 'Armas naturais de garra.'], ['Rainha da Selva', 'Escalada 9m, +2 em Atletismo e recupera +1 PV por nível ao descansar.'],
    ['Sentidos Selvagens', '+2 em Sobrevivência, visão na penumbra e faro.'],
  ] },
  Yidishan: { fixed: { Car: -2 }, count: 3, exclude: 'Car', powers: [
    ['Híbrido Mecânico', 'Construto com visão no escuro e imunidade a cansaço, metabolismo e veneno. Descansa inerte por 8 horas. Cura mundana é reduzida pela metade.'],
    ['Natureza Orgânica', 'Escolha uma perícia, um poder geral ou uma habilidade racial de outro humanoide, adotando o tamanho da raça se for diferente de Médio.'],
    ['Peças Metálicas', '+2 na Defesa.'],
  ] },
};

export const emptyRaceSelection: RaceSelection = { options: {}, bonuses: {} };

export const randomDuendeAbility = 'Duende Aleatório';

// Heróis de Arton, p. 9. Sortear sem reposição equivale a repetir os dados duplicados.
export function rollDuende(): RaceSelection {
  const draw = <T>(values: T[]) => values.splice(Math.floor(Math.random() * values.length), 1)[0];
  const natures = ['Animal', 'Vegetal', 'Mineral'];
  const sizes = ['Minúsculo', 'Pequeno', 'Médio', 'Grande'];
  const bonuses = [...attributes];
  const presents = Object.keys(duendeGiftGroups[0].options);
  return {
    options: { Natureza: draw(natures), Tamanho: draw(sizes),
      ...Object.fromEntries(duendeGiftGroups.map(group => [group.label, draw(presents)])) },
    bonuses: { Raça: [draw(bonuses), draw(bonuses)] },
    randomDuende: true,
  };
}

export function racialGroups(race: string | undefined, selection: RaceSelection) {
  const groups = [...(race && raceRules[race]?.groups || [])];
  if (race === 'Suraggel') {
    const heritage = groups[1];
    const original = selection.options.Ascendência === 'Sulfure'
      ? { 'Sombras Profanas': { powers: [['Sombras Profanas', '+2 em Enganação e Furtividade. Pode lançar Escuridão.']] as Power[] } }
      : { 'Luz Sagrada': { powers: [['Luz Sagrada', '+2 em Diplomacia e Intuição. Pode lançar Luz.']] as Power[] } };
    groups[1] = { ...heritage, options: Object.assign({}, original, heritage.options) };
    const pick = selection.options['Herança planar'];
    const addOptions = (label: string, options: Record<string, Rule>) => groups.push({ label, options });
    const forms = pick === 'Arbória' ? ['Ágil', 'Sorrateira', 'Veloz'] : pick === 'Chacina' ? ['Feroz', 'Resistente'] : [];
    if (forms.length) addOptions('Forma Selvagem', Object.fromEntries(forms.map(form => [form, {
      powers: [[`Forma Selvagem · ${form}`, `Pode assumir a forma ${form.toLowerCase()} pela herança planar.`]],
    }])));
    if (pick === 'Al-Gazara') addOptions('Atributo aleatório',
      Object.fromEntries(attributes.map(attribute => [attribute, { fixed: { [attribute]: 1 } }])));
    if (pick === 'Magika') addOptions('Atributo-chave', { Inteligência: {}, Carisma: {} });
    if (pick === 'Nivenciuén') addOptions('Habilidade élfica', {
      'Graça de Glórienn': { powers: [['Graça de Glórienn', 'Deslocamento 12m.']] },
      'Sangue Mágico': { powers: [['Sangue Mágico', '+1 PM por nível.']] },
    });
    if (pick === 'Werra') addOptions('Proficiência de Werra', { 'Armas marciais': {}, 'Duas armas exóticas': {} });
  }
  return groups.map(group => {
    const forbiddenSources = group.label !== 'Fonte de energia' || race !== 'Golem' ? [] :
      selection.options.Chassi === 'Carne' ? ['Água', 'Fogo', 'Vapor'] :
      selection.options.Chassi === 'Gelo Eterno' ? ['Fogo', 'Vapor'] : [];
    const forbidden = group.distinct ? Object.entries(selection.options)
      .filter(([label, option]) => label !== group.label && option !== group.repeatable)
      .map(([, option]) => option) : forbiddenSources;
    if (race === 'Kobolds' && !Object.entries(selection.options)
      .some(([label, option]) => label !== group.label && option === 'Organizadinhos')) {
      forbidden.push('Os do Fundo');
    }
    return { ...group, options: Object.fromEntries(Object.entries(group.options).filter(([name]) => !forbidden.includes(name))) };
  });
}

export function racialEffects(race: string | undefined, selection: RaceSelection) {
  const rule = race ? raceRules[race] : undefined;
  const groups = racialGroups(race, selection);
  const rules: [string, Rule][] = rule ? [['Raça', rule]] : [];
  for (const group of groups) {
    const original = race === 'Suraggel' && group.label === 'Herança planar' && selection.options.Ascendência
      ? (selection.options.Ascendência === 'Sulfure' ? 'Sombras Profanas' : 'Luz Sagrada') : '';
    const option = group.options[selection.options[group.label] ?? original];
    if (option) rules.push([group.label, option]);
  }

  const modifiers: Record<Attribute, number> = { For: 0, Des: 0, Con: 0, Int: 0, Sab: 0, Car: 0 };
  const choices = rules.filter(([, current]) => current.count).map(([label, current]) => ({
    label,
    count: current.count ?? 0,
    amount: current.amount ?? 1,
    eligible: attributes.filter(attribute => !(Array.isArray(current.exclude) ? current.exclude : [current.exclude]).includes(attribute)),
    selected: selection.bonuses[label] ?? [],
  }));
  for (const [, current] of rules) {
    for (const attribute of attributes) modifiers[attribute] += current.fixed?.[attribute] ?? 0;
  }
  for (const { amount, selected, eligible } of choices) {
    for (const attribute of new Set(selected)) {
      if (eligible.includes(attribute)) modifiers[attribute] += amount;
    }
  }

  const powers: Entry[] = rules.flatMap(([label, current]) => (current.powers ?? []).map(([name, description, mana]) => ({
    id: `racial:${race}:${label}:${selection.options[label] ?? ''}:${name}`,
    fields: { name, description, category: 'Habilidade de raça', mana: mana ? String(mana) : '' },
  })));
  if (race === 'Qareen') {
    const resistance = powers.find(power => power.fields.name === 'Resistência Elemental');
    const element = selection.options['Resistência Elemental'];
    if (resistance && raceRules.Qareen.groups?.[0].options[element]) {
      resistance.fields.resistanceElement = element;
      resistance.fields.description += `\n\nResistência escolhida: RD 10 contra ${element.toLowerCase()}.`;
    }
  }
  if (race === 'Duende' && selection.randomDuende) powers.push({
    id: 'racial:Duende:aleatorio',
    fields: { name: randomDuendeAbility, description: 'Você recebe +2 PM por ter criado seu duende aleatoriamente.',
      category: 'Habilidade de raça', source: 'Heróis de Arton · p. 9' },
  });
  return {
    modifiers, powers, choices, size: rules.reduce<Rule['size']>((size, [, current]) => current.size ?? size, undefined),
    complete: rules.length === groups.length + Number(!!rule) && choices.every(({ count, selected }) => selected.length === count),
  };
}
