import { bestiary } from './bestiary';
import { createCampaign } from './campaigns';
import type { Campaign, CampaignAdventure, CampaignDocument, CampaignNpc } from './campaigns';

export type CampaignScene = [title: string, page: number];
export type CampaignChapter = {
  id: string; group: string; name: string; pages: [number, number]; level?: number;
  summary: string; scenes: CampaignScene[]; map?: number; statPage?: number;
};

type ChapterInput = [name: string, first: number, last: number, level: number | undefined, summary: string,
  scenes: CampaignScene[], map?: number, statPage?: number];
type NpcInput = [name: string, page: number, description: string, creatureName?: string];

function chapters(group: string, entries: ChapterInput[]): CampaignChapter[] {
  return entries.map(([name, first, last, level, summary, scenes, map, statPage]) =>
    ({ id: String(first), group, name, pages: [first, last], level, summary, scenes, map, statPage }));
}

const valkariaChapters = [
  ...chapters('Preparação e prólogo', [
    ['Preparação da jornada', 8, 21, 1, 'Apresente a petrificação de Valkaria, o contexto histórico e os deuses antigos. Combine como os heróis começam na capital e o que os motiva a libertar a deusa.', [['A Maior Ambição', 10], ['Introdução e recomendações', 14], ['Os antigos deuses', 15], ['A cidade sob a deusa', 18]]],
    ['A Busca por Hennd Kalamar', 22, 27, 1, 'Um acólito ferido pede socorro. Investigue o sequestro, localize os sszzaazitas e salve o sumo-sacerdote antes do sacrifício. O prólogo pode render a Lágrima de Valkaria e acesso a Candeh’ssa, sem avanço de nível.', [['O pedido do acólito', 22], ['Busca e resgate', 23], ['NPCs e criaturas', 25]], undefined, 25],
    ['Candeh’ssa, Refúgio dos Heróis', 28, 51, 1, 'Use a cidade planar como base entre incursões. Apresente os estabelecimentos, acompanhe afinidades e leve o grupo à Antecâmara com a Lágrima. Shaldir apresenta os vitrais e o portal.', [['Clima e população', 29], ['Estabelecimentos e serviços', 32], ['Aventuras sem fim', 37], ['NPCs, afinidades e benefícios', 39], ['Antecâmara do Desafio', 50]]],
    ['Como conduzir o Labirinto', 52, 56, 1, 'Conduza os vinte desafios em sequência. Registre o retorno a Candeh’ssa, a espera para reabrir o portal e o marco por masmorra vencida até o nível 20. Confira as restrições planares, encontros aleatórios e Pontos Divinos.', [['Portais e restrições', 53], ['Ordem dos desafios', 54], ['Patamares, tesouro e encontros', 55], ['Agrado aos deuses e Pontos Divinos', 56]]],
  ]),
  ...chapters('Os vinte desafios', [
    ['Desafio de Allihanna', 57, 61, 1, 'Explore o ambiente selvagem e o santuário. Prepare a tabela de encontros e consulte como as atitudes do grupo diante dos animais e do santuário repercutem no agrado divino.', [['Agrado e encontros', 57], ['Lago, serval e covil do urso', 58], ['Santuário e druida defensor', 60]], 59, 60],
    ['Desafio de Ragnar', 62, 68, 2, 'Atravesse os domínios de ogros e goblinoides, negocie ou resista aos orcs de Graordek e prepare as armadilhas e o encontro com Rornagar.', [['Agrado e encontros', 62], ['Covil dos ogros e orcs de Graordek', 63], ['Armadilhas e Rornagar', 65]], 64, 67],
    ['Desafio de Glórienn', 69, 74, 3, 'Coloque a conduta do grupo em primeiro plano ao encontrar defensores élficos. Prepare o fosso e o sarau antes da guardiã Sharindhallehrannas.', [['Agrado e encontros', 69], ['Fosso e defensores', 71], ['Sarau e maga guardiã', 72]], 70, 73],
    ['Desafio de Lena', 75, 79, 4, 'Prepare os rios de seiva, o covil e o encontro com o dragonete. Consulte as condições do desafio antes de resolver o confronto com Tandan.', [['Agrado e encontros', 75], ['Rios, dilaceradores e câmara', 76], ['Dragonete', 78], ['Tandan', 79]], 77, 79],
    ['Desafio de Hyninn', 80, 86, 5, 'Use trapaças, perigos e escolhas com consequências. Separe as regras de armadilhas, os objetos animados e a cena do primeiro tigre antes da sessão.', [['Agrado e trapaceiros', 80], ['Armadilhas', 81], ['Gárgula, jogo e primeiro tigre', 84]], 82, 86],
    ['Desafio de Marah', 87, 92, 6, 'Apresente alternativas à violência. Prepare a festa, as conversas no lago, a passagem pelos celestiais e as ofertas no salão antes da tentação final.', [['Agrado e encontros', 87], ['Festa das fadas', 88], ['Lago, celestiais e salão', 90], ['Tentação da paz', 91]], 89, 92],
    ['Desafio de Tenebra', 93, 97, 7, 'Confira a regra de escuridão do desafio. Conduza a exploração das câmaras, a maldição da banshee, o mago fantasma e o campeão das trevas.', [['Trevas, agrado e encontros', 93], ['Câmaras e maldição', 94], ['Mago fantasma e campeão', 96]], 95, 96],
    ['Desafio de Azgher', 98, 103, 8, 'Prepare uma masmorra iluminada com enxames e criaturas solares. Leve o grupo da praga dos besouros e do jardim de estátuas ao guardião Al-Khab.', [['Agrado e encontros', 98], ['Praga, jardim e guardião', 99], ['Al-Khab e demais fichas', 102]], 100, 102],
    ['Desafio de Tauron', 104, 109, 9, 'Prepare a navegação do labirinto e os desafios de força. Separe o Coração da Serpente e a arena de Potentius.', [['Agrado e encontros', 104], ['Força e Coração da Serpente', 105], ['Arena do guardião', 108]], 106, 108],
    ['Desafio de Tanna-Toh', 110, 115, 10, 'Valorize investigação e conhecimento. Use o bardo insano, o poder das histórias e as perguntas do guardião como momentos distintos.', [['Agrado e encontros', 110], ['Liranny, o bardo', 111], ['O poder das histórias', 112], ['Sathane e o conhecimento', 114]], 113, 114],
    ['Desafio de Lin-Wu', 116, 122, 11, 'Prepare os espaços de treino, meditação e as provas de honra. Confira as fichas separadas das duas formas de Yon-Ude.', [['Agrado e encontros', 116], ['Treino e meditação', 117], ['Honra e guardião', 120], ['Yon-Ude, o dragão guerreiro', 122]], 118, 120],
    ['Desafio de Wynna', 123, 131, 12, 'Relacione cada relicário aos acontecimentos da oficina e ao guardião. Registre as decisões sobre o dabbus aprisionado e a magia encontrada.', [['Agrado e encontros', 123], ['Relicários', 126], ['Feiticeiros e oficina', 127], ['Guardião das trevas', 128]], 124, 129],
    ['Desafio de Oceano', 132, 137, 13, 'Prepare as regras relevantes para a aventura subaquática. Apresente as aldeias das sereias e dos elfos-do-mar antes do covil de Coriphena.', [['Agrado e encontros', 132], ['Aldeias subaquáticas', 133], ['Covil da guardiã', 135]], 134, 136],
    ['Desafio de Thyatis', 138, 143, 14, 'Use os covis, as câmaras da profecia e o lago para preparar a aparição da fênix. Consulte as consequências das profecias e a ficha de Reyjane.', [['Agrado e encontros', 138], ['Covis e profecias', 139], ['Lago dos gênios e pássaro de fogo', 140], ['Fênix guardiã', 143]], 141, 142],
    ['Desafio de Sszzaas', 144, 148, 15, 'Conduza a suspeita entre propostas e perigos. Prepare o veneno, o altar e o encontro com Kuroryuh, observando quais ações agradam ao deus.', [['Agrado e encontros', 144], ['Veneno e altar profano', 145], ['Guardião traidor', 147]], 146, 148],
    ['Desafio de Keenn', 149, 155, 16, 'Prepare a guerra contínua, a função dos santuários e as etapas que levam ao guardião Turukuto Desu. Registre como o grupo chega à batalha decisiva.', [['Agrado e encontros', 149], ['Santuários', 150], ['Harkash e guerra sem fim', 151], ['Batalha decisiva', 152]], 153, 154],
    ['Desafio de Megalokk', 156, 161, 17, 'Prepare o rei-tirano, o totem e o duelo territorial. Faça a transição para o encontro com Vorakking, o Grande Glutão.', [['Agrado e encontros', 156], ['Covil e totem', 157], ['Duelo territorial', 158], ['O devorador', 160]], 159, 160],
    ['Desafio de Nimb', 162, 167, 18, 'Prepare as câmaras e as regras especiais do jogo antes da sessão. A resolução depende das condições do desafio e das escolhas perante Hit.', [['Agrado e encontros', 162], ['Câmaras da loucura', 163], ['Jogo perigoso e guardiã', 166]], 164, 167],
    ['Desafio de Khalmyr', 168, 174, 19, 'Separe os testes morais e de discernimento. Registre as decisões nos testes de bondade, punição, vontade e coragem antes de apresentar os guardiões.', [['Agrado', 168], ['Bondade e percepção do mal', 169], ['Punição, vontade, coragem e guardiões', 172]], 170, 173],
    ['Desafio de Valkaria', 175, 183, 20, 'Prepare os cofres, o Rio de Lágrimas e o encontro com o avatar de Valkaria. Use a seção das réplicas para recuperar os efeitos e adversários dos desafios anteriores.', [['Agrado, encontros, cofres e rio', 176], ['Desafio final', 178], ['Vitória e avatar', 179], ['Réplicas e suas características', 180]], 177, 179],
  ]),
  ...chapters('Desfecho e apêndices', [
    ['O prêmio dos Libertadores', 184, 187, 20, 'Narre a libertação e confira os prêmios e as escolhas individuais antes de encerrar a jornada.', [['Valkaria livre e prêmios', 185]]],
    ['Opções dos personagens e criaturas por ND', 188, 197, undefined, 'Consulte admissões, marcas e poderes de distinção. Use o apêndice para encontrar as criaturas por ND.', [['Andarilho do Horizonte', 188], ['Cavaleiro Libertador', 190], ['Escolhido dos Deuses', 192], ['Apêndice de criaturas', 196]]],
  ]),
];

