// Deuses de Arton, pp. 38–41.
export const fradeDescription = 'Sacerdote dedicado ao estudo e à magia divina. Começa com 12 PV + Constituição, ganha 3 PV + Constituição por nível subsequente e recebe 6 PM por nível, além de somar Sabedoria ao total de PM.';

export const fradeProgression = Array.from({ length: 20 }, (_, index) => {
  const level = index + 1;
  if (level === 1) return 'Devoto fiel, erudição, magias (1º círculo)';
  const features = level === 2 ? ['versiculário'] : level === 5 ? ['dádiva da fé'] : level === 20 ? ['solo santificado'] : [];
  if ([5, 9, 13, 17].includes(level)) features.push(`magias (${(level - 1) / 4 + 1}º círculo)`);
  return [...features, 'poder de frade'].join(', ');
});

export const fradeFeatures = [
  { level: 1, name: 'Devoto Fiel', description: 'Escolha um deus maior e receba dois poderes concedidos. Como alternativa, cultue o Panteão inteiro: não recebe poderes concedidos e só pode usar armas que não causem corte nem perfuração. Sua arma preferida é a maça. Ao cultuar o Panteão, escolha energia positiva ou negativa.' },
  { level: 1, name: 'Erudição', description: 'Em um teste de perícia que não seja de ataque, gaste até sua Inteligência em PM para receber +2 por PM gasto.' },
  { level: 1, name: 'Magias', description: 'Começa com três magias divinas de 1º círculo e aprende uma nova por nível. Acessa novos círculos nos níveis 5, 9, 13 e 17. Usa Sabedoria para conjurar e soma esse atributo aos PM. Armaduras pesadas exigem testes de Misticismo para conjurar; armaduras leves não exigem.' },
  { level: 2, name: 'Versiculário', description: 'Estude seu livro por uma hora para escolher magias em quantidade igual à sua Inteligência, limitada pelo nível. Até o próximo dia, ganha 1 PM para aprimorar cada lançamento dessas magias. Reconstruir um livro perdido leva uma semana e custa T$ 100.' },
  { level: 5, name: 'Dádiva da Fé', description: 'Recebe Proteção Sagrada ao canalizar energia positiva ou Cólera Divina ao canalizar energia negativa.' },
  { level: 20, name: 'Solo Santificado', description: 'O raio da Dádiva da Fé passa a 30 m e seu bônus também se aplica à CD das habilidades das criaturas afetadas.' },
];

