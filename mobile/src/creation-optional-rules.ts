import type { Entry } from './sheet';
import type { Skill } from './skills';

type Complication = { name: string; description: string; className?: string; path?: string; oath?: boolean };
const general: [string, string, boolean?][] = [
  ['Amaldiçoado', 'No início de cena com risco, role 1d6. Em 1, não pode gastar PM até o fim da cena.'],
  ['Apetitoso', 'Animais e monstros recebem +5 em ataques e dano contra você.'],
  ['Assombrado', 'A assombração ocupa uma vaga de parceiro e não oferece benefícios. No início de cena com risco, role um dado: se sair ímpar, fica alquebrado até o fim da cena.'],
  ['Cabeça Quente', 'Ao sofrer dano, dedique seu próximo turno a atacar a fonte. Se isso for impossível, gaste a próxima ação de movimento esbravejando.'],
  ['Caolho', 'Sofre –2 em Iniciativa, Percepção, Pontaria e Reflexos. Dois ou mais oponentes em corpo a corpo o flanqueiam automaticamente.'],
  ['Chato', 'Sofre –5 em Diplomacia e a atitude inicial dos NPCs é uma categoria pior.'],
  ['Combalido', 'Sofre –5 em Fortitude e perde 1 PV por nível de personagem.'],
  ['Covarde', 'Sofre –5 em resistência contra medo. No início de cena com risco, fica abalado se rolar um resultado ímpar.'],
  ['Cria de Nimb', 'Sofre –5 em perícias de Carisma. No início de cada cena de ação, fica confuso se tirar 1 em 1d6. Incompatível com seguir as restrições de Nimb.'],
  ['Crise de Fé', 'Sofre –2 em Vontade e segue as obrigações do deus escolhido sem receber poderes ou contar como devoto. Não pode ter outra devoção.', true],
  ['Criado na Cidade', 'Sofre –5 em Sobrevivência e descansa uma categoria pior nos ermos. Se já era ruim, recupera 1 PV e 1 PM.'],
  ['Desprotegido', 'Sofre –2 na Defesa e nos testes de resistência.'],
  ['Distraído', 'Sofre –5 em Iniciativa e Percepção.'],
  ['Emotivo', 'Não se beneficia de efeitos de outros personagens que concedam bônus numéricos.'],
  ['Expurgo de Wynna', 'Sofre –5 em testes de resistência contra magia.'],
  ['Fracote', 'Está permanentemente fraco, mesmo se for imune à condição.'],
  ['Hedonista', 'Recupere PV e PM iguais ao nível em descanso luxuoso, metade disso no confortável e apenas 1 PV e 1 PM nos demais.'],
  ['Ímpio', 'Sofre –5 em resistência a magias divinas e não pode se beneficiar delas.'],
  ['Impulsivo', 'Sofre –5 em Furtividade e Investigação e não pode atrasar nem preparar ações.'],
  ['Inculto', 'É analfabeto e recebe dois treinamentos à escolha a menos. As perícias fixas da classe são preservadas.'],
  ['Indolente', 'Sofre –5 em Reflexos e tem deslocamento reduzido em 3 m.'],
  ['Ingênuo', 'Sofre –5 em Enganação, Intuição, Investigação e Ladinagem.'],
  ['Maneta', 'Só pode empunhar um item e não pode usar armas de duas mãos.'],
  ['Marcado pelo Passado', 'Sofre –5 em Diplomacia e perde 1 PM por nível de personagem.'],
  ['Matugo', 'Fica alquebrado em ambientes urbanos e descansa neles uma categoria pior. Se já era ruim, recupere só 1 PV e 1 PM.'],
  ['Míope', 'Sofre –5 em Percepção e Pontaria. Fica desprevenido contra efeitos originados além do alcance curto.'],
  ['Mouco', 'Sofre –2 em Iniciativa, Intuição, Percepção e Reflexos.'],
  ['Paladar Infantil', 'Não se beneficia de alimentação nem poções. Sofre –2 em perícias de Carisma em situações sociais que envolvem refeições.'],
  ['Paranoico', 'Para aceitar ajuda, passe em Vontade (CD 20 + nível). Se ajudado contra sua vontade após falhar, fica alquebrado pela cena. Seu descanso piora uma categoria.'],
  ['Temeroso', 'Sofre –5 em Luta e fica abalado ao estar adjacente a um inimigo.'],
  ['Tolo', 'Sofre –5 em Intuição e Vontade.'],
  ['Vagaroso', 'Está permanentemente lento, com deslocamentos reduzidos à metade e sem poder correr ou fazer investidas.'],
];
const classSpecific: [string, string, string, string?, boolean?][] = [
  ['Arcanista', 'Arcanista de Rotina', 'Sob ameaça em alcance curto, conjura em condição ruim. Se a condição já for ruim ou terrível, a CD aumenta em 2.'],
  ['Arcanista', 'Foco Exigente', 'Quando alguém passa na resistência contra sua magia, perde 1 PV por PM gasto nela.', 'Bruxo'],
  ['Arcanista', 'Linhagem Prepotente', 'Não pode usar catalisadores nem esotéricos mundanos.', 'Feiticeiro'],
  ['Arcanista', 'Mente Cansada', 'Pode memorizar uma magia a menos por círculo de magia disponível.', 'Mago'],
  ['Bárbaro', 'De Peito Aberto', 'Não veste armadura e seu limite de itens vestidos diminui em dois.', undefined, true],
  ['Bárbaro', 'Totem Gigante', 'Carrega um totem de 10 espaços que não pode abandonar e impõe –5 de penalidade de armadura.', undefined, true],
  ['Bardo', 'Estrelismo', 'Sofre –5 em Diplomacia e Intuição. Ao falhar em Atuação, fica alquebrado pela cena.'],
  ['Bardo', 'Falastrão', 'Deve falar primeiro em conversas e sofre –5 em Furtividade e Nobreza.'],
  ['Bucaneiro', 'Coragem Líquida', 'No início do turno em cenas de risco, role 1d4. Em 1, gaste uma ação de movimento para beber ou fique pasmo pela rodada.'],
  ['Bucaneiro', 'Esbanjador', 'Para subir de nível, gaste em luxos 20% da diferença entre o dinheiro inicial do nível novo e o atual.'],
  ['Caçador', 'Limitado a (Criatura)', 'Escolha um tipo de Inimigo de Criatura. Marca da Presa custa 3 PM contra os demais tipos.'],
  ['Cavaleiro', 'Superprotetor', 'Ao terminar um turno de risco sem um aliado adjacente, fica alquebrado e sofre –2 nos testes por uma rodada.'],
  ['Clérigo', 'Divindade Exigente', 'Ao lançar magia divina, role 1d6. Em 1, fica frustrado. A condição é cumulativa.'],
  ['Clérigo', 'Preparação Litúrgica', 'Após meditar por uma hora, prepare metade das magias conhecidas (arredonde para baixo). Só pode lançar as preparadas.'],
  ['Druida', 'Tosco', 'Não pode usar itens superiores.', undefined, true],
  ['Guerreiro', 'Precavido', 'Sofre –2 em ataques e resistências. A partir da segunda rodada, pode cancelar a penalidade pela cena com uma ação de movimento e um teste de Guerra (CD 15 + maior ND inimigo).'],
  ['Inventor', 'Trabalhador Ocupado', 'Perde Protótipo e os itens gratuitos de Fabricar Item Superior.'],
  ['Ladino', 'Honra de Ladrão', 'Cumpra promessas e nunca roube nem explore quem tem menos recursos que seu grupo.', undefined, true],
  ['Lutador', 'Firula', 'Gaste sua primeira ação padrão de cada combate se apresentando ou fazendo uma coreografia.', undefined, true],
  ['Nobre', 'Filantropo', 'Perde Espólio e recebe metade do valor de Riqueza.'],
  ['Nobre', 'Mimado', 'Na primeira falha em perícia na cena, perde 1 PM por patamar. Se não tiver PM, fica frustrado por uma rodada.'],
  ['Paladino', 'Certinho', 'Viola o Código do Herói se um aliado o desrespeitar, a menos que ele disfarce com Enganação ou Furtividade contra o maior valor entre sua Percepção e Intuição.'],
];
export const complications: Complication[] = [
  ...general.map(([name, description, oath]) => ({ name, description, oath })),
  ...classSpecific.map(([className, name, description, path, oath]) => ({ name, description, className, path, oath })),
];