const guerraChapters = [
  ...chapters('Preparação', [
    ['Sessão zero e guia da campanha', 4, 14, 1, 'Combine o tom da guerra, o vínculo dos heróis e os limites da mesa. Apresente Yudennach e Deheon e decida como introduzir os demais reinos, os deuses antigos e o elenco recorrente.', [['Introdução e preparação da mesa', 4], ['Reinos e deuses', 8], ['Elenco principal', 12], ['Sinopse dos arcos', 13]]],
  ]),
  ...chapters('Arco 1 · Sombras sobre Svalas', [
    ['1. Olhos na Escuridão', 16, 29, 1, 'Ayleth pede que o grupo encontre o pai desaparecido. Siga os rumores em Karst, investigue a fronteira e resgate Abelard. Guarde pistas sobre a conspiração de Yudennach.', [['Pedido de Ayleth', 17], ['Aldeia e rumores', 19], ['Fronteiras do feudo', 22], ['O barão na torre', 24], ['Carroça e epílogo', 27]], undefined, 29],
    ['2. O Gabinete do Coronel Wortric', 30, 41, 2, 'Infiltre o grupo na cerimônia em Warton para buscar provas. Registre se obtiveram os documentos, ouviram Alyssa e Reggar ou ficaram expostos durante a fuga.', [['História de Abelard', 31], ['Viagem e cidade-caserna', 33], ['Entrada na cerimônia', 35], ['Fuga do quartel', 38], ['Consequências', 41]], undefined, 39],
    ['3. A Batalha de Karst', 42, 55, 3, 'Prepare a defesa do castelo e o papel dos moradores antes do cerco. Registre o duelo com Wortric, a sucessão de Abelard, o êxodo e qual capitão leva o grupo para fora do reino.', [['Entrada e preparativos', 43], ['Cerco e morte do barão', 47], ['Queda e êxodo', 50], ['Rumores', 52], ['Porto oculto e partida', 54]]],
    ['4. Torneio dos Lordes', 56, 69, 4, 'Use a arena como acesso à nobreza e à corte. Prepare classificatórias, eliminatórias e finais. Registre os contatos conquistados e se Klunc se torna aliado.', [['Capital e palácio', 57], ['Burocracia e rumores', 59], ['Classificatórias', 60], ['Eliminatórias e nobres', 62], ['Finais e epílogo', 65]], undefined, 66],
    ['5. Confusão na Grande Valkaria', 70, 87, 5, 'Ayleth é atacada e envenenada. Em troca do antídoto, a Companhia dos Irmãos pede que o grupo encontre desaparecidos em Nitamu-ra. Prepare a investigação, o armazém e o confronto com Izumo.', [['Ataque à estalagem', 72], ['A Companhia dos Irmãos', 73], ['Nitamu-ra e rumores', 76], ['Orquestra Vazia', 78], ['Armazém e investigação', 80], ['Epílogo', 82]], undefined, 84],
    ['6. O Retorno da Rainha', 88, 101, 6, 'Shivara recebe o grupo e revela a busca por Wortric. Planeje aliados da corte, a travessia com Nargom, o retorno a Karst e o ataque do gigante. Registre a recuperação de Lothar.', [['Audiência', 89], ['Conselho e Nargom', 91], ['Villent e retorno a Karst', 94], ['Irredutíveis e gigante', 97], ['Epílogo', 98]], undefined, 100],
    ['7. Castelo do Leão', 102, 117, 7, 'Escolha o modo de dificuldade e prepare os sete trechos do avanço contra Wortric. Acompanhe o combate e o ritual separadamente. Registre se o grupo impediu o ritual e quem sobreviveu para o salto temporal.', [['Dificuldade e preparativos', 103], ['Druida, trébuchet e reencontro', 104], ['Clareira e Alyssa', 107], ['Combate contra Wortric', 110], ['Ritual, desabamento e epílogo', 112]], undefined, 114],
  ]),
  ...chapters('Interlúdio · Jornadas Paralelas', [
    ['Reconstrução e jornadas pessoais', 118, 129, undefined, 'Resolva os efeitos do ritual, o destino do elenco e a reconstrução de Karst. Use os locais de Svalas e as jornadas pessoais para preparar o retorno do grupo à trama principal.', [['Campeões e reconstrução', 120], ['Destinos do elenco', 121], ['Capital e cidades de Svalas', 123], ['Locais dos ermos', 127]]],
    ['8. O Retorno dos Mortos', 130, 131, 8, 'Salini Alan oferece uma missão ligada à caravana desaparecida. Prepare a aldeia infestada, os sobreviventes e o confronto com os mortos. Registre o efeito de aceitar os negócios de Salini em Svalas.', [['Caravana, aldeia e aranhas', 130], ['Exorcismo e consequências', 131]]],
    ['9. Piratas de Khubar', 131, 138, 9, 'Use Nargom, o Caronte e a ameaça dos sahuagin para conduzir a missão marítima. Registre o destino do Capitão Espinha, que pode afetar eventos posteriores.', [['Missão marítima', 131], ['Navios e combate naval', 133], ['Piratas e sahuagin', 137]], undefined, 137],
    ['10. O Artefato de Cross', 134, 139, 10, 'Salini quer um objeto que será leiloado em Smokestone. Prepare a investigação para chegar ao covil dos pistoleiros, o leilão e o destino do artefato.', [['Encomenda e Smokestone', 134], ['Pistoleiros e Ingram', 138]], undefined, 138],
  ]),
  ...chapters('Arco 2 · Agora é Guerra', [
    ['11. A Queda de Shivara', 142, 155, 11, 'Shivara convoca os heróis ao Castelo do Leão. Prepare a armadilha de Von Krauser, o ritual, a queda ao subterrâneo e a saída por Thanzar. Registre o destino de Shivara e o tempo gasto antes de voltar a Svalas.', [['Convocação e jantar', 143], ['Geomante e Pilar da Morte', 145], ['Queda e conflitos subterrâneos', 148], ['Mycotan, seita e Thanzar', 151]], undefined, 154],
    ['12. A Batalha de Svalas', 156, 165, 12, 'Verifique se o grupo chega a tempo para os preparativos. Conduza a batalha com as regras do apêndice e resolva a defesa paralela de Karst. Registre a situação de Ayleth, o resultado e a rota de nível 13.', [['Chegada e campo de batalha', 157], ['Discurso e jogos mentais', 158], ['Cães, dançarinos e combate', 159], ['Defesa de Karst e epílogo', 160], ['Apêndice de batalhas', 262]], undefined, 162],
    ['13A. A Batalha de Norm', 166, 185, 13, 'Rota de Bielefeld. Leve o aviso à nobreza, trate o dilema e a visão, passe por Roschfallen e prepare o confronto por Norm. Registre o resultado militar e o efeito do destino de Capitão Espinha.', [['Jornada e Aramur', 167], ['Dilema, aldeia e visão', 171], ['Roschfallen e Norm', 174], ['Epílogo', 180], ['Fichas da batalha de Norm', 184]], undefined, 181],
    ['13B. A Batalha de Hippiontar', 186, 207, 13, 'Rota de Namalkah. Corra entre Suth Eleghar, Palthar e Hippiontar, prepare a busca pelos centauros e conduza as batalhas no ar e nas pradarias.', [['Bombardeio e fuga', 188], ['Palthar e Hippiontar', 189], ['Busca pelos centauros', 196], ['Caverna e templo', 198], ['Batalhas aérea e terrestre', 200], ['Forças e epílogo', 202]], undefined, 204],
    ['13C. A Batalha de Zakharin', 208, 225, 13, 'Rota de Zakharov. Percorra as vilas, encontre a resistência na capital ocupada, investigue o ARQUEMIS-A e a fábrica e use o resultado da sabotagem para conduzir a batalha.', [['Vilas e Guerra de Pétalas', 210], ['Resistência e capital', 212], ['ARQUEMIS-A e túnel', 216], ['Fábrica, explosão e fuga', 217], ['Batalha e epílogo', 219]], undefined, 222],
    ['14. Entre o Cetro e a Fogueira', 226, 247, 14, 'Negocie a entrada de Wynlla na guerra. Prepare os ataques em Sophand, a incursão a Portsmouth e a volta ao Conselho. Registre o voto e se Wynlla entra na coalizão.', [['Golens e Sophand', 227], ['Acrópole, cidades e Conselho', 230], ['Perseguição e segundo Conselho', 233], ['Portsmouth e Pilar de Rasthalhur', 236], ['Cárcere, provação e biblioteca', 239], ['Parlamento e votação', 243]], undefined, 245],
  ]),
  ...chapters('Apêndices', [
    ['Domínios', 248, 261, undefined, 'Se o grupo administrar um feudo, registre nível de domínio, terreno, corte, popularidade, obras e unidades. Siga o turno de domínio na ordem eventos, impostos e ações.', [['Regência e características', 248], ['Conselheiros e construções', 250], ['Unidades militares', 257], ['Turnos e domínios místicos', 258], ['Eventos, revoltas e batalhas simplificadas', 260]]],
    ['Batalhas', 262, 267, undefined, 'Prepare tamanho, posições, generais e modificadores. Resolva os eventos dos heróis antes dos testes dos generais. Registre as consequências e o estado dos exércitos.', [['Preparação e modificadores', 262], ['Eventos dos heróis', 264], ['Testes dos generais e pós-batalha', 266], ['Estatísticas e regras opcionais', 267]]],
  ]),
];

