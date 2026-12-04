import type { Entry } from './sheet';
import type { Skill } from './skills';

type Complication = { name: string; description: string; className?: string; path?: string; oath?: boolean; age?: boolean };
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
const ageComplications: [string, string][] = [
  ['Abatido', 'Você perde 2 PV por nível de personagem.'],
  ['Catarata', 'Você sofre –5 em Percepção e Pontaria.'],
  ['Dedos Trêmulos', 'Você sofre –2 em Luta e Pontaria. Sempre que usa um item empunhado, role 1d4. Em 1, derruba o item.'],
  ['Definhamento', 'Você sofre –5 em Fortitude e nos testes de manobras de combate.'],
  ['Desatento', 'Na primeira rodada de cada cena de ação, role um dado. Se o resultado for ímpar, você fica surpreendido mesmo que tenha um efeito que evite isso.'],
  ['Devagar, Jovem!', 'Seu deslocamento diminui em 3 m. Você perde a capacidade de correr e fazer investidas.'],
  ['Gota', 'Cada teste de Destreza ou de uma perícia baseada nesse atributo faz você perder 1d6 PV, recuperáveis apenas com descanso.'],
  ['Juntas Duras', 'Você sofre –5 em Acrobacia e Reflexos.'],
  ['Melancólico', 'Você perde 1 PM por nível de personagem.'],
  ['Memórias Tristes', 'Ao rolar um 1 natural em qualquer teste, você fica pasmo por uma rodada e frustrado até o fim do dia. A frustração é cumulativa.'],
  ['No Meu Tempo...', 'Você sofre –5 em Intuição e Vontade.'],
  ['Pulmão Ruim', 'Ao correr ou prender a respiração, você faz testes de Fortitude para evitar ficar fatigado já na primeira rodada. Uma investida o deixa fatigado até o fim da cena.'],
  ['Rabugento', 'Você sofre –5 em testes de Carisma e de perícias baseadas em Carisma, exceto Intimidação.'],
  ['Recurvado', 'Conte como uma categoria de tamanho menor para alcance natural, modificadores de manobras e armas que pode empunhar. Preserve seu tamanho para espaço ocupado, Furtividade e dano de armas naturais.'],
  ['Sono Ruim', 'Seu descanso recupera PV e PM como uma categoria pior. Se já for ruim, recupere só 1 PV e 1 PM. Se já recuperaria apenas 1 PV e 1 PM, não recupere nada.'],
  ['Teimoso', 'Ao falhar em um teste de atributo ou perícia que possa repetir, você deve tentar pelo menos mais uma vez, mesmo que seja prejudicial.'],
  ['Tosse', 'No início de cada rodada de uma cena de ação, role 1d6. Em 1, fica atordoado por uma rodada. Em cenas de interpretação, role 1d6 a cada teste de perícia de Carisma. Em 1, sofre –5 no teste.'],
  ['Turrão', 'Você não soma metade do nível em perícias nas quais não é treinado.'],
  ['Velha Ferida', 'Ao sofrer um crítico, aumente o multiplicador de dano em +1 e fique fraco, mesmo com imunidade. A condição é cumulativa.'],
];

export const complications: Complication[] = [
  ...general.map(([name, description, oath]) => ({ name, description, oath })),
  ...classSpecific.map(([className, name, description, path, oath]) => ({ name, description, className, path, oath })),
  ...ageComplications.map(([name, description]) => ({ name, description, age: true })),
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
  return { id: `optional:${type}:${name}`, fields: { name, type, category: type, description,
    source: type === 'Papel de grupo' ? 'Heróis de Arton · pp. 294–295' :
      ageComplications.some(([ageName]) => ageName === name) ? 'Heróis de Arton · pp. 290–291' : 'Heróis de Arton · pp. 282–287' } };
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