const sacrarium = 'Ação padrão e 3 PM. Cria um sacrário em alcance curto, com raio de 3 m, até o fim da cena e limitado pela sua Sabedoria em sacrários ativos. A área não pode se sobrepor a outro sacrário nem conter símbolo visível de outro deus. Afeta criaturas inteiramente dentro da área.';
const powerRows: [name: string, description: string, prerequisites?: string][] = [
  ['Acelerar Sacrário', 'Gaste +2 PM para criar um sacrário com uma ação de movimento.', '5º nível de frade.'],
  ['Ampliar Sacrário', 'Seus sacrários podem ser criados em alcance médio e têm 6 m de raio.', '10º nível de frade.'],
  ['Aumento de Atributo', 'Aumente um atributo em +1. Pode escolher várias vezes, até uma vez por atributo em cada patamar.'],
  ['Autoridade Eclesiástica', 'Ocupa uma posição oficial na igreja, com benefícios definidos pela divindade.', '5º nível de frade, devoto de um deus maior.'],
  ['Bênção Fortalecedora', 'Ao lançar Bênção, os aliados afetados recebem 5 PV temporários para cada +1 no ataque fornecido pela magia. Esses PV duram enquanto a magia durar.', 'Bênção.'],
  ['Canto Monástico', 'Ação padrão e 1 PM. Faça um teste de Atuação para ajudar. Aliados em alcance curto recebem o bônus de ajuda em um teste de perícia ou na CD de uma habilidade até o fim da cena.', 'Treinado em Atuação.'],
  ['Comunhão Vital', 'Ao curar uma criatura com magia, gaste +2 PM para que outra criatura em alcance curto, incluindo você, recupere metade dos PV da cura original.'],
  ['Copista', 'Pode fabricar pergaminhos como se tivesse Escrever Pergaminho. Com os dois poderes, pode fabricar dois ao mesmo tempo, pagando os materiais de ambos.', 'Treinado em Ofício (escriba).'],
  ['Conhecimento Mágico', 'Aprende duas magias de círculos a que tem acesso. Pode escolher este poder quantas vezes quiser.'],
  ['Cozinheiro da Abadia', 'Combine dois pratos especiais em um único teste de Ofício, pagando o custo de ambos.', 'Treinado em Ofício (cozinheiro).'],
  ['Estudante Diligente', 'No início do dia, pode escolher uma perícia na qual não é treinado. Sofre –2 PM e pode usar essa perícia como treinado até o fim do dia.'],
  ['Fé e Razão', 'Ao usar uma habilidade de Frade, pode gastar até sua Inteligência em PM para aumentar a CD em +1 por PM.'],
  ['Mago Branco', 'Magias de cura de luz custam –1 PM e curam +1 PV por dado.', '3º nível de frade.'],
  ['Memorizar Liturgia', 'Estude por uma hora e gaste pergaminhos divinos até o limite da sua Inteligência. Até o fim do dia, pode lançar essas magias; se já as conhece, some Inteligência ao limite de PM delas.', 'Copista, 8º nível de frade.'],
  ['Ofício do Mosteiro', 'Pode fabricar vestuário com Ofício (artesão) e aplicar uma melhoria a itens fabricados com essa perícia.', 'Treinado em Ofício (artesão).'],
  ['Psicografia', 'Pode fabricar pergaminhos de qualquer magia divina de círculo acessível, mesmo desconhecida. A CD aumenta em +5.', 'Copista, 5º nível de frade.'],
  ['Sacrário da Erudição', 'Aliados na área e você ganham 1 PM para aprimorar magias lançadas de pergaminhos, mesmo se não as conhecerem.'],
  ['Sacrário da Misericórdia', 'No início de seus turnos, criaturas à sua escolha dentro da área recuperam 5 + Sabedoria PV. Duração sustentada.', '5º nível de frade.'],
  ['Sacrário da Resiliência', 'Você e aliados na área recebem +2 na Defesa e nas resistências. Pode aumentar o bônus em +1 a cada +2 PM, até o limite do maior círculo acessível.', '5º nível de frade.'],
  ['Sacrário da Solenidade', 'Criaturas na área conjuram sob condição terrível e sofrem –2 na Defesa. A penalidade aumenta em –1 a cada +2 PM, limitada pelo maior círculo acessível.'],
  ['Sacrário da Verdade', 'Criaturas na área sofrem 2d6 de dano psíquico por círculo acessível quando passam em Acrobacia, Enganação, Furtividade ou Ladinagem, ou acertam uma criatura sujeita a uma condição.'],
  ['Sacrário das Sombras', 'Criaturas na área recebem camuflagem leve. Mortos-vivos também recebem +2 na Defesa e em perícias.'],
  ['Sacrário do Compartilhamento', 'Duração sustentada. Ao lançar uma magia pessoal de 1º ou 2º círculo perto do sacrário, gaste 2 PM para conceder o efeito básico a um aliado dentro dele.', '7º nível de frade.'],
  ['Sacrário do Ocaso', 'Começa com 60 pontos de ocaso, mais 20 por PM adicional. No início do turno perde 1d10 pontos, mais 1d10 por círculo além do primeiro, e cada criatura na área perde os mesmos PV. Termina quando os pontos acabam.'],
  ['Sermão da Celeridade', 'Uma vez por rodada, gaste 5 PM para um aliado em alcance curto ganhar uma ação padrão no próximo turno. Cada aliado pode receber esse benefício uma vez por cena.', '8º nível de frade.'],
  ['Sermão da Égide', 'Ação padrão e 3 PM. Proteja uma criatura em alcance curto. Até seu próximo turno, ela pode consumir a proteção para reduzir à metade uma ocorrência de dano.'],
  ['Teologia Aplicada', 'Escolha duas perícias. Ao testar uma delas fora de ataques, gaste 1 PM para repetir o teste usando Religião. Você pode escolher este poder várias vezes para perícias diferentes.'],
  ['Transferir Sacrário', 'Ação de movimento e 1 PM. Transfira um sacrário dentro de seu alcance para outro ponto no mesmo alcance.'],
  ['Zelador dos Vinhedos', 'Use Ofício (cozinheiro) para preparar poções de magias conhecidas com alvo de uma criatura, na forma de bebidas consumidas como ação padrão. Uma bebida especial acrescenta seu custo e +5 à CD e combina os dois efeitos.', 'Treinado em Ofício (cozinheiro).'],
];

export const fradePowers = powerRows.map(([name, description, prerequisites]) => ({
  name, description: name.startsWith('Sacrário ') ? `${sacrarium}\n\n${description}` : description, prerequisites,
}));

export const channelOptions = ['Positiva', 'Negativa'] as const;
export type Channel = (typeof channelOptions)[number];

export function clericalChannels(deity?: string): readonly Channel[] {
  if (['Aharadak', 'Kallyadranoch', 'Megalokk', 'Sszzaas', 'Tenebra'].includes(deity ?? '')) return ['Negativa'];
  if (['Allihanna', 'Azgher', 'Khalmyr', 'Lena', 'Marah', 'Thyatis', 'Valkaria'].includes(deity ?? '')) return ['Positiva'];
  return channelOptions;
}

export const fradeGifts = {
  Positiva: { name: 'Proteção Sagrada', description: 'Ação de movimento. Gaste até 2 PM por círculo acessível. Até o fim da cena, enquanto empunha o símbolo sagrado, criaturas à sua escolha em raio de 9 m recebem RD igual à metade dos PM gastos.' },
  Negativa: { name: 'Cólera Divina', description: 'Ação de movimento. Gaste até 2 PM por círculo acessível. Até o fim da cena, enquanto empunha o símbolo sagrado, criaturas à sua escolha em raio de 9 m recebem bônus nas rolagens de dano igual à metade dos PM gastos.' },
};