export const divineFavor: Record<string, string> = {
  '57': 'Preserve todos os habitantes e evite destruir grandes trechos da mata. Efeitos de área podem arruinar o agrado.',
  '62': 'Lute cada batalha até o fim. Fugir, render-se ou oferecer rendição impede o agrado.',
  '69': 'Preserve as obras de arte e poupe os elfos. Evite saquear seus itens. Personagens elfos podem ficar com itens élficos. Cumprir todas as condições também pode render uma recompensa extra.',
  '75': 'Vença sem matar nem causar dano. Usar magia de cura para ferir as criaturas também viola o agrado.',
  '80': 'Cada herói deve ter sucesso em Acrobacia, Enganação, Furtividade, Jogatina ou Ladinagem contra um desafio legítimo. No início de cada cena, confira a chance de troca de perícias (1 em 1d4).',
  '87': 'Evite toda forma de violência conforme as obrigações e restrições de Marah.',
  '93': 'Evite iluminação mágica e habilidades que causem dano de luz.',
  '98': 'Deixe na masmorra todo o ouro trazido pelo grupo e não leve suas peças douradas.',
  '104': 'Evite armas, itens e habilidades que causem dano à distância.',
  '110': 'Não roube, não tente danificar os livros e não perturbe os moradores. O Guardião e suas criaturas conjuradas são exceções.',
  '116': 'Evite Enganação, Furtividade e Ladinagem. Use ataques desarmados ou tipos de arma disponíveis no mosteiro. Magia por si só não impede o agrado.',
  '123': 'Cada personagem deve deixar um item mágico de pelo menos T$ 18.000 no portal de saída, na área 4. Itens dos relicários podem servir de oferenda.',
  '132': 'Libertar pelo menos um prisioneiro da outra tribo concede 1 ponto divino. Libertar os cativos das duas tribos concede 3.',
  '138': 'Não solte as gizzehi da área 3 e não machuque o ovo da fênix da área 4. O ovo pode ficar na masmorra.',
  '144': 'Não use a ação ajudar nem efeitos que beneficiem companheiros, incluindo os de área. Atacar um inimigo que luta contra um aliado é permitido.',
  '149': 'Evite cura por magia, poção ou item mágico. Descanso, cura mundana e os santuários são permitidos.',
  '156': 'Evite perícias originalmente ligadas à Inteligência e ações de concentração, como Furtividade, preparar ações e sustentar efeitos.',
  '162': 'Ao sair, cada jogador escolhe par ou ímpar e rola um dado. Acertar rende 1 ponto divino.',
  '168': 'Mantenha a palavra e ajude inocentes. Evite flanquear, atacar alvos indefesos ou em desvantagem, mentir, trapacear, roubar ou usar veneno. Confira também as habilidades e escolas de magia vetadas na página.',
  '175': 'Vencer o desafio basta para satisfazer a deusa. O prêmio por libertá-la está nas páginas 184–187 do PDF.',
};