type GroupRole = { name: string; description: string; skill?: Skill };
export const groupRoles: GroupRole[] = [
  { name: 'Advogado', description: 'Ajuda o grupo a consultar e aplicar as regras. Recebe +1 PM.' },
  { name: 'Arquivista', description: 'Registra personagens, acontecimentos e objetivos da campanha. Recebe +1 em Diplomacia.', skill: 'Diplomacia' },
  { name: 'Bibliotecário', description: 'Organiza informações sobre o cenário, com a referência do livro e da página. Recebe +1 em Conhecimento.', skill: 'Conhecimento' },
  { name: 'Cartógrafo', description: 'Mapeia áreas e acompanha posições e distâncias. Recebe +1 em Sobrevivência.', skill: 'Sobrevivência' },
  { name: 'Enfermeiro', description: 'Acompanha PV, condições e recursos de cura dos aliados. Recebe +1 em Cura.', skill: 'Cura' },
  { name: 'Estrategista', description: 'Acompanha iniciativa, bônus e habilidades do grupo em combate. Recebe +1 em Guerra.', skill: 'Guerra' },
  { name: 'Teratólogo', description: 'Registra poderes e fraquezas dos inimigos. Recebe +1 em Misticismo.', skill: 'Misticismo' },
  { name: 'Tesoureiro', description: 'Registra e divide o tesouro e administra os bens coletivos. Recebe +1 em Nobreza ou em um Ofício.' },
  { name: 'Xerife', description: 'Ajuda a manter o ritmo da sessão e a resolver impasses. Recebe +1 em Iniciativa.', skill: 'Iniciativa' },
];