export const divinePointRules = [
  'A regra geral concede 1 PD ao personagem que agradou à divindade. Se todos agradaram, cada um recebe 2. Se ninguém agradou, todo o saldo do grupo é zerado. Verifique as exceções de cada desafio.',
  'Ao conhecer o agrado e estar prestes a violá-lo, o jogador pode testar Sabedoria (CD 10) para receber um aviso do mestre.',
  'Cada uso custa 1 PD e vale dentro do Labirinto. Some Sabedoria (mínimo 1) a um teste de perícia, repita uma resistência, recupere PV iguais ao triplo do nível ou PM iguais à metade do nível, faça uma ação padrão ou de movimento adicional no seu turno ou use, por uma cena, um poder concedido de uma divindade já visitada.',
  'O livro usa quatro personagens como referência. Quando necessário, para três ou cinco, ajuste os valores do inimigo solitário em −2 ou +2, os PV em −20% ou +20% e o ND para tesouro em −1 ou +1. Em encontros múltiplos, ajuste o número de inimigos em 25% na mesma direção (p. 56 do PDF).',
];

export const warDecisions: Record<string, string> = {
  '30': 'A obtenção das cartas e a chance de ouvir Alyssa e Wortric são resultados independentes. Anote quem foi visto ou capturado e aplique as consequências de fuga e perseguição da p. 41.',
  '56': 'Se Klunc for vencido sem ferimentos graves, oferecer presunto pode torná-lo parceiro. Confira os efeitos posteriores sobre o grupo na p. 65.',
  '70': 'O tratamento inicial de Ayleth exige Cura CD 15. A urgência do antídoto orienta o tempo que o grupo pode gastar na investigação (p. 72–76).',
  '102': 'Registre separadamente a derrota de Wortric, a conclusão do ritual e o desabamento. O epílogo da p. 113 muda conforme o que o grupo conseguiu impedir.',
  '118': 'O interlúdio pode comportar jornadas próprias. A Trinca é opcional e cada uma de suas aventuras rende um nível quando concluída. Ajuste os marcos antes do retorno ao arco 2.',
  '156': 'Se o grupo perder tempo em Thanzar, pode chegar durante a cena 6. Ayleth já terá sido ferida e a batalha estará desfavorável. Resolva a defesa de Karst em paralelo e escolha uma das rotas de nível 13 no fim.',
  '166': 'Consulte o quadro da batalha e o epílogo antes de jogar. Se Espinha morreu no interlúdio, a conclusão em Norm prevê consequências próprias (p. 180).',
  '186': 'No quadro da p. 202, Hippiontar é uma batalha Grande. Eliezer Emmet tem Guerra +22 e Henrik Zuraw, +24 com os modificadores indicados. Ajuste esses valores conforme os resultados das cenas.',
  '208': 'Anote se o grupo destruiu o ARQUEMIS-A e como escapou da fábrica. Na p. 220, apresentar-se a Walfengarr antes do confronto traz atendimento, com início na posição de acampamento.',
  '226': 'No voto final, Gerland Focusys já está a favor. Convença pelo menos mais três conselheiros com Diplomacia contra Vontade +20. A atitude altera os testes, e um conselheiro hostil não pode ser persuadido. A informação trazida de Portsmouth rende T$ 15.000 por personagem, qualquer que seja o voto (p. 244).',
};

const valkariaNpcs: NpcInput[] = [
  ['Hennd Kalamar', 26, 'Sumo-sacerdote de Valkaria capturado pelos sszzaazitas. O resgate pode render a Lágrima e acesso à cidade planar.', 'Hennd Kalamar'],
  ['Shaldir', 50, 'Recebe os portadores da Lágrima na Antecâmara, explica os vitrais e o círculo planar. Não acompanha o grupo.'],
  ['Aaliyah', 39, 'Moreau do gato. Consulte sua rotina, preferências e benefícios de afinidade.'],
  ['Andris', 39, 'Qareen tranquilo ligado à pescaria e aos criadouros aquáticos.'],
  ['Artemisia', 39, 'Figura expansiva da mesa de jogos da taverna.'],
  ['Ashtad & Khordad', 40, 'Qareen que cuidam do Antiquário. Consulte os benefícios de aproximar-se das duas.'],
  ['Barossa', 40, 'Sulfure estudiosa que costuma consultar a seção de zoologia da biblioteca.'],
  ['Bragi', 41, 'Observador da taverna que carrega uma espada montante.'],
  ['Caliandre', 41, 'Aggelus de halo luminoso, sorridente e sociável.'],
  ['Eh’mmed', 41, 'Qareen de mantos escuros, pouco visto até pelos moradores locais.'],
  ['Frann', 42, 'Medusa inventora. Consulte as oportunidades de afinidade de sua ficha social.'],
  ['Harko', 42, 'Qareen ligado à oficina, também encontrado na taverna.'],
  ['Juno', 43, 'Minotauro musculoso de temperamento contemplativo.'],
  ['Kandor', 43, 'Aggelus artesão, reservado e atento aos detalhes.'],
  ['Lassance', 43, 'Figura do Bosque que protege a unicórnio Viridiane.'],
  ['Lyssara', 44, 'Aggelus madura. Consulte sua rotina e as retribuições por afinidade.'],
  ['Mahin', 44, 'Aggelus ruiva encontrada no balcão. A semelhança com Nima pode chamar atenção.'],
  ['Martin', 44, 'Ex-mercenário de Portsmouth que recebeu a tarefa de auxiliar os futuros libertadores.'],
  ['Myssia', 45, 'Aggelus de casaco branco e gravata azul. Consulte sua ficha social para conduzir a interação.'],
  ['Nahiri', 45, 'Qareen do ar com a Marca de Wynna. Sua origem é um mistério para ela mesma.'],
  ['Nerus', 45, 'Elfa-do-mar amistosa. Consulte os benefícios e as formas de ganhar afinidade.'],
  ['Nima', 46, 'Aggelus ruiva na taverna, parecida com Mahin.'],
  ['Nthanda', 46, 'Moradora associada a ervas e preparos alquímicos.'],
  ['Phylla', 47, 'Trabalhadora mais jovem da oficina, conhecida pelo ritmo acelerado.'],
  ['Punddin', 47, 'Moreau do coelho reconhecível por suas orelhas e pelo chapéu de chef.'],
  ['Rafiq', 47, 'Jovem aggelus de olhos dourados. Consulte as preferências e os benefícios de afinidade.'],
  ['Tanit', 48, 'Qareen de cabelos lilases. Use a ficha social para preparar seus encontros com o grupo.'],
  ['Teclis', 48, 'Escriba elfo tímido que se anima ao falar de magia.'],
  ['Tharuk', 48, 'Anão que já tentou se tornar Libertador. É dedicado ao trabalho e à filha.'],
  ['Tonhão', 49, 'Ogro associado à churrascaria, conhecido por carregar seus espetos favoritos.'],
  ['Viridiane', 49, 'Unicórnio tímida que permanece no Bosque sob a proteção de Lassance.'],
];