export function optionalRuleEntry(name: string, type: 'Complicação' | 'Papel de grupo', description: string): Entry {
  return { id: `optional:${type}:${name}`, fields: { name, type, category: type, description, activation: 'Passiva',
    source: type === 'Complicação' ? 'Heróis de Arton · pp. 282–287' : 'Heróis de Arton · pp. 294–295' } };
}

export function complicationSkillModifiers(complication?: string): Partial<Record<Skill, number>> {
  const penalties: Record<string, [number, Skill[]]> = {
    Caolho: [-2, ['Iniciativa', 'Percepção', 'Pontaria', 'Reflexos']],
    Chato: [-5, ['Diplomacia']], Combalido: [-5, ['Fortitude']],
    'Criado na Cidade': [-5, ['Sobrevivência']], 'Crise de Fé': [-2, ['Vontade']],
    Desprotegido: [-2, ['Fortitude', 'Reflexos', 'Vontade']], Distraído: [-5, ['Iniciativa', 'Percepção']],
    Impulsivo: [-5, ['Furtividade', 'Investigação']], Indolente: [-5, ['Reflexos']],
    Ingênuo: [-5, ['Enganação', 'Intuição', 'Investigação', 'Ladinagem']],
    'Marcado pelo Passado': [-5, ['Diplomacia']], Míope: [-5, ['Percepção', 'Pontaria']],
    Mouco: [-2, ['Iniciativa', 'Intuição', 'Percepção', 'Reflexos']],
    Temeroso: [-5, ['Luta']], Tolo: [-5, ['Intuição', 'Vontade']],
    Estrelismo: [-5, ['Diplomacia', 'Intuição']], Falastrão: [-5, ['Furtividade', 'Nobreza']],
  };
  const entry = complication ? penalties[complication] : undefined;
  return entry ? Object.fromEntries(entry[1].map(skill => [skill, entry[0]])) : {};
}