const guerraNpcs: NpcInput[] = [
  ['Barão Abelard', 12, 'Pai de Ayleth e senhor de Karst. Seu desaparecimento inicia o arco e o duelo em Karst muda a sucessão do feudo.'],
  ['Lady Ayleth Karst', 12, 'Dama guerreira que contrata o grupo. Prepare sua sucessão, a audiência com Shivara e seu papel na resistência de Svalas.'],
  ['Coronel Reggar Wortric', 12, 'Militar ligado à conspiração de Yudennach. Use as provas de Warton, o cerco a Karst e o ritual no Castelo do Leão para escalonar sua ameaça.', 'Coronel Reggar Wortric'],
  ['Lady Alyssa', 12, 'Arauta purista ligada a Reggar e aos Blasanov. Use a ficha da cena correspondente ao colocá-la em combate.', 'Lady Alyssa'],
  ['Shivara I', 12, 'Rainha-Imperatriz. A audiência e sua investigação ligam o arco de Karst à armadilha de Von Krauser.'],
  ['Hermann Von Krauser', 12, 'General Supremo e articulador da conspiração. Prepare a revelação na missão de Shivara e a ofensiva do Exército com uma Nação.'],
  ['Phryxos Filho de Goblin', 41, 'Conhece os caminhos usados no retorno de Warton. Confira também seu destino no interlúdio.'],
  ['Marquês Thibault', 59, 'Contato do Conselho que aproxima o grupo do torneio e da corte.'],
  ['Klunc', 65, 'Pode se tornar parceiro se o grupo o derrotar sem feri-lo gravemente e conquistar sua amizade.', 'Klunc'],
  ['Paollus', 73, 'Lidera a Companhia dos Irmãos. Negocia ajuda para Ayleth em troca da busca por membros desaparecidos.', 'Paollus'],
  ['Kasumi', 82, 'Mestra e aliada durante o confronto com o falso Clã da Lótus e a passagem do grupo pela capital.', 'Kasumi'],
  ['Nargom Mandíbula', 92, 'Capitão ligado à travessia e ao interlúdio marítimo. Registre sua relação com Capitão Espinha.', 'Nargom Mandíbula'],
  ['Sir Lothar Algherulff', 98, 'Registre sua recuperação após o ataque do gigante. Pode voltar a acompanhar os heróis no segundo arco.'],
  ['Juliallihanna', 104, 'Druida de Svalas ligada aos preparativos contra Wortric e à resistência da rainha.'],
  ['Salini Alan', 130, 'Mercador que entrega as missões da Trinca. Registre os acordos e a influência de seus negócios em Svalas.'],
  ['Capitão Espinha', 137, 'Comanda o Caronte. O resultado da missão marítima repercute na rota de Norm.', 'Capitão Espinha'],
  ['Cora', 143, 'Maga da corte que acompanha Shivara na missão que abre o segundo arco.'],
  ['Leon Jäger', 165, 'Comandante da Ordem do Leopardo Sangrento e figura decisiva na Batalha de Svalas.'],
  ['Lorde General Vikras Klinsmann', 183, 'Oficial ligado ao levante em Warton e à rota de Bielefeld.', 'Lorde General Vikras Klinsmann'],
  ['Eliezer Emmet', 202, 'General aliado na batalha de Hippiontar. Consulte a ficha de exército e os modificadores do confronto.'],
  ['Coronel Henrik Zuraw', 207, 'General inimigo em Hippiontar. Registre os modificadores, a posição e as tropas puristas.', 'Coronel Henrik Zuraw'],
  ['Koldarim Ironhide', 220, 'Figura do epílogo da retomada da capital de Zakharov.'],
  ['Rei Walfengarr', 220, 'Monarca que recebe o grupo após a batalha de Zakharin.'],
  ['Mydrede Dur-Vergiht', 244, 'Anuncia o resultado da deliberação do Conselho de Wynlla.'],
  ['Gerland Focusys', 244, 'Conselheiro de Wynlla já disposto a entrar na guerra no momento do voto final.'],
];

type ModelDefinition = {
  id: string; name: string; book: string; sourceFile: string; lastPage: number; description: string;
  chapters: CampaignChapter[]; npcs: NpcInput[]; notes: string[]; library: CampaignDocument[];
  adventure: CampaignAdventure;
};

const valkariaFile = 'T20-Libertacao-de-Valkaria-t8bl7r.pdf';
const guerraFile = '- Guerra Artoniana.pdf';

function references(sourceFile: string, kind: CampaignDocument['kind'], entries: [string, number, number?][]): CampaignDocument[] {
  return entries.map(([name, first, last]) => ({
    id: `${sourceFile}:${kind}:${first}`, name, file: '', kind, sourceFile, pages: [first, last],
  }));
}

export const campaignModels: ModelDefinition[] = [
  {
    id: 'libertacao-de-valkaria', name: 'Libertação de Valkaria', book: 'Libertação de Valkaria', sourceFile: valkariaFile,
    lastPage: 198, description: 'Jornada Heroica do 1º ao 20º nível. Resgate Hennd Kalamar, prepare-se em Candeh’ssa e vença os vinte desafios para libertar a deusa.',
    chapters: valkariaChapters, npcs: valkariaNpcs,
    adventure: {
      hook: 'Um acólito ferido procura aventureiros na capital. O sumo-sacerdote Hennd Kalamar desapareceu e o resgate pode revelar como chegar à cidade planar que guarda a entrada do Labirinto.',
      scenes: 'Prólogo e resgate → Candeh’ssa e Antecâmara → vinte desafios na ordem do Labirinto → libertação e prêmios.',
      travel: 'Acompanhe o acesso com a Lágrima de Valkaria, os retornos entre masmorras e a reabertura do portal. Use as fichas de locais de Candeh’ssa nas pausas entre incursões.',
      consequences: 'Registre os marcos de nível, afinidades de Candeh’ssa, pontos divinos, tesouros e a escolha de recompensas dos Libertadores.',
    },
    notes: [
      'Prólogo — O grupo resgatou Hennd? Quem ficou com a Lágrima? Quais contatos já conhecem em Candeh’ssa?',
      'Candeh’ssa — Anote a afinidade de cada personagem com os moradores e os benefícios já liberados (PDF, p. 39–49).',
      'Labirinto — Anote desafio vencido, nível atual, pontos divinos por personagem, tesouros e o momento em que o próximo portal poderá ser usado (p. 50–56).',
      'Desfecho — Registre a libertação, as escolhas de recompensa, admissões em distinções e o destino dos aliados (p. 184–195).',
    ],
    library: references(valkariaFile, 'material', [
      ['Contexto histórico, deuses e capital', 14, 21], ['Guia de Candeh’ssa e afinidades', 28, 51],
      ['Regras do Labirinto e Pontos Divinos', 52, 56], ['Prêmios dos Libertadores', 184, 187],
      ['Distinções e Escolhido dos Deuses', 188, 195], ['Criaturas por ND', 196, 197],
    ]),
  },
  {
    id: 'guerra-artoniana', name: 'Guerra Artoniana', book: 'Guerra Artoniana', sourceFile: guerraFile, lastPage: 268,
    description: 'De Karst ao Conselho de Wynlla. Este volume contém as aventuras dos níveis 1–14, incluindo a Trinca e três rotas alternativas no 13º nível.',
    chapters: guerraChapters, npcs: guerraNpcs,
    adventure: {
      hook: 'Lady Ayleth contrata o grupo para encontrar o Barão Abelard. O desaparecimento de seu pai é a primeira pista de uma conspiração que ameaça o Reinado.',
      scenes: 'Arco 1: resgate, infiltração, queda de Karst, capital, retorno e Castelo do Leão. Interlúdio: reconstrução e Trinca. Arco 2: Shivara, defesa de Svalas, rota do nível 13 e voto de Wynlla.',
      travel: 'Confira as rotas entre Karst, Warton, Valkaria e Villent. Registre as viagens marítimas no interlúdio e, depois de Svalas, escolha uma rota entre Bielefeld, Namalkah e Zakharov.',
      consequences: 'Guarde as provas de Warton, o desfecho do ritual de Wortric, o estado de Svalas e o voto de Wynlla. Use os apêndices para administrar domínios e batalhas.',
    },
    notes: [
      'Sessão zero — Combine o tom da guerra, temas sensíveis, vínculo do grupo e motivações para ajudar Karst (p. 4–7).',
      'Warton e Karst — Registre as provas obtidas, o resultado do cerco e o capitão escolhido na fuga.',
      'Castelo do Leão — Registre o destino de Wortric, se o ritual foi interrompido e como isso afetou Svalas e sua população.',
      'Interlúdio — Anote a reconstrução, o destino de aliados, os negócios com Salini e o resultado do confronto com Capitão Espinha.',
      'Guerra — Registre a situação de Shivara, o resultado em Svalas e a rota escolhida no nível 13. As rotas de Norm, Hippiontar e Zakharin são alternativas.',
      'Wynlla — Anote o resultado da votação e a posição do reino ao final do volume. Para domínios e batalhas, use os apêndices nas p. 248–267.',
    ],
    library: references(guerraFile, 'material', [
      ['Sessão zero e guia dos reinos', 4, 14], ['Svalas e jornadas paralelas', 118, 129],
      ['Navios e aventuras em alto-mar', 133, 134], ['Apêndice A · Domínios', 248, 261],
      ['Apêndice B · Batalhas', 262, 267],
      ['Locais · Karst', 20], ['Locais · Warton', 34], ['Locais · Porto Oculto', 54],
      ['Locais · Ruas de Valkaria', 58], ['Locais · Nitamu-ra', 77], ['Locais · Villent', 94],
      ['Locais · Thanzar', 153], ['Locais · Aramur', 170], ['Locais · Palthar', 192],
      ['Locais · Hippiontar', 194], ['Locais · Zakharin', 214], ['Locais · Sophand', 228, 231],
    ]),
  },
];

export function instantiateCampaignModel(model: ModelDefinition, id: string): Campaign {
  const creatures = bestiary.filter(creature => creature.references?.some(reference => reference.book === model.book));
  const npcs: CampaignNpc[] = model.npcs.map(([name, page, description, creatureName]) => {
    const creature = creatureName ? creatures.find(item => item.name.toLocaleLowerCase('pt-BR') === creatureName.toLocaleLowerCase('pt-BR')) : undefined;
    return { id: `npc-${name}`, name, description, creature, pages: [page], sourceFile: model.sourceFile };
  });
  const maps = references(model.sourceFile, 'map', model.chapters.flatMap(chapter =>
    chapter.map ? [[chapter.name, chapter.map] as [string, number]] : []));
  return {
    ...createCampaign({ id, name: model.name, detail: '', description: model.description }),
    modelId: model.id, monsters: creatures, npcs, completedChapters: [], adventure: { ...model.adventure },
    notes: model.notes.map((text, index) => ({ id: `model-note-${index}`, text })),
    documents: [...references(model.sourceFile, 'book', [[model.name, 1, model.lastPage]]), ...maps, ...model.library],
  };
}
