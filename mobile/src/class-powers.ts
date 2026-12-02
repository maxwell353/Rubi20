// Livro Básico — Jogo do Ano e Heróis de Arton v1.1.
type ClassPower = { name: string; description: string; prerequisites?: string };

import { fradePowers } from './frade';

export const classPowers: Record<string, { base: ClassPower[]; heroes: ClassPower[]; gods?: ClassPower[] }> = {
  Frade: { base: [], heroes: [], gods: fradePowers },
  "Arcanista": {
    base: [
      {
        name: "Arcano de Batalha",
        description: "Quando lança uma magia, você soma seu atributo-chave na rolagem de dano.",
      },
      {
        name: "Aumento de Atributo",
        description: "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
      },
      {
        name: "Caldeirão do Bruxo",
        description: "Você pode criar poções, como se tivesse o poder geral Preparar Poção. Se tiver ambos, pode criar poções de até 5º círculo.",
        prerequisites: "Bruxo, treinado em Ofício (alquimista).",
      },
      {
        name: "Conhecimento Mágico",
        description: "Você aprende duas magias de qualquer círculo que possa lançar. Você pode escolher este poder quantas vezes quiser.",
      },
      {
        name: "Contramágica Aprimorada",
        description: "Uma vez por rodada, você pode fazer uma contramágica como uma reação (veja a página 173).",
        prerequisites: "Dissipar Magia.",
      },
      {
        name: "Envolto em Mistério",
        description: "Sua aparência e postura assombrosas o permitem manipular e assustar pessoas ignorantes ou supersticiosas. O mestre define o que exatamente você pode fazer e quem se encaixa nessa descrição. Como regra geral, você recebe +5 em Enganação e Intimidação contra pessoas não treinadas em Conhecimento ou Misticismo.",
      },
      {
        name: "Escriba Arcano",
        description: "Você pode aprender magias copiando os textos de pergaminhos e grimórios de outros magos. Aprender uma magia dessa forma exige um dia de trabalho e T$ 250 em matérias-primas por PM necessário para lançar a magia. Assim, aprender uma magia de 3º círculo (6 PM) exige 6 dias de trabalho e o gasto de T$ 1.500.",
        prerequisites: "Mago, treinado em Ofício (escriba).",
      },
      {
        name: "Especialista em Escola",
        description: "Escolha uma escola de magia. A CD para resistir a suas magias dessa escola aumenta em +2.",
        prerequisites: "Bruxo ou Mago.",
      },
      {
        name: "Familiar",
        description: "Você possui um animal de estimação mágico. Veja o quadro para detalhes.",
      },
      {
        name: "Fluxo de Mana",
        description: "Você pode manter dois efeitos sustentados ativos simultaneamente com apenas uma ação livre, pagando o custo de cada efeito separadamente.",
        prerequisites: "10º nível de arcanista.",
      },
      {
        name: "Foco Vital",
        description: "Se você estiver segurando seu foco e sofrer dano que o levaria a 0 PV ou menos, você fica com 1 PV e o foco perde PV igual ao valor excedente ou até ser destruído (se o foco for destruído, você sofre o dano excedente).",
        prerequisites: "Bruxo.",
      },
      {
        name: "Fortalecimento Arcano",
        description: "A CD para resistir a suas magias aumenta em +1. Se você puder lançar magias de 4º círculo, em vez disso ela aumenta em +2.",
        prerequisites: "5º nível de arcanista.",
      },
      {
        name: "Herança Aprimorada",
        description: "Você recebe a herança aprimorada de sua linhagem sobrenatural.",
        prerequisites: "Feiticeiro, 6º nível de arcanista.",
      },
      {
        name: "Herança Superior",
        description: "Você recebe a herança superior de sua linhagem sobrenatural.",
        prerequisites: "Herança Aprimorada, 11º nível de arcanista.",
      },
      {
        name: "Magia Pungente",
        description: "Quando lança uma magia, você pode pagar 1 PM para aumentar em +2 a CD para resistir a ela.",
      },
      {
        name: "Mestre em Escola",
        description: "Escolha uma escola de magia. O custo para lançar magias dessa escola diminui em –1 PM.",
        prerequisites: "Especialista em Escola com a escola escolhida, 8º nível de arcanista.",
      },
      {
        name: "Poder Mágico",
        description: "Você recebe +1 ponto de mana por nível de arcanista. Quando sobe de nível, os PM que recebe por este poder aumentam de acordo. Por exemplo, se escolher este poder no 4º nível, recebe 4 PM. Quando subir para o 5º nível, recebe +1 PM e assim por diante.",
      },
      {
        name: "Raio Arcano",
        description: "Você pode gastar uma ação padrão para causar 1d8 pontos de dano de essência num alvo em alcance curto. Esse dano aumenta em +1d8 para cada círculo de magia acima do 1º que você puder lançar. O alvo pode fazer um teste de Reflexos (CD atributo-chave) para reduzir o dano à metade. O raio arcano conta como uma magia para efeitos de habilidades e itens que beneficiem suas magias.",
      },
      {
        name: "Raio Elemental",
        description: "Quando usa Raio Arcano, você pode pagar 1 PM para que ele cause dano de ácido, eletricidade, fogo, frio ou trevas, a sua escolha. Se o alvo falhar no teste de Reflexos, sofre uma condição, de acordo com o tipo de dano (veja a descrição das condições na página 394). Ácido: vulnerável por 1 rodada. Eletricidade: ofuscado por 1 rodada. Fogo: fica em chamas. Frio: lento por 1 rodada. Trevas: não pode curar PV por 1 rodada.",
        prerequisites: "Raio Arcano.",
      },
      {
        name: "Raio Poderoso",
        description: "Os dados de dano do seu Raio Arcano aumentam para d12 e o alcance dele aumenta para médio.",
        prerequisites: "Raio Arcano.",
      },
      {
        name: "Tinta do Mago",
        description: "Você pode criar pergaminhos, como se tivesse o poder Escrever Pergaminho. Se tiver ambos, seu custo para criar pergaminhos é reduzido à metade.",
        prerequisites: "Mago, treinado em Ofício (escriba).",
      },
    ],
    heroes: [
      {
        name: "Agrilhoar os Caídos",
        description: "Quando uma de suas magias de necromancia reduz os PV de um inimigo vivo a 0 ou menos, você pode aprisionar uma parte de seu espírito, que então fica flutuando ao seu redor. Para cada espírito, você recebe +2 na Defesa e em testes de resistência. Quando lança uma magia de dano, você pode libertar um espírito para causar +2d6 pontos de dano de trevas. Você pode acumular um máximo de espíritos simultâneos igual ao seu atributo-chave e eles permanecem ao seu redor até serem libertados ou até o fim do dia.",
        prerequisites: "3º nível de arcanista.",
      },
      {
        name: "Alquimia Arcana",
        description: "A CD para resistir aos preparados alquímicos e poções que você usa aumenta em +1 para cada círculo de magia a que você tiver acesso.",
        prerequisites: "treinado em Ofício (alquimista).",
      },
      {
        name: "Apoteose Celestial",
        description: "Sua conexão com o divino se torna ainda mais profunda, às custas de uma fração de sua mortalidade. Você recebe +1 em Sabedoria e aprende uma magia divina de cada círculo a que tenha acesso. Entretanto, sua Constituição diminui em –1.",
        prerequisites: "Herança Superior (linhagem celestial), 17º nível de arcanista.",
      },
      {
        name: "Apoteose Dracônica",
        description: "A influência de sua magia dracônica se torna cada vez mais evidente, tornando-o mais e mais próximo dos dragões. As magias do seu elemento escolhido causam +1 ponto de dano por dado e, contra criaturas imunes a esse elemento, ainda causam metade do dano. Contudo, você não pode mais lançar magias do tipo oposto ao seu elemento escolhido (fogo para frio e ácido para eletricidade).",
        prerequisites: "Herança Superior (linhagem dracônica), 17º nível de arcanista.",
      },
      {
        name: "Apoteose Feérica",
        description: "Sua natureza feérica se acentua, mas isso o afasta do mundo dos mortais. Sempre que um ou mais inimigos falharem em um teste de Vontade contra uma de suas magias, você recebe 1 PM temporário cumulativo que dura até o fim da cena. Se a magia é de encantamento ou ilusão, em vez disso você recebe 2 PM temporários. Em ambos os casos, o ganho é limitado pelo total de PM gasto na magia. Contudo, você não pode mais lançar magias de convocação e necromancia.",
        prerequisites: "Herança Superior (linhagem feérica), 17º nível de arcanista.",
      },
      {
        name: "Apoteose Rubra",
        description: "Você acolheu a corrupção rubra em seu ser — uma escolha que pode ser percebida por todos ao redor. Escolha uma magia que cause dano de cada círculo a que tem acesso. O tipo de dano dessas magias muda para psíquico. Além disso, quando lança uma magia de dano psíquico, você soma seu total de poderes da Tormenta na rolagem de dano. Este poder conta como um poder da Tormenta (exceto para perda de Carisma).",
        prerequisites: "Herança Superior (linhagem rubra), 17º nível de arcanista.",
      },
      {
        name: "Arcanista de Linha de Frente",
        description: "Quando você lança uma magia, criaturas adjacentes sofrem –2 em seus testes de resistência contra ela e, se ela causar dano, causa um dado extra do mesmo tipo.",
      },
      {
        name: "Asas de Sapo",
        description: "Você pode empunhar dois catalisadores diferentes em uma mão ao mesmo tempo e, quando lança uma magia, pode gastar ambos para aplicar seus efeitos.",
        prerequisites: "treinado em Ofício (alquimista).",
      },
      {
        name: "Contingência Arcana",
        description: "Quando lança Runa de Proteção com o aprimoramento que muda o alvo para “você”, você pode substituir o componente material da magia por uma penalidade em PM igual ao círculo da magia inscrita na runa.",
        prerequisites: "Runa de Proteção.",
      },
      {
        name: "Contramágica Superior",
        description: "Quando anula uma magia com uma contramágica, você recebe uma quantidade de PM temporários igual ao círculo da magia anulada (limitada pelos PM que gastou para anular).",
        prerequisites: "Contramágica Aprimorada, 9º nível de arcanista.",
      },
      {
        name: "Especialista em Invocações",
        description: "Você soma seu atributo-chave na Defesa de suas criaturas conjuradas por habilidades mágicas (incluindo capangas) e a ação necessária para comandá-las diminui em um passo (de padrão para movimento e de movimento para livre). Contudo, cada comando só pode ser executado uma vez por rodada.",
      },
      {
        name: "Familiar Aprimorado",
        description: "Seu familiar pode falar e passa a fornecer um segundo benefício, escolhido entre os tipos comuns de familiares (Tormenta20, p. 38).",
        prerequisites: "Familiar, 5º nível de arcanista.",
      },
      {
        name: "Ingrediente Especial",
        description: "Quando usa uma poção, você pode usar um catalisador e aplicar seus efeitos a ela.",
        prerequisites: "Caldeirão do Bruxo, 5º nível de arcanista.",
      },
      {
        name: "Magia Performática",
        description: "Quando lança uma magia diante de uma ou mais criaturas inteligentes (Int –3 ou mais), você pode fazer um teste de Atuação (CD 20 + custo em PM da magia) para lançá-la de forma impressionante. Se você passar, a CD da magia aumenta em +1. Esse bônus aumenta em +1 para cada 10 pontos pelos quais o teste passar da CD. Se falhar, a magia não funciona.",
        prerequisites: "Car 1, treinado em Atuação.",
      },
      {
        name: "Memória Súbita",
        description: "Escolha uma de suas magias que não esteja memorizada. Você pode gastar uma ação de movimento para memorizar essa magia até o fim da cena. Se fizer isso, uma de suas outras magias memorizadas, a sua escolha, deixa de estar memorizada.",
        prerequisites: "Mago.",
      },
      {
        name: "O Próprio Sangue",
        description: "Se você aprender novamente como feiticeiro uma magia que já possa lançar por uma habilidade qualquer (como uma habilidade de raça ou um poder concedido), a CD para resistir a ela aumenta em +2.",
        prerequisites: "Feiticeiro.",
      },
      {
        name: "Raio Dividido",
        description: "Você pode usar Raio Arcano como uma ação completa, em vez de padrão. Se fizer isso, ele afeta um número de alvos igual ao seu atributo-chave.",
        prerequisites: "Raio Arcano, 5º nível de arcanista.",
      },
      {
        name: "Sifão de Mana",
        description: "Quando você lança uma magia e pelo menos um inimigo falha no teste de resistência contra ela, você recupera uma quantidade de pontos de mana igual ao círculo da magia (limitada pelo total de PM gastos nela).",
        prerequisites: "17º nível de arcanista.",
      },
      {
        name: "Trama Célere",
        description: "Uma vez por rodada, quando usa uma ação padrão para lançar uma magia, você pode gastar 2 PM para fazer uma conjuração dupla. Isso permite que você lance uma segunda magia de 1º círculo como ação livre, pagando seu custo em PM como normal.",
        prerequisites: "9º nível de arcanista.",
      },
      {
        name: "Transliteração Impossível",
        description: "Quando usa um pergaminho de uma magia que conheça, você recebe +2 PM para gastar em aprimoramentos e a magia não pode ser anulada por contramágica.",
        prerequisites: "Escriba Arcano.",
      },
    ],
  },
  "Bárbaro": {
    base: [
      {
        name: "Alma de Bronze",
        description: "Quando entra em fúria, você recebe uma quantidade de pontos de vida temporários igual a seu nível + sua Força.",
      },
      {
        name: "Aumento de Atributo",
        description: "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
      },
      {
        name: "Brado Assustador",
        description: "Você pode gastar uma ação de movimento e 1 PM para soltar um berro feroz. Todos os inimigos em alcance curto ficam vulneráveis até o fim da cena.",
        prerequisites: "treinado em Intimidação. Medo.",
      },
      {
        name: "Crítico Brutal",
        description: "Seu multiplicador de crítico com armas corpo a corpo e de arremesso aumenta em +1. Por exemplo, seu multiplicador com um machado de batalha (normalmente x3) será x4.",
        prerequisites: "6º nível de bárbaro.",
      },
      {
        name: "Destruidor",
        description: "Quando causa dano com uma arma corpo a corpo de duas mãos, você pode rolar novamente qualquer resultado 1 ou 2 das rolagens de dano da arma.",
        prerequisites: "For 1.",
      },
      {
        name: "Espírito Inquebrável",
        description: "Em fúria, você continua consciente mesmo a 0 PV ou menos. Ainda morre se os PV negativos chegarem à metade de seus PV máximos.",
        prerequisites: "Alma de Bronze.",
      },
      {
        name: "Esquiva Sobrenatural",
        description: "Seus instintos são tão apurados que você consegue reagir ao perigo antes que seus sentidos o percebam. Você nunca fica surpreendido.",
      },
      {
        name: "Força Indomável",
        description: "Você pode gastar 1 PM para somar seu nível em um teste de Força ou Atletismo. Você pode usar esta habilidade depois de rolar o dado, mas deve usá-la antes de o mestre dizer se você passou ou não.",
      },
      {
        name: "Frenesi",
        description: "Uma vez por rodada, se estiver em fúria e usar a ação agredir para fazer um ataque corpo a corpo ou com uma arma de arremesso, você pode gastar 2 PM para fazer um ataque adicional.",
      },
      {
        name: "Fúria da Savana",
        description: "Seu deslocamento aumenta em +3m. Quando usa Fúria, você aplica o bônus em ataque e dano também a armas de arremesso.",
      },
      {
        name: "Fúria Raivosa",
        description: "Se sua Fúria for terminar por você não ter atacado nem sido alvo de um efeito hostil, você pode pagar 1 PM para continuar em fúria nesta rodada. Se você atacar ou for atacado na rodada seguinte, sua fúria continua normalmente.",
      },
      {
        name: "Golpe Poderoso",
        description: "Ao acertar um ataque corpo a corpo ou com uma arma de arremesso, você pode gastar 1 PM para causar um dado extra de dano do mesmo tipo (por exemplo, com um montante, causa +1d6, para um dano total de 3d6; com um machado de guerra, causa +1d12, para um dano total de 2d12).",
      },
      {
        name: "Ímpeto",
        description: "Você pode gastar 1 PM para aumentar seu deslocamento em +6m por uma rodada.",
      },
      {
        name: "Investida Imprudente",
        description: "Quando faz uma investida, você pode aumentar sua penalidade na Defesa pela investida para –5 para receber um bônus de +1d12 na rolagem de dano deste ataque.",
      },
      {
        name: "Pele de Aço",
        description: "O bônus de Pele de Ferro aumenta para +8.",
        prerequisites: "Pele de Ferro, 8º nível de bárbaro.",
      },
      {
        name: "Pele de Ferro",
        description: "Você recebe +4 na Defesa, mas apenas se não estiver usando armadura pesada.",
      },
      {
        name: "Sangue dos Inimigos",
        description: "Enquanto está em fúria, quando faz um acerto crítico ou reduz um inimigo a 0 PV, você recebe um bônus cumulativo de +1 em testes de ataque e rolagens de dano, limitado pelo seu nível, até o fim da cena.",
      },
      {
        name: "Superstição",
        description: "Você odeia magia, o que faz com que seja mais resistente a ela. Você recebe resistência a magia +5.",
      },
      {
        name: "Totem Espiritual",
        description: "Você soma sua Sabedoria no seu total de pontos de mana. Escolha um animal totêmico (veja o quadro ao lado). Você aprende e pode lançar uma magia definida pelo animal escolhido (atributo-chave Sabedoria) e pode lançá-la mesmo em fúria.",
        prerequisites: "Sab 1, 4º nível de bárbaro.",
      },
      {
        name: "Vigor Primal",
        description: "Você pode gastar uma ação de movimento e uma quantidade de PM limitada por sua Constituição. Para cada PM que gastar, você recupera 1d12 pontos de vida.",
      },
    ],
    heroes: [
      {
        name: "Alma Inabalável",
        description: "Quando faz um teste de resistência, você pode gastar 1 PM para substituir a perícia normal por Intimidação. Se você passar no teste e a fonte do efeito for uma criatura, ela fica abalada por 1d4 rodadas (Vontade CD igual ao resultado do teste de Intimidação evita).",
        prerequisites: "treinado em Intimidação.",
      },
      {
        name: "Ampliar Brado",
        description: "O alcance de seus brados aumenta para médio e a CD para resistir a eles aumenta em +2.",
      },
      {
        name: "Arremesso Violento",
        description: "Enquanto você está em fúria, o dano e o alcance de suas armas de arremesso aumenta em um passo (de curto para médio e de médio para longo) e a penalidade em ataques que você sofre por arremessar armas sem alcance diminui para –2.",
        prerequisites: "Fúria da Savana.",
      },
      {
        name: "Beberrão Selvagem",
        description: "Você pode gastar uma ação de movimento para ingerir um preparado alquímico que cause dano e tenha uma criatura como alvo. Se fizer isso, armazena o equivalente a 3 cargas do preparado em sua boca.",
      },
      {
        name: "Brado: Assombroso",
        description: "Você pode gastar uma quantidade de PM limitada pela sua Constituição. Para cada PM que gastar, você causa 1d6 pontos de dano psíquico em todos os inimigos no alcance do brado (Von CD Con reduz à metade). Medo.",
        prerequisites: "Brado Assustador.",
      },
      {
        name: "Brado: Retardante",
        description: "Você dá um berro que faz seus inimigos hesitarem. Criaturas a sua escolha no alcance do brado ficam lentas por 1 rodada. Medo.",
      },
      {
        name: "Brado: Sísmico",
        description: "Você emite um brado que faz o chão tremer. Criaturas no alcance do brado ficam vulneráveis por 1d4 rodadas e caídas (Fort CD For reduz para vulneráveis por 1 rodada). Criaturas que já estavam vulneráveis, inclusive por este efeito, ficam desprevenidas pelo mesmo tempo.",
        prerequisites: "outro poder de brado.",
      },
      {
        name: "Brado Vitorioso",
        description: "Quando faz um acerto crítico ou reduz um inimigo a 0 ou menos PV enquanto está em fúria, você pode usar um dos seus poderes de brado como ação livre.",
        prerequisites: "Brado Assustador, Sangue dos Inimigos.",
      },
      {
        name: "Enigma do Aço",
        description: "Após tantas lutas e matanças, você descobriu que a verdadeira força não reside na arma, mas na mão de quem a empunha. Se estiver empunhando uma arma mundana, você recebe +5 em testes de ataque e causa dois dados extras de dano do mesmo tipo.",
        prerequisites: "17º nível de bárbaro.",
      },
      {
        name: "Espiritualista",
        description: "Você recebe +1 PM a cada nível ímpar. Além disso, aprende e pode lançar uma magia adicional definida pelo seu animal totêmico (atributo-chave Sabedoria) e pode lançá-la e sustentá-la mesmo em fúria. As magias são: Coruja (Augúrio), Corvo (Voz Divina), Falcão (Mapear), Grifo (Físico Divino), Lobo (Localização), Raposa (Camuflagem Ilusória), Tartaruga (Vestimenta da Fé), Urso (Soco de Arsenal).",
        prerequisites: "Sab 2, Totem Espiritual, 6º nível de bárbaro.",
      },
      {
        name: "Fúria Bestial",
        description: "Enquanto você está em fúria, o dano das suas armas naturais aumenta em dois passos e o multiplicador de crítico delas aumenta em +1.",
      },
      {
        name: "Fúria Elemental",
        description: "Escolha um elemento entre ácido, eletricidade, fogo ou frio. Uma vez feita, essa escolha não pode ser mudada. Enquanto está em fúria e faz um ataque em que aplique seus benefícios, você causa +1d12 pontos de dano do tipo escolhido.",
        prerequisites: "Totem Espiritual, 11º nível de bárbaro.",
      },
      {
        name: "Impiedoso",
        description: "Você recebe +2 em testes de ataque, rolagens de dano e na CD de suas habilidades contra criaturas vulneráveis.",
      },
      {
        name: "Invocar os Ancestrais",
        description: "Você pode gastar uma ação completa e 2 PM para invocar 1d4+1 ancestrais capangas em espaços desocupados em alcance curto. Eles têm Defesa igual à sua, 1 PV, são incorpóreos e falham automaticamente em qualquer teste de resistência ou oposto. Você pode gastar uma ação de movimento para fazê-los se mover (deslocamento 9m). Cada ancestral fornece um bônus cumulativo de +2 em rolagens de dano a um personagem adjacente e, uma vez por rodada, quando faz a ação agredir, você pode gastar um ancestral pra fazer um ataque adicional.",
        prerequisites: "Totem Espiritual, 11º nível de bárbaro.",
      },
      {
        name: "Manifestar Totem",
        description: "Escolha um tipo de parceiro entre assassino, atirador, combatente, fortão, guardião, perseguidor ou montaria. Uma vez feita, essa escolha não pode ser mudada. Você pode gastar 3 PM e uma ação de movimento para invocar uma manifestação espiritual de seu animal totêmico até o fim da cena. Ele é um parceiro veterano do tipo escolhido.",
        prerequisites: "Totem Espiritual, 7º nível de bárbaro.",
      },
      {
        name: "Recuperação Gutural",
        description: "Quando usa um brado enquanto está em fúria, você recebe uma quantidade de PV temporários igual à metade do seu nível + sua Força.",
        prerequisites: "Alma de Bronze, um poder de brado.",
      },
      {
        name: "Regeneração Sobrenatural",
        description: "Enquanto está em fúria e com menos da metade de seus PV máximos, você tem Cura Acelerada 5.",
        prerequisites: "Con 5, Vigor Primal, 5º nível de bárbaro.",
      },
      {
        name: "Revide",
        description: "Uma vez por rodada, quando sofre dano de um ataque corpo a corpo enquanto está em fúria, você pode gastar 2 PM para fazer um ataque corpo a corpo contra a criatura que o atacou, desde que ela esteja em seu alcance.",
        prerequisites: "Frenesi, 11º nível de bárbaro.",
      },
      {
        name: "Rigidez Selvagem",
        description: "Enquanto está em fúria, você soma o bônus da fúria na Defesa, em Fortitude e em RD.",
      },
      {
        name: "Sede Sanguinária",
        description: "Enquanto está em fúria, quando faz um acerto crítico ou reduz um inimigo a 0 PV ou menos, você recupera 10 PV e 2 PM.",
        prerequisites: "Sangue dos Inimigos, 5º nível de bárbaro.",
      },
    ],
  },
  "Bardo": {
    base: [
      {
        name: "Arte Mágica",
        description: "Enquanto você estiver sob efeito de sua Inspiração, a CD para resistir a suas habilidades de bardo aumenta em +2.",
      },
      {
        name: "Aumentar Repertório",
        description: "Você aprende duas magias de qualquer círculo que possa lançar. Elas devem pertencer às escolas que você sabe usar, mas podem ser arcanas ou divinas. Você pode escolher este poder quantas vezes quiser.",
      },
      {
        name: "Aumento de Atributo",
        description: "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
      },
      {
        name: "Dança das Lâminas",
        description: "Quando você lança uma magia com execução de uma ação padrão, pode gastar 1 PM para fazer um ataque corpo a corpo como uma ação livre.",
        prerequisites: "Esgrima Mágica, 10º nível de bardo.",
      },
      {
        name: "Esgrima Mágica",
        description: "Sua arte mescla esgrima e magia, transformando dança em golpes. Se estiver sob efeito de Inspiração, você pode substituir testes de Luta por testes de Atuação, mas apenas para ataques com armas corpo a corpo leves ou de uma mão.",
      },
      {
        name: "Estrelato",
        description: "Suas apresentações o tornaram famoso, fazendo com que você seja reconhecido e bem tratado por aqueles que apreciam a arte. Por outro lado, pode ser difícil passar despercebido, especialmente em grandes cidades. Quando usa Atuação para impressionar uma plateia, o bônus recebido em perícias baseadas em Carisma aumenta para +5.",
        prerequisites: "6º nível de bardo.",
      },
      {
        name: "Fascinar em Massa",
        description: "Quando usa Música: Balada Fascinante, você pode gastar +2 PM. Se fizer isso, afeta todas as criaturas a sua escolha no alcance da música (você faz um único teste de Atuação, oposto pelo teste de Vontade de cada criatura).",
        prerequisites: "Música: Balada Fascinante.",
      },
      {
        name: "Melodia Restauradora",
        description: "Quando você usa Música: Melodia Curativa, pode gastar +2 PM. Se fizer isso, escolha uma das condições a seguir: abalado, alquebrado, apavorado, atordoado, cego, confuso, enfeitiçado, esmorecido, exausto, fatigado, frustrado, pasmo ou surdo. Você remove a condição escolhida das criaturas afetadas pela música.",
        prerequisites: "Música: Melodia Curativa.",
      },
      {
        name: "Mestre dos Sussurros",
        description: "Você é dissimulado, atento para rumores e ótimo em espalhar fofocas. Quando faz um teste de Investigação para interrogar ou um teste de Enganação para intriga, você rola dois dados e usa o melhor resultado. Além disso, pode fazer esses testes em ambientes sociais (taverna, festival, corte...) sem custo e em apenas uma hora (em vez de um dia).",
        prerequisites: "Car 1, treinado em Enganação e Investigação.",
      },
      {
        name: "Paródia",
        description: "Uma vez por rodada, quando vê outra criatura lançando uma magia em alcance médio, você pode pagar 1 PM e fazer um teste de Atuação (CD 15 + custo em PM da magia). Se passar, até o final de seu próximo turno você pode lançar essa magia.",
      },
      {
        name: "Prestidigitação",
        description: "Quando faz uma ação padrão, você pode aproveitar seus gestos para lançar uma magia com execução de ação completa ou menor. Faça um teste de Atuação (CD 15 + custo em PM da magia). Se passar, você lança a magia como uma ação livre. Se falhar, a magia não funciona, mas você gasta os PM mesmo assim. Outros personagens só percebem que você lançou uma magia com um teste de Misticismo (CD 20).",
        prerequisites: "6º nível de bardo.",
      },
      {
        name: "Golpe Mágico",
        description: "Enquanto estiver sob efeito de Inspiração, sempre que você acertar um ataque corpo a corpo em um inimigo, recebe 2 PM temporários cumulativos. Você pode ganhar um máximo de PM temporários por cena igual ao seu nível. Esses pontos temporários desaparecem no final da cena.",
        prerequisites: "Esgrima Mágica.",
      },
      {
        name: "Inspiração Marcial",
        description: "Quando você usa Inspiração, você e seus aliados aplicam o bônus recebido em rolagens de dano (além de testes de perícia).",
      },
      {
        name: "Lendas e Histórias",
        description: "Você é um arquivo vivo de relatos, canções e folclore. Além de outros benefícios a critério do mestre, pode gastar 1 PM para rolar novamente um teste recém realizado de Conhecimento, Misticismo, Nobreza ou Religião para informação, identificar criaturas ou identificar itens mágicos.",
        prerequisites: "Int 1.",
      },
      {
        name: "Manipular",
        description: "Você pode gastar 1 PM para fazer uma criatura fascinada por você ficar enfeitiçada até o fim da cena (Von CD Car anula). Se a criatura passar, fica imune a este efeito por um dia. Usar esta habilidade não conta como ameaça à criatura fascinada.",
        prerequisites: "Música: Balada Fascinante.",
      },
      {
        name: "Manipular em Massa",
        description: "Quando usa Manipular, você pode gastar +2 PM. Se fizer isso, afeta todas as criaturas a sua escolha em alcance curto.",
        prerequisites: "Fascinar em Massa, Manipular, 10º nível de bardo.",
      },
      {
        name: "Música: Balada Fascinante",
        description: "Faça um teste de Atuação oposto pelo teste de Vontade de uma criatura no alcance. Se você passar, ela fica fascinada enquanto você se concentrar (uma ação padrão por rodada). Um alvo hostil ou envolvido em combate recebe +5 no teste de resistência e tem direito a um novo teste sempre que você se concentrar. Se a criatura passar, fica imune a este efeito por um dia.",
      },
      {
        name: "Música: Canção Assustadora",
        description: "Faça um teste de Atuação oposto pelo teste de Vontade de cada criatura a sua escolha dentro do alcance (você faz um único teste). Alvos que falhem ficam abalados até o fim da cena. Alvos que passem ficam imunes a este efeito por um dia.",
      },
      {
        name: "Música: Melodia Curativa",
        description: "Criaturas a sua escolha no alcance recuperam 1d6 PV. Quando usa esta habilidade, você pode gastar mais pontos de mana. Para cada PM extra, aumente a cura em +1d6 PV.",
      },
    ],
    heroes: [
      {
        name: "Acorde Místico",
        description: "Se estiver empunhando um instrumento musical, você pode gastar uma ação padrão para fazer um teste de Atuação oposto ao teste de Vontade de uma criatura em alcance curto. Se você vencer, a criatura sofre 1d6 pontos de dano de essência e fica vulnerável por 1 rodada. Esse dano aumenta em +1d6 para cada círculo de magia acima do 1º que você puder lançar. Quando faz um ataque como parte da execução de uma magia (como pelo aprimoramento de Toque Chocante), você pode usar este poder no lugar do ataque.",
      },
      {
        name: "Acorde Poderoso",
        description: "Os dados de dano do seu Acorde Místico aumentam para d10, o alcance dele aumenta para médio e, se você vencer o teste oposto, a vítima fica desprevenida, em vez de vulnerável.",
        prerequisites: "Acorde Místico.",
      },
      {
        name: "Adereço Musical",
        description: "Você pode gastar 10 minutos para acoplar (ou desacoplar) um item esotérico a um instrumento musical. Isso permite empunhar o esotérico com a mesma mão que empunha o instrumento e usar seu efeito em Acorde Místico, como se esse poder fosse uma magia. Cada instrumento musical só pode ter um esotérico acoplado.",
      },
      {
        name: "Apresentação Impactante",
        description: "Quando usa Inspiração, você impacta também os inimigos dentro do alcance. Na próxima vez que um inimigo fizer um teste de ataque ou de resistência nessa cena, ele rola dois dados e usa o pior resultado (apenas uma vez por cena).",
      },
      {
        name: "Balada do Atirador",
        description: "Você pode usar Esgrima Mágica, e qualquer poder de bardo que o tenha como pré-requisito, com armas de ataque à distância leves ou de uma mão. Quando faz isso, você pode substituir testes de Pontaria por Atuação.",
        prerequisites: "Esgrima Mágica.",
      },
      {
        name: "Celebridade Artoniana",
        description: "No início de cada cena, você pode gastar 3 PM para fazer um teste de Atuação oposto pelo teste de Vontade de uma criatura inteligente (Int –3 ou maior) que possa ver. Se você vencer, a criatura se revela sua fã. Você recebe +5 em todos os testes de perícia contra ela e ela sofre –5 em todos os testes dela contra você até o fim da aventura. Quem vai querer agredir seu ídolo?.",
        prerequisites: "Estrelato, 17º nível de bardo.",
      },
      {
        name: "Dança Acrobática",
        description: "Você pode substituir testes de Acrobacia por Atuação. Quando você faz isso para passar por um inimigo, ele só pode usar Acrobacia ou Iniciativa no teste oposto.",
      },
      {
        name: "Espada Encantada",
        description: "Quando você causa dano com seu Golpe Elemental, o alvo sofre uma condição conforme o tipo de dano escolhido. Ácido: vulnerável por 1 rodada. Eletricidade: ofuscado por 1 rodada. Fogo: em chamas. Frio: lento por 1 rodada.",
        prerequisites: "Golpe Elemental.",
      },
      {
        name: "História de Acampamento",
        description: "Você pode gastar 1 hora para entreter um número de pessoas igual ao seu nível com histórias e canções. A recuperação de PM por descanso dessas pessoas aumenta em +1 por nível nesse dia.",
      },
      {
        name: "Inspiração Espirituosa",
        description: "Na primeira vez que você usa Inspiração em cada combate, você e seus aliados recebem uma quantidade de PM temporários igual ao bônus fornecido por essa habilidade.",
        prerequisites: "11º nível de bardo.",
      },
      {
        name: "Inspiração Resoluta",
        description: "Quando você usa Inspiração, você e seus aliados aplicam o bônus recebido na Defesa (além de testes de perícia).",
      },
      {
        name: "Inspiração Revigorante",
        description: "Quando você usa Inspiração, você e seus aliados recebem uma quantidade de PV temporários igual a 5 vezes o bônus fornecido.",
      },
      {
        name: "Magia Performática",
        description: "Quando lança uma magia diante de uma ou mais criaturas inteligentes (Int –3 ou mais), você pode fazer um teste de Atuação (CD 20 + custo em PM da magia) para lançá-la de forma impressionante. Se você passar, a CD da magia aumenta em +1. Esse bônus aumenta em +1 para cada 10 pontos pelos quais o teste passar da CD. Se falhar, a magia não funciona.",
        prerequisites: "Car 1, treinado em Atuação.",
      },
      {
        name: "Mago Vermelho",
        description: "Se estiver empunhando uma arma leve ou ágil, você soma o círculo máximo de magias que pode lançar nos testes de ataque e nas rolagens de dano com ela. Além disso, a mão da arma é considerada livre para lançar magias.",
        prerequisites: "treinado em Misticismo.",
      },
      {
        name: "Música: Marcha Vitoriosa",
        description: "Faça um teste de Atuação. Para cada 10 pontos no resultado desse teste, seus aliados dentro do alcance recebem +1 em rolagens de dano por 1 rodada.",
        prerequisites: "Inspiração Marcial, 5º nível de bardo.",
      },
      {
        name: "Música: Réquiem Sombrio",
        description: "Um cadáver de uma criatura Média ou menor dentro do alcance se ergue como um morto-vivo sob seu comando. Ele é um parceiro iniciante de um tipo a sua escolha aprovado pelo mestre que não conta em seu limite de parceiros. Você pode animar um máximo de cadáveres simultâneos igual ao seu Carisma. Os cadáveres se decompõem no fim da cena.",
        prerequisites: "necromancia como uma de suas escolas de magia.",
      },
      {
        name: "Música: Sonata da Distração",
        description: "Faça um teste de Atuação oposto pela Vontade de cada criatura a sua escolha dentro do alcance (você faz um único teste). Alvos que falharem ficam desprevenidos por 1 rodada. Alvos que passarem ficam imunes a este efeito por 1 dia. Mental.",
      },
      {
        name: "Portas da Fama",
        description: "Você recebe +10 em testes de Diplomacia, Enganação e Furtividade para entrar em lugares proibidos — as pessoas simplesmente presumem que você tem acesso a tudo!.",
        prerequisites: "Estrelato.",
      },
      {
        name: "Ressoar",
        description: "Quando lança uma magia que tenha apenas você como alvo, você pode gastar 2 PM e fazer um teste de Atuação (CD 15 + custo em PM da magia). Se você passar, um aliado em alcance curto que esteja sob efeito de sua Inspiração é afetado pelo efeito básico da magia como se você a tivesse lançado nele.",
        prerequisites: "17º nível de bardo.",
      },
      {
        name: "Triunfo do Amor",
        description: "Se você “conquistar” romanticamente um NPC, seus PM aumentam em +1 por nível até o fim da aventura. O mestre define exatamente o que você precisa fazer, de acordo com o NPC. Por padrão, isso envolve aumentar a atitude dele em relação a você para prestativo e então passar em um teste de Atuação, Diplomacia ou Enganação oposto pela Vontade do NPC +10. Você pode receber esse benefício até duas vezes por aventura (ou seja, pode conquistar até duas pessoas por aventura para ganhar +2 PM por nível).",
      },
    ],
  },
  "Bucaneiro": {
    base: [
      {
        name: "Apostador",
        description: "Você pode gastar um dia para encontrar e participar de uma mesa de wyrt ou outro jogo de azar. Escolha um valor e faça um teste de Jogatina contra a CD correspondente: T$ 100 (CD 15), T$ 200 (CD 20), T$ 400 (CD 25), T$ 800 (CD 30), T$ 1.600 (CD 35) e assim por diante. Se passar, você ganha o valor escolhido (ou um item ou favor equivalente, a critério do mestre). Se falhar, perde esse mesmo o valor. A critério do mestre, o lugar onde você está pode limitar ou impossibilitar o uso deste poder.",
        prerequisites: "treinado em Jogatina.",
      },
      {
        name: "Ataque Acrobático",
        description: "Quando se aproxima de um inimigo com um salto ou pirueta (em termos de jogo, usando Atletismo ou Acrobacia para se mover) e o ataca no mesmo turno, você recebe +2 nesse teste de ataque e na rolagem de dano.",
      },
      {
        name: "Aumento de Atributo",
        description: "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
      },
      {
        name: "Aventureiro Ávido",
        description: "Uma vez por rodada, você pode gastar 5 PM para realizar uma ação padrão ou de movimento adicional. Se possuir o poder Surto Heroico, em vez disso seu custo diminui em –2 PM.",
      },
      {
        name: "Abusar dos Fracos",
        description: "Quando ataca uma criatura sob efeito de uma condição de medo, seu dano aumenta em um passo.",
        prerequisites: "Flagelo dos Mares.",
      },
      {
        name: "Amigos no Porto",
        description: "Quando chega em uma comunidade portuária, você pode fazer um teste de Carisma (CD 10). Se passar, encontra um amigo para o qual pode pedir um favor ou que pode ajudá-lo como parceiro veterano de um tipo a sua escolha por um dia.",
        prerequisites: "Car 1, 6º nível de bucaneiro.",
      },
      {
        name: "Aparar",
        description: "Uma vez por rodada, quando é atingido por um ataque, você pode gastar 1 PM para fazer um teste de ataque com bônus igual ao seu nível (além do normal). Se o resultado do seu teste for maior que o do oponente, você evita o ataque. Você só pode usar este poder se estiver usando uma arma corpo a corpo leve ou ágil.",
        prerequisites: "Esgrimista.",
      },
      {
        name: "Bravata Audaz",
        description: "Você jura fazer uma façanha específica, como roubar o tesouro de Sckhar ou ganhar um beijo do príncipe e da princesa até o fim do baile. Se cumprir a bravata, seus PM aumentam em +2 por nível de bucaneiro até o fim da aventura.",
      },
      {
        name: "Bravata Imprudente",
        description: "Na primeira rodada de um combate, você pode jurar derrotar seus inimigos com uma restrição a sua escolha, como lutar com uma mão nas costas, de guarda aberta (em termos de jogo, desprevenido), de olhos vendados (cego) etc. Uma restrição só é válida se prejudicá-lo (por exemplo, lutar com uma mão nas costas só vale como restrição se você luta com duas armas). O mestre tem a palavra final sobre a validade de uma restrição. Você sofre a penalidade durante todo o combate, mas, se vencer, recebe +2 nos testes de ataque e na margem de ameaça até o fim da aventura.",
      },
      {
        name: "En Garde",
        description: "Você pode gastar uma ação de movimento e 1 PM para assumir postura de luta. Até o fim da cena, se estiver usando uma arma corpo a corpo leve ou ágil, você recebe +2 na margem de ameaça com essas armas e +2 na Defesa.",
        prerequisites: "Esgrimista.",
      },
      {
        name: "Esgrimista",
        description: "Quando usa uma arma corpo a corpo leve ou ágil, você soma sua Inteligência nas rolagens de dano (limitado pelo seu nível).",
        prerequisites: "Int 1.",
      },
      {
        name: "Flagelo dos Mares",
        description: "Você aprende e pode lançar Amedrontar (atributo-chave Carisma). Esta não é uma habilidade mágica e provém de sua capacidade de incutir medo em seus inimigos.",
        prerequisites: "treinado em Intimidação.",
      },
      {
        name: "Folião",
        description: "Você sabe fazer amizades durante festas, de noitadas em tavernas a bailes na corte. Nesses locais, você recebe +2 em testes de perícias de Carisma e a atitude de todas as pessoas em relação a você melhora em uma categoria.",
        prerequisites: "Car 1.",
      },
      {
        name: "Grudar o Cano",
        description: "Quando faz um ataque à distância com uma arma de fogo contra um oponente adjacente, você não sofre a penalidade de –5 no teste de ataque e aumenta seu dano em um passo.",
        prerequisites: "treinado em Luta, Pistoleiro.",
      },
      {
        name: "Pernas do Mar",
        description: "V ocê recebe +2 em Acrobacia e Atletismo. Além disso, quando está se equilibrando ou escalando, você não fica desprevenido e seu deslocamento não é reduzido à metade.",
      },
      {
        name: "Pistoleiro",
        description: "Você recebe proficiência com armas de fogo e +2 nas rolagens de dano com essas armas.",
      },
      {
        name: "Presença Paralisante",
        description: "Você soma seu Carisma em Iniciativa e, se for o primeiro na iniciativa, ganha uma ação padrão extra na primeira rodada.",
        prerequisites: "Car 1, 4º nível de bucaneiro.",
      },
      {
        name: "Ripostar",
        description: "Quando usa a habilidade aparar e evita o ataque, você pode gastar 1 PM. Se fizer isso, pode fazer um ataque corpo a corpo imediato contra o inimigo que o atacou (se ele estiver em alcance).",
        prerequisites: "Aparar, 12º nível de bucaneiro.",
      },
      {
        name: "Touché",
        description: "Quando se aproxima de um inimigo e o ataca com uma arma corpo a corpo leve ou ágil no mesmo turno, você pode gastar 2 PM para aumentar seu dano em um passo e receber +5 na margem de ameaça neste ataque.",
        prerequisites: "Esgrimista, 10º nível de bucaneiro.",
      },
    ],
    heroes: [
      {
        name: "Ardil Afiado",
        description: "Você pode usar Audácia em testes de manobra. Se fizer isso contra um oponente desprevenido, soma o dobro do Carisma no teste.",
        prerequisites: "Car 1, treinado em Enganação.",
      },
      {
        name: "Bloqueio Desconcertante",
        description: "Quando uma criatura erra um ataque corpo a corpo contra você, ou quando você bloqueia um ataque com Aparar, você pode gastar 1 PM. Se você fizer isso, a criatura fica desprevenida contra seu próximo ataque feito até o fim do seu próximo turno.",
        prerequisites: "Esgrimista.",
      },
      {
        name: "Bom de Trago",
        description: "Uma vez por rodada, você pode ingerir uma bebida, preparado ou poção que esteja empunhando como uma ação livre.",
      },
      {
        name: "Charme Cafajeste",
        description: "Você aprende e pode lançar Enfeitiçar (atributochave Carisma). A CD para resistir a esta habilidade aumenta em +2 para criaturas inamistosas e em +5 para criaturas hostis. Esta não é uma habilidade mágica e provém de sua habilidade de cativar seus adversários (veja “Magias Simuladas”, p. 44).",
        prerequisites: "treinado em Enganação, 3º nível de bucaneiro.",
      },
      {
        name: "Cobrir de Pólvora",
        description: "Você pode gastar uma ação de movimento, 1 PM e uma bala de arma de fogo para cobrir uma criatura em alcance curto com uma pequena quantidade de pólvora. O alvo fica cego por 1 rodada (Ref CD Car evita) e, até o fim da cena, o próximo ataque contra ele causa +1d6 pontos de dano de fogo e deixa-o em chamas.",
      },
      {
        name: "Cortejo de Espadas",
        description: "Quando você faz um teste de Acrobacia para passar por um inimigo, o espaço ocupado por esse inimigo não conta como terreno difícil e ele só pode usar Iniciativa para o teste oposto. Se você vencer esse teste, recebe +2 na Defesa e em Reflexos contra esse inimigo por 1 rodada.",
        prerequisites: "treinado em Acrobacia.",
      },
      {
        name: "Dançar nas Cordas",
        description: "Se você usar Ataque Acrobático tendo vencido um teste oposto para passar pelo espaço de um inimigo, os bônus fornecidos por esse poder aumentam para +5 e se aplicam a todos os seus ataques contra esse inimigo nessa rodada.",
        prerequisites: "Ataque Acrobático.",
      },
      {
        name: "Entrada Triunfal",
        description: "Se um combate começar e você for o primeiro na iniciativa, recebe uma quantidade de PV temporários igual à metade de seus PV máximos.",
      },
      {
        name: "Esgrima Sambur",
        description: "Se estiver empunhando duas armas corpo a corpo leves ou ágeis e fizer a ação agredir, você pode gastar 1 PM para fazer dois ataques, um com cada arma (se tiver Ambidestria ou Estilo de Duas Armas, em vez disso não sofre penalidade para usá-los). Além disso, se tiver o poder Aparar, pode usá-lo uma segunda vez na rodada.",
        prerequisites: "Esgrimista.",
      },
      {
        name: "Estampido Ensurdecedor",
        description: "Quando faz um ataque à distância com uma arma de fogo, você pode pagar 1 PM para deixar todas as criaturas adjacentes a você abaladas e surdas (Fort CD Car reduz a duração das condições para 1 rodada).",
        prerequisites: "Grudar o Cano.",
      },
      {
        name: "Estocada no Flanco",
        description: "Uma vez por rodada, quando vence um teste oposto para passar por um inimigo, você pode gastar 2 PM para fazer um ataque contra ele. Se você acertar o ataque e causar dano de corte ou perfuração, o inimigo fica sangrando.",
        prerequisites: "Cortejo de Espadas.",
      },
      {
        name: "Gole da Coragem",
        description: "Uma vez por cena, quando ingerir uma bebida, preparado ou poção, você recebe uma ação padrão adicional nesse turno.",
      },
      {
        name: "Golpe Humilhante",
        description: "Você pode gastar 2 PM para humilhar uma criatura em alcance curto. Até o fim da cena, sempre que você acertar um ataque nessa criatura, ela sofre uma penalidade de –1 na Defesa. A penalidade é cumulativa, limitada pelo seu Carisma e dura até o fim da cena.",
      },
      {
        name: "Introdução Calorosa",
        description: "Na primeira rodada de um combate, você pode gastar uma ação a para se apresentar. Veja o quadro acima para os tipos de ação que você pode gastar e seus respectivos benefícios. Você recebe todos os benefícios das ações anteriores e eles duram até o fim da cena.",
      },
      {
        name: "Lobo do Mar",
        description: "Você já viu quase todo o mundo e almeja ver o resto. Quando você chega a um lugar no qual nunca esteve, pelo resto da aventura o custo de Audácia diminui em –1 PM e você pode usá-la em testes de ataque (ambos nesse lugar).",
        prerequisites: "17º nível de bucaneiro.",
      },
      {
        name: "Lorotas da Terra e do Mar",
        description: "Você pode gastar 10 minutos para contar uma mentira sobre seu passado. Escolha uma cena de uma de suas aventuras e reconte-a de forma “criativa” para um NPC que não a testemunhou. Então faça um teste de Enganação (CD 15 + 5 para cada vez que usou este poder na mesma aventura). Se passar, pode usar um poder qualquer cujos pré-requisitos cumpra e que seja relacionado à sua mentira (a critério do mestre), até o fim do dia ou até usar este efeito novamente. Se falhar, não pode mais usar este efeito até o fim da aventura.",
        prerequisites: "treinado em Enganação, 11º nível de bucaneiro.",
      },
      {
        name: "Onda de Sangue",
        description: "Sempre que você deixa alguém sangrando, a perda de vida causada por sangramento aumenta em um passo (cumulativo até um máximo de d12) e a criatura falha automaticamente em seu próximo teste de Constituição para remover essa condição.",
        prerequisites: "Estocada no Flanco.",
      },
      {
        name: "Passo Das Ondas",
        description: "Uma vez por rodada, quando acerta um ataque em um inimigo, você pode gastar 2 PM para se mover até a metade do seu deslocamento. Esse deslocamento ignora terreno difícil e não ativa reações dos inimigos (como pelo poder Ataque Reflexo).",
        prerequisites: "Pernas do Mar.",
      },
      {
        name: "Pirouette",
        description: "Enquanto está sob efeito de En Garde, você pode gastar uma ação de movimento para receber +5 na Defesa por 1 rodada.",
        prerequisites: "En Garde.",
      },
      {
        name: "Remise",
        description: "Enquanto está sob efeito de En Garde, uma vez por rodada, quando usa a ação agredir, você pode gastar 2 PM para realizar um ataque adicional.",
        prerequisites: "En Garde, 7º nível de bucaneiro.",
      },
      {
        name: "Sucesso Atrai Sucesso",
        description: "Você pode gastar 2 PM para invocar uma onda de boa sorte. Sempre que fizer um acerto crítico em um inimigo, você recebe um bônus cumulativo de +2 nas rolagens de dano (limitado pelo seu Carisma) até o fim da cena.",
      },
    ],
  },
  "Caçador": {
    base: [
      {
        name: "Ambidestria",
        description: "Se estiver empunhando duas armas (e pelo menos uma delas for leve) e fizer a ação agredir, você pode fazer dois ataques, um com cada arma. Se fizer isso, sofre –2 em todos os testes de ataque até o seu próximo turno.",
        prerequisites: "Des 2.",
      },
      {
        name: "Armadilha: Arataca",
        description: "A vítima sofre 2d6 pontos de dano de perfuração e fica agarrada. Uma criatura agarrada pode escapar com uma ação padrão e um teste de Força ou Acrobacia (CD Sab).",
      },
      {
        name: "Armadilha: Espinhos",
        description: "A vítima sofre 6d6 pontos de dano de perfuração. Um teste de Reflexos (CD Sab) reduz o dano à metade.",
      },
      {
        name: "Armadilha: Laço",
        description: "A vítima deve fazer um teste de Reflexos (CD Sab). Se passar, fica caída. Se falhar, fica agarrada. Uma criatura agarrada pode se soltar com uma ação padrão e um teste de Força ou Acrobacia (CD Sab).",
      },
      {
        name: "Armadilha: Rede",
        description: "Todas as criaturas na área ficam enredadas e não podem sair da área. Uma vítima pode se libertar com uma ação padrão e um teste de Força ou Acrobacia (CD 25). Além disso, a área ocupada pela rede é considerada terreno difícil. Nesta armadilha você escolhe quantas criaturas precisam estar na área para ativá-la.",
      },
      {
        name: "Armadilheiro",
        description: "Você soma sua Sabedoria no dano e na CD de suas armadilhas (cumulativo).",
        prerequisites: "um poder de armadilha, 5º nível de caçador.",
      },
      {
        name: "Arqueiro",
        description: "Se estiver usando uma arma de ataque à distância, você soma sua Sabedoria nas rolagens de dano (limitado pelo seu nível).",
        prerequisites: "Sab 1.",
      },
      {
        name: "Aumento de Atributo",
        description: "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
      },
      {
        name: "Bote",
        description: "Se estiver empunhando duas armas e fizer uma investida, você pode pagar 1 PM para fazer um ataque adicional com sua arma secundária.",
        prerequisites: "Ambidestria, 6º nível de caçador.",
      },
      {
        name: "Camuflagem",
        description: "Você pode gastar 2 PM para se esconder mesmo sem camuflagem ou cobertura disponível.",
        prerequisites: "6º nível de caçador.",
      },
      {
        name: "Chuva de Lâminas",
        description: "Uma vez por rodada, quando usa Ambidestria, você pode pagar 2 PM para fazer um ataque adicional com sua arma primária.",
        prerequisites: "Des 4, Ambidestria, 12º nível de caçador.",
      },
      {
        name: "Ponto Fraco",
        description: "Quando usa a habilidade Marca da Presa, seus ataques contra a criatura marcada recebem +2 na margem de ameaça. Esse bônus dobra com a habilidade Inimigo.",
      },
      {
        name: "Companheiro Animal",
        description: "Recebe um parceiro animal à escolha como ajudante, assassino, atirador, combatente, fortão, guardião, perseguidor ou montaria. Ele começa como iniciante, vira veterano no 7º nível e mestre no 15º. Vocês se comunicam por vínculo mental. Se ele morrer, você fica atordoado por uma rodada e pode chamar outro após um dia de prece e meditação.",
        prerequisites: "Car 1, treinado em Adestramento.",
      },
      {
        name: "Elo com a Natureza",
        description: "Você soma sua Sabedoria em seu total de pontos de mana e aprende e pode lançar Caminhos da Natureza (atributo-chave Sabedoria).",
        prerequisites: "Sab 1, 3º nível de caçador.",
      },
      {
        name: "Emboscar",
        description: "Você pode gastar 2 PM para realizar uma ação padrão adicional em seu turno. Você só pode usar este poder na primeira rodada de um combate.",
        prerequisites: "treinado em Furtividade.",
      },
      {
        name: "Empatia Selvagem",
        description: "Você pode se comunicar com animais por meio de linguagem corporal e vocalizações. Você pode usar Adestramento com animais para mudar atitude e persuasão (veja Diplomacia, na página 118).",
      },
      {
        name: "Escaramuça",
        description: "Quando se move 6m ou mais, você recebe +2 na Defesa e Reflexos e +1d8 nas rolagens de dano de ataques corpo a corpo e à distância em alcance curto até o início de seu próximo turno. Você não pode usar esta habilidade se estiver vestindo armadura pesada.",
        prerequisites: "Des 2, 6º nível de caçador.",
      },
      {
        name: "Escaramuça Superior",
        description: "Quando usa Escaramuça, seus bônus aumentam para +5 na Defesa e Reflexos e +1d12 em rolagens de dano.",
        prerequisites: "Escaramuça, 12º nível de caçador.",
      },
      {
        name: "Espreitar",
        description: "Quando usa a habilidade Marca da Presa, você recebe um bônus de +1 em testes de perícia contra a criatura marcada. Esse bônus aumenta em +1 para cada PM adicional gasto na habilidade e também dobra com a habilidade Inimigo.",
      },
      {
        name: "Ervas Curativas",
        description: "Você pode gastar uma ação completa e uma quantidade de PM a sua escolha (limitado por sua Sabedoria) para aplicar ervas que curam ou desintoxicam em você ou num aliado adjacente. Para cada PM que gastar, cura 2d6 PV ou remove uma condição envenenado afetando o alvo.",
      },
      {
        name: "Ímpeto",
        description: "Você pode gastar 1 PM para aumentar seu deslocamento em +6m por uma rodada.",
      },
      {
        name: "Inimigo de (Criatura)",
        description: "Escolha um tipo de criatura entre animal, construto, espírito, monstro ou morto-vivo, ou duas raças humanoides (por exemplo, orcs e gnolls, ou elfos e qareen). Quando você usa a habilidade Marca da Presa contra uma criatura do tipo ou da raça escolhida, dobra os dados de bônus no dano. O nome desta habilidade varia de acordo com o tipo de criatura escolhida (Inimigo de Monstros, Inimigo de Mortos-Vivos etc.). Você pode escolher este poder outras vezes para inimigos diferentes.",
      },
      {
        name: "Olho do Falcão",
        description: "Você pode usar a habilidade Marca da Presa em criaturas em alcance longo.",
      },
    ],
    heroes: [
      {
        name: "Armadilha Alquímica",
        description: "Quando prepara uma armadilha, você pode gastar uma dose de um preparado alquímico. Se fizer isso, as criaturas afetadas pela armadilha também sofrem os efeitos desse preparado automaticamente.",
        prerequisites: "Armadilheiro.",
      },
      {
        name: "Avanço do Predador",
        description: "Uma vez por rodada, quando uma criatura marcada por sua Marca da Presa se afasta voluntariamente de você, você pode gastar 1 PM para se mover na direção dela (até o limite do seu deslocamento).",
        prerequisites: "Ímpeto, 11º nível de caçador.",
      },
      {
        name: "Batedor Marcial",
        description: "Você pode usar testes de Sobrevivência no lugar de testes de Guerra. Além disso, se passar em um teste para analisar terreno, além de quaisquer benefícios encontrados, na próxima vez que usar Marca da Presa nessa cena você recupera 1 PM.",
      },
      {
        name: "Curandeiro dos Ermos",
        description: "Você pode usar Ervas Curativas como uma ação de movimento e os dados de cura dessa habilidade aumentam para d8.",
        prerequisites: "Ervas Curativas.",
      },
      {
        name: "Elo Com a Natureza Maior",
        description: "Escolha duas magias entre Abençoar Alimentos, Acalmar Animal, Alarme, Aviso, Conjurar Armadilhas, Detectar Ameaças, Orientação ou Suporte Ambiental. Você aprende e pode lançar as magias escolhidas (atributochave Sabedoria) e pode usar seus aprimoramentos como se tivesse acesso aos mesmos círculos de magia que um druida do seu nível. Você pode escolher este poder mais vezes para magias diferentes.",
        prerequisites: "Elo com a Natureza.",
      },
      {
        name: "Explorador Viajado",
        description: "Você pode escolher dois tipos de terrenos extras para sua habilidade Explorador. Você pode escolher este poder mais vezes para tipos de terrenos adicionais.",
        prerequisites: "5º nível de caçador.",
      },
      {
        name: "Flecheiro",
        description: "Você pode usar Sobrevivência no lugar de Ofício para fabricar munições e pode fabricar munições com uma melhoria.",
        prerequisites: "3º nível de caçador.",
      },
      {
        name: "Golpe do Predador",
        description: "Se você causar dano em uma criatura analisada por sua Marca da Presa, ela fica sangrando. Se ela já estiver sangrando, a perda de vida por sangramento aumenta em um passo (cumulativo até um máximo de d12) e ela falha automaticamente em seu próximo teste de Constituição para remover essa condição.",
      },
      {
        name: "Herói do Povo",
        description: "Você recebe +2 na Defesa e em testes de resistência. Além disso, sempre que acertar um ataque em um vilão que esteja ameaçando pessoas comuns (um bandido assolando camponeses, um nobre tirano, um monstro devorando viajantes...), você recebe 2 PM temporários. Você pode receber um número máximo de PM temporários por cena igual ao seu nível e eles desaparecem no fim da cena.",
        prerequisites: "5º nível de caçador.",
      },
      {
        name: "Identificar Presas",
        description: "Você pode identificar criaturas como uma ação de movimento. Além disso, se passar nesse teste, para cada informação obtida você recebe +1 em rolagens de dano contra criaturas dessa espécie até o fim da cena.",
      },
      {
        name: "Lâminas Guardiãs",
        description: "Enquanto você estiver empunhando duas armas corpo a corpo, recebe +2 na Defesa e em testes de resistência contra inimigos em seu alcance natural.",
        prerequisites: "Ambidestria, 5º nível de caçador.",
      },
      {
        name: "Lanceiro",
        description: "Você recebe +2 em testes de ataque e rolagens de dano com lanças (exceto lanças montadas e de justa). Além disso, se estiver empunhando uma dessas armas com as duas mãos, seu dano com ela aumenta em um passo e ela é considerada uma arma alongada.",
      },
      {
        name: "Pega!",
        description: "Você pode gastar uma ação de movimento e 1 PM para fazer a manobra agarrar contra uma criatura em alcance curto usando Adestramento em vez de Luta, usando seu companheiro animal para isso. Se o alvo estiver sob efeito de sua Marca da Presa, você soma os dados dessa habilidade como um bônus no teste. A criatura permanece agarrada até vencer um teste de manobra contra seu companheiro animal (como acima) ou até você mandar seu animal soltá-la (uma ação livre).",
        prerequisites: "Companheiro Animal.",
      },
      {
        name: "Primeiro Sangue",
        description: "Na primeira rodada de cada combate, você recebe +2 em testes de ataque e todos os seus dados de dano aumentam em dois passos.",
        prerequisites: "Emboscar.",
      },
      {
        name: "Sequência Dilaceradora",
        description: "Quando usa Ambidestria, se acertar ambos os ataques, você pode gastar 1 PM para causar +2d8 pontos de dano no segundo ataque.",
        prerequisites: "Ambidestria, 11º nível de caçador.",
      },
      {
        name: "Sequência do Predador",
        description: "Quando usa Ambidestria com armas que causam tipos de dano diferentes, se acertar ambos os ataques, você pode gastar 1 PM para fazer uma manobra entre desarmar, derrubar ou quebrar contra o mesmo alvo.",
        prerequisites: "Ambidestria, 8º nível de caçador.",
      },
      {
        name: "Sombra dos Ermos",
        description: "Você pode gastar uma ação de movimento e 1 PM para receber camuflagem leve com duração sustentada.",
        prerequisites: "Camuflagem.",
      },
      {
        name: "Tiro de Abate",
        description: "Quando usa a ação mirar, até o fim do turno você recebe +2 em testes de ataque e na margem de ameaça com ataques à distância, e os dados extras de sua habilidade Marca da Presa também são multiplicados em caso de acerto crítico.",
        prerequisites: "Sab 1, Espreitar.",
      },
      {
        name: "Tiro Trespassante",
        description: "Quando você faz um ataque à distância com uma arma de disparo e reduz os pontos de vida do alvo a 0 ou menos, pode gastar 1 PM para fazer um ataque adicional contra outra criatura que esteja adiante na mesma linha, usando a mesma arma e munição do ataque original.",
        prerequisites: "Arqueiro.",
      },
      {
        name: "Tempestade de Lâminas",
        description: "Quando usa Chuva de Lâminas, você pode fazer um ataque adicional com sua arma secundária (para um total de quatro ataques na ação).",
        prerequisites: "Chuva de Lâminas, 17º nível de caçador.",
      },
      {
        name: "Tocaia Habilidosa",
        description: "Sua Marca da Presa também fornece +1 na CD de suas habilidades contra a criatura marcada para cada PM gasto. Esse bônus dobra com a habilidade Inimigo.",
      },
      {
        name: "Último Sangue",
        description: "Seus ataques contra criaturas sangrando causam um dado extra de dano do mesmo tipo.",
        prerequisites: "5º nível de caçador.",
      },
    ],
  },
  "Cavaleiro": {
    base: [
      {
        name: "Armadura da Honra",
        description: "No início de cada cena, você recebe uma quantidade de pontos de vida temporários igual a seu nível + seu Carisma. Os PV temporários duram até o final da cena.",
      },
      {
        name: "Aumento de Atributo",
        description: "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
      },
      {
        name: "Autoridade Feudal",
        description: "Você pode gastar uma hora e 2 PM para conclamar o povo a ajudá-lo (qualquer pessoa sem um título de nobreza ou uma posição numa igreja reconhecida pelo seu reino). Em termos de jogo, essas pessoas contam como um parceiro iniciante de um tipo a sua escolha (aprovado pelo mestre) que lhe acompanha até o fim da aventura. Esta habilidade só pode ser usada em locais onde sua posição carregue alguma influência (a critério do mestre).",
        prerequisites: "6º nível de cavaleiro.",
      },
      {
        name: "Desprezar os Covardes",
        description: "Você recebe redução de dano 5 se estiver caído, desprevenido ou flanqueado.",
      },
      {
        name: "Escudeiro",
        description: "Você recebe os serviços de um escudeiro, um parceiro especial que cuida de seu equipamento. Suas armas fornecem +1 em rolagens de dano e sua armadura concede +1 na Defesa. Além disso, você pode pagar 1 PM para receber ajuda do escudeiro em combate. Você recebe uma ação de movimento que pode usar para se levantar, sacar um item ou trazer sua montaria. O escudeiro não conta em seu limite de parceiros. Caso ele morra, você pode treinar outro com um mês de trabalho.",
      },
      {
        name: "Especialização em Armadura",
        description: "Se estiver usando armadura pesada, você recebe redução de dano 5 (cumulativa com a RD fornecida por Bastião).",
        prerequisites: "12º nível de cavaleiro.",
      },
      {
        name: "Estandarte",
        description: "Sua flâmula torna-se um símbolo de inspiração. No início de cada cena, você e todos os aliados que possam ver seu estandarte recebem um número de PM temporários igual ao seu Carisma (mínimo 1). Esses pontos temporários desaparecem no final da cena.",
        prerequisites: "Título, 14º nível de cavaleiro.",
      },
      {
        name: "Etiqueta",
        description: "Você recebe +2 em Diplomacia ou Nobreza e pode gastar 1 PM para rolar novamente um teste recém realizado de uma dessas perícias.",
      },
      {
        name: "Investida Destruidora",
        description: "Quando faz a ação investida, você pode gastar 2 PM. Se fizer isso, causa +2d8 pontos de dano. Você deve usar esta habilidade antes de rolar o ataque.",
      },
      {
        name: "Montaria Corajosa",
        description: "Sua montaria concede +1d6 em rolagens de dano corpo a corpo (cumulativo com qualquer bônus que ela já forneça como parceiro).",
        prerequisites: "Montaria.",
      },
      {
        name: "Pajem",
        description: "Você recebe os serviços de um pajem, um parceiro que o auxilia em pequenos afazeres. Você recebe +2 em Diplomacia, por estar sempre aprumado, e sua condição de descanso é uma categoria acima do padrão pela situação (veja a página 106). O pajem pode executar pequenas tarefas, como entregar mensagens e comprar itens, e não conta em seu limite de parceiros. Caso ele morra, você pode treinar outro com uma semana de trabalho.",
      },
      {
        name: "Postura de Combate: Aríete Implacável",
        description: "Ao assumir esta postura, você aumenta o bônus de ataque em investidas em +2. Para cada 2 PM adicionais que gastar quando assumir a postura, aumenta o bônus de ataque em +1. Além disso, se fizer uma investida contra um construto ou objeto, causa +2d8 de dano. Você precisa se deslocar todos os turnos para manter esta postura ativa.",
      },
      {
        name: "Postura de Combate: Castigo de Ferro",
        description: "Sempre que um aliado adjacente sofrer um ataque corpo a corpo, você pode gastar 1 PM para fazer um ataque na criatura que o atacou.",
      },
      {
        name: "Postura de Combate: Foco de Batalha",
        description: "Sempre que um inimigo atacá-lo, você recebe 1 PM temporário (cumulativos). Você pode ganhar um máximo de PM temporários por cena igual ao seu nível. Esses pontos temporários desaparecem no final da cena.",
      },
      {
        name: "Postura de Combate: Muralha Intransponível",
        description: "Para assumir esta postura você precisa estar empunhando um escudo. Você recebe +1 na Defesa e em Reflexos. Além disso, quando sofre um efeito que permite um teste de Reflexos para reduzir o dano à metade, não sofre nenhum dano se passar. Para cada 2 PM adicionais que gastar quando assumir a postura, aumente esse bônus em +1. Por fim, enquanto mantiver esta postura, seu deslocamento é reduzido para 3m.",
      },
      {
        name: "Postura de Combate: Provocação Petulante",
        description: "Enquanto esta postura estiver ativa, todos os inimigos que iniciarem seus turnos em alcance curto devem fazer um teste de Vontade (CD Car). Se falharem, qualquer ação hostil que realizarem deve ter você como alvo (mas suas outras ações não têm esta restrição). Ações hostis incluem ataques e outras ações que causem dano e/ou condições negativas. Mental.",
      },
      {
        name: "Postura de Combate: Torre Inabalável",
        description: "Você assume uma postura defensiva que o torna imune a qualquer tentativa de tirá-lo do lugar, de forma mundana ou mágica. Enquanto mantiver a postura, você não pode se deslocar, mas soma sua Constituição na Defesa e pode substituir testes de Reflexos e Vontade por testes de Fortitude.",
      },
      {
        name: "Solidez",
        description: "Se estiver usando um escudo, você soma o bônus na Defesa recebido pelo escudo em testes de resistência.",
      },
      {
        name: "Título",
        description: "Você adquire um título de nobreza. Converse com o mestre para definir os benefícios exatos de seu título. Como regra geral, no início de cada aventura você recebe 20 TO por nível de cavaleiro (rendimentos dos impostos) ou a ajuda de um parceiro veterano (um membro de sua corte).",
        prerequisites: "Autoridade Feudal, 10º nível de cavaaleiro, ter conquistado terras ou realizado um serviço para um nobre que possa se tornar seu suserano.",
      },
      {
        name: "Torre Armada",
        description: "Quando um inimigo erra um ataque contra você, você pode gastar 1 PM. Se fizer isso, recebe +5 em rolagens de dano contra esse inimigo até o fim de seu próximo turno.",
      },
    ],
    heroes: [
      {
        name: "Armas da Cavalaria",
        description: "Você recebe +2 em testes de ataque e rolagens de dano com espadas longas e bastardas, escudos leves e pesados, lanças montadas e de justa, maças e alabardas.",
        prerequisites: "5º nível de cavaleiro.",
      },
      {
        name: "Cavaleiro das Paixões",
        description: "Você recebe +5 em testes de atributo para usar suas Paixões.",
        prerequisites: "um poder de Paixão.",
      },
      {
        name: "Cavaleiro Bandido",
        description: "Você abandonou sua honra em favor de vitórias fáceis. Você perde as habilidades Código de Honra e Duelo, mas recebe Ataque Furtivo como se fosse um ladino do seu nível de cavaleiro.",
        prerequisites: "Código de Honra, Duelo.",
      },
      {
        name: "Cavaleiro Sagrado",
        description: "Você recebe um poder de paladino cujos pré-requisitos cumpra, usando seu nível de cavaleiro como nível de paladino.",
        prerequisites: "treinado em Religião, devoto de uma divindade que aceite paladinos.",
      },
      {
        name: "Duelista Escudado",
        description: "Enquanto sua habilidade Duelo estiver ativa e você estiver empunhando um escudo, você recebe RD igual ao bônus concedido pela habilidade.",
      },
      {
        name: "Duelo Irrecusável",
        description: "Enquanto sua habilidade Duelo estiver ativa, a criatura escolhida sofre uma penalidade em testes de ataque e rolagens de dano contra seus aliados igual ao bônus concedido pela habilidade.",
      },
      {
        name: "Grão-Mestre",
        description: "Você é um cavaleiro lendário. Talvez seja um oficial de alto escalão — ou mesmo o líder — de uma ordem de cavalaria, talvez seja apenas um cavaleiro errante famoso no Reinado e além. Você recebe +5 em testes de Diplomacia e Nobreza e, quando ataca um inimigo contra o qual esteja recebendo os bônus de Duelo, ou quando faz uma investida, você causa dois dados de dano extras do mesmo tipo.",
        prerequisites: "17º nível de cavaleiro.",
      },
      {
        name: "Honra Compartilhada",
        description: "Quando usa o poder Armadura da Honra, você pode fornecer seu benefício a todos os aliados em alcance curto.",
        prerequisites: "Armadura da Honra.",
      },
      {
        name: "Inércia do Aço",
        description: "Quando acerta um ataque com uma arma de duas mãos em uma criatura, você pode gastar 3 PM para causar metade do dano desse ataque a cada inimigo adjacente a essa criatura.",
        prerequisites: "5º nível de cavaleiro.",
      },
      {
        name: "Investida Convicta",
        description: "Quando faz uma investida, você pode gastar 1 PM para somar seu Carisma nos testes de ataque e rolagens de dano dela.",
      },
      {
        name: "Investida Defensiva",
        description: "Quando faz uma investida, você não sofre a penalidade de –2 na Defesa e seu deslocamento não ativa reações de inimigos (como por Ataque Reflexo).",
      },
      {
        name: "Mestre das Posturas",
        description: "O custo para assumir uma postura de combate diminui em –1 PM e você pode assumir e manter duas posturas ao mesmo tempo.",
        prerequisites: "dois poderes de postura, 11º nível de cavaleiro.",
      },
      {
        name: "Paixão: Amor",
        description: "Ao escolher esta Paixão, decida a quem ela vai se aplicar. Pode ser um personagem específico (como um amigo, parente ou interesse romântico) ou um grupo de pessoas (como sua família). Você pode evocar esta Paixão para extrair forças desse amor. Se passar, recupera 2d4 PM por ponto de bônus máximo que sua habilidade Duelo pode fornecer.",
      },
      {
        name: "Paixão: Honra",
        description: "A principal virtude de um cavaleiro, a honra é o combustível de seus feitos. Você pode evocar esta Paixão para resistir aos mais severos ferimentos. Se passar, recupera 2d12 PV por ponto de bônus máximo que sua habilidade Duelo pode fornecer.",
      },
      {
        name: "Paixão: Hospitalidade",
        description: "Para um cavaleiro, a hospitalidade vai além do abrigo físico: representa também o papel do cavaleiro como guardião daqueles ao seu redor. Você pode evocar esta Paixão para proteger seus aliados. Se passar, você emana uma aura de 6m de raio; dentro dela, você e seus aliados recebem um bônus na Defesa e em testes de resistência igual ao bônus máximo que sua habilidade Duelo pode fornecer.",
      },
      {
        name: "Paixão: Lealdade",
        description: "Ao escolher esta Paixão, decida a quem sua lealdade será dedicada. Pode ser um nobre, uma organização, uma região etc. Você pode evocar esta Paixão para buscar forças nesse compromisso de fidelidade. Se passar, você recebe um bônus em testes de ataque e rolagens de dano igual ao bônus máximo que sua habilidade Duelo pode fornecer.",
      },
      {
        name: "Postura de Combate: Armamento Pesado",
        description: "Para assumir esta postura, você precisa estar empunhando uma arma corpo a corpo de duas mãos. Você recebe +2 em Fortitude e em rolagens de dano com esta arma. Para cada PM adicional que você gastar quando assumir a postura, esse bônus aumenta em +1 (até um limite de +5). Além disso, quando acerta um ataque nesta postura, você pode empurrar o alvo 1,5m. Você precisa atacar todos os turnos para manter esta postura ativa.",
      },
      {
        name: "Postura de Combate: Quebra-Magia",
        description: "Você recebe resistência a magia +2. Para cada PM adicional que você gastar quando assumir esta postura, esse bônus aumenta em +1. Além disso, uma vez por rodada, quando uma criatura em seu alcance usa uma habilidade mágica, você pode gastar 1 PM para fazer um ataque corpo a corpo contra ela.",
      },
      {
        name: "Postura de Combate: Sequência Blindada",
        description: "Para assumir esta postura, você precisa estar vestindo armadura pesada. Quando faz a ação agredir, você pode fazer um ataque desarmado além de seus demais ataques.",
      },
      {
        name: "Presença de Muralha",
        description: "Você pode gastar 1 PM para gerar uma aura com 9m de raio e duração sustentada. Cada inimigo que começar seu turno nessa área deve fazer um teste de Vontade (CD Car). Se falhar, seu deslocamento é reduzido à metade pela duração do efeito. Se passar, não é mais afetado por este efeito nesse dia. Medo.",
      },
    ],
  },
  "Clérigo": {
    base: [
      {
        name: "Abençoar Arma",
        description: "Ganha proficiência com a arma preferida de sua divindade. Ação de movimento e 3 PM para abençoá-la enquanto estiver empunhada. Até o fim da cena, ela se torna mágica, emite luz como uma tocha e seu dano aumenta em um passo. Você pode usar Sabedoria em ataque e dano com a arma, sem acumular com outro efeito que some o mesmo atributo.",
      },
      {
        name: "Aumento de Atributo",
        description: "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
      },
      {
        name: "Autoridade Eclesiástica",
        description: "Você possui uma posição formal em uma igreja reconhecida pelos outros membros de sua fé. Os efeitos deste poder variam de acordo com a igreja e o deus — clérigos de Khalmyr, por exemplo, possuem autoridade como juízes no Reinado — e ficam a cargo do mestre. Como regra geral, você recebe +5 em testes de Diplomacia ou Intimidação ao lidar com devotos de sua divindade e paga metade do preço de itens alquímicos, poções e serviços em templos de sua divindade.",
        prerequisites: "5º nível de clérigo, devoto de um deus maior.",
      },
      {
        name: "Canalizar Energia Positiva/Negativa",
        description: "Ação padrão e PM à escolha para afetar criaturas escolhidas em alcance curto. Por PM gasto, energia positiva cura 1d6 PV de criaturas vivas ou causa 1d6 de luz a mortos-vivos. Energia negativa causa 1d6 de trevas a criaturas vivas ou cura 1d6 PV de mortos-vivos. Vontade (CD Sab) reduz o dano à metade.",
      },
      {
        name: "Canalizar Amplo",
        description: "Quando você usa a habilidade Canalizar Energia, pode gastar +2 PM para aumentar o alcance dela para médio.",
        prerequisites: "Canalizar Energia Positiva ou Negativa.",
      },
      {
        name: "Comunhão Vital",
        description: "Quando lança uma magia que cure uma criatura, você pode pagar +2 PM para que outra criatura em alcance curto (incluindo você mesmo) recupere uma quantidade de pontos de vida igual à metade dos PV da cura original.",
      },
      {
        name: "Conhecimento Mágico",
        description: "Você aprende duas magias divinas de qualquer círculo que possa lançar. Você pode escolher este poder quantas vezes quiser.",
      },
      {
        name: "Expulsar/Comandar Mortos-Vivos",
        description: "Você pode gastar uma ação padrão e 3 PM para expulsar (se sua divindade canaliza energia positiva) ou comandar (se canaliza energia negativa) todos os mortos-vivos em alcance curto. Mortos-vivos expulsos ficam apavorados por 1d6 rodadas. Mortos-vivos comandados não inteligentes (Int –4 ou menor) ficam sob suas ordens por um dia (até um limite de ND somados igual a seu nível +3; dar uma ordem a todos eles é uma ação de movimento) e mortos-vivos comandados inteligentes ficam fascinados por uma rodada. Mortos-vivos têm direito a um teste de Vontade (CD Sab) para evitar qualquer destes efeitos.",
        prerequisites: "Canalizar Energia Positiva ou Negativa.",
      },
      {
        name: "Liturgia Mágica",
        description: "Você pode gastar uma ação de movimento para executar uma breve liturgia de sua fé. Se fizer isso, a CD para resistir à sua próxima habilidade de clérigo (desde que usada até o final de seu próximo turno) aumenta em +2.",
      },
      {
        name: "Magia Sagrada/Profana",
        description: "Quando lança uma magia divina que causa dano, você pode gastar +1 PM. Se fizer isso, muda o tipo de dano da magia para luz (se sua divindade canaliza energia positiva) ou trevas (se canaliza energia negativa).",
      },
      {
        name: "Mestre Celebrante",
        description: "O número de pessoas que você afeta com uma missa aumenta em dez vezes e os benefícios que elas recebem dobram.",
        prerequisites: "qualquer poder de Missa, 12º nível de clérigo.",
      },
      {
        name: "Missa: Bênção da Vida",
        description: "Os participantes recebem pontos de vida temporários em um valor igual ao seu nível + sua Sabedoria.",
      },
      {
        name: "Missa: Chamado às Armas",
        description: "Os participantes recebem +1 em testes de ataque e rolagens de dano.",
      },
      {
        name: "Missa: Elevação do Espírito",
        description: "Os participantes recebem pontos de mana temporários em um valor igual a sua Sabedoria.",
      },
      {
        name: "Missa: Escudo Divino",
        description: "Os participantes recebem +1 na Defesa e testes de resistência.",
      },
      {
        name: "Missa: Superar as Limitações",
        description: "Cada participante recebe +1d6 num único teste a sua escolha e pode usá-lo mesmo após rolar o dado.",
      },
      {
        name: "Prece de Combate",
        description: "Quando lança uma magia divina com tempo de conjuração de uma ação padrão em si mesmo, você pode gastar +2 PM para lançá-la como uma ação de movimento.",
      },
      {
        name: "Símbolo Sagrado Energizado",
        description: "Você pode gastar uma ação de movimento e 1 PM para fazer uma prece e energizar seu símbolo sagrado até o fim da cena. Um símbolo sagrado energizado emite uma luz dourada ou prateada (se sua divindade canaliza energia positiva) ou púrpura ou avermelhada (se canaliza energia negativa) que ilumina como uma tocha. Enquanto você estiver empunhando um símbolo sagrado energizado, o custo em PM para lançar suas magias divinas diminui em 1.",
      },
    ],
    heroes: [
      {
        name: "Acólito Escudeiro",
        description: "Você recebe os serviços de um acólito escudeiro, um parceiro especial que não conta em seu limite de parceiros. Você recebe +2 em Religião e o custo de uma de suas magias de 1º círculo, escolhida ao você receber este poder, diminui em –1 PM. Além disso, você pode gastar 1 PM para receber os efeitos de um esotérico ou catalisador em seu inventário, mesmo que não o esteja empunhando. Caso perca seu acólito, você pode treinar outro com uma semana de trabalho.",
        prerequisites: "Autoridade Eclesiástica.",
      },
      {
        name: "Arma Divina",
        description: "Quando você usa Abençoar Arma, além dos efeitos normais, a sua arma adquire os efeitos do encanto sagrado (se você canalizar energia positiva) ou do encanto profano (se você canalizar energia negativa).",
        prerequisites: "Abençoar Arma, 7º nível de clérigo.",
      },
      {
        name: "Bênção de Batalha",
        description: "Bênção passa a afetar também você (em vez de apenas seus aliados). Além disso, na primeira rodada de combate, você pode lançar essa magia como ação de movimento (em vez de padrão).",
        prerequisites: "Bênção.",
      },
      {
        name: "Canalizar Abençoado",
        description: "Quando você usa Canalizar Energia Positiva, pode gastar 1 PM. Se fizer isso, além do normal, as criaturas afetadas recebem 10 PV temporários.",
        prerequisites: "Canalizar Energia Positiva, 11º nível de clérigo.",
      },
      {
        name: "Canalizar Concentrado",
        description: "Quando usa Canalizar Energia, você pode afetar apenas uma criatura no alcance (em vez de todas). Se fizer isso, a cura ou o dano da habilidade aumenta em +1 por dado e a CD aumenta em +2.",
        prerequisites: "Canalizar Energia, 11º nível de clérigo.",
      },
      {
        name: "Canalizar Profanado",
        description: "Quando você usa Canalizar Energia Negativa, pode gastar 1 PM. Se fizer isso, além do normal, criaturas que falhem na resistência não podem recuperar PV por 1 rodada.",
        prerequisites: "Canalizar Energia Negativa, 11º nível de clérigo.",
      },
      {
        name: "Canalizar Poderoso",
        description: "Os dados de seu Canalizar Energia mudam para d10.",
        prerequisites: "Canalizar Amplo, 9º nível de clérigo.",
      },
      {
        name: "Conversão de Fé",
        description: "Uma vez por cena, você pode gastar uma ação completa e 3 PM para pregar sua fé a uma criatura inteligente (Int –3 ou maior) do tipo lacaio em alcance curto. Faça um teste de Religião oposto ao teste de Vontade da criatura (você recebe +5 no teste com devotos de seu deus, mas sofre –5 com devotos de outros deuses). Se você vencer, até o fim da cena a atitude da criatura se torna prestativa com relação a você e ela passa a atuar como um parceiro iniciante de um tipo à escolha do mestre, que não conta no seu limite de parceiros.",
        prerequisites: "Autoridade Eclesiástica.",
      },
      {
        name: "Dizimar Infiéis",
        description: "Se estiver usando uma arma afetada por Abençoar Arma, você pode gastar uma ação padrão e 2 PM para canalizar a punição divina! Faça um ataque corpo a corpo e compare o resultado com a Defesa de cada criatura em alcance curto. Então faça uma rolagem de dano e aplique-a em cada criatura atingida. Cada inimigo atingido fica ofuscado (se você canaliza energia positiva) ou vulnerável (se canaliza energia negativa) por 1 rodada.",
        prerequisites: "Abençoar Arma, 5º nível de clérigo.",
      },
      {
        name: "Égide da Fé",
        description: "Quando você lança Escudo da Fé, a magia também fornece 5 PV temporários para cada +1 na Defesa. Esses PV temporários duram até o fim da cena.",
        prerequisites: "Escudo da Fé.",
      },
      {
        name: "Força da Devoção",
        description: "Quando você lança uma magia de clérigo, sua CD aumenta em +1 para cada dois poderes concedidos de sua divindade que você possui.",
        prerequisites: "6º nível de clérigo.",
      },
      {
        name: "Liturgia Marcial",
        description: "Você pode gastar uma ação de movimento para executar uma breve liturgia de sua fé. Se fizer isso, você recebe +2 no teste de ataque e na rolagem de dano de seu próximo ataque corpo a corpo nesse turno.",
      },
      {
        name: "Missa: Compartilhar Milagre",
        description: "Escolha um dos seus poderes concedidos. Até o fim do dia, cada participante desta Missa pode usar esse poder durante 1 rodada, como se fosse devoto da sua divindade (os demais pré-requisitos do poder ainda devem ser cumpridos).",
        prerequisites: "17º nível de clérigo.",
      },
      {
        name: "Missa: Imposição da Vontade",
        description: "A CD para resistir às habilidades dos participantes aumenta em +1.",
      },
      {
        name: "Missa: Mente Abençoada",
        description: "Os participantes recebem +2 em testes de perícias baseadas em Sabedoria.",
      },
      {
        name: "Presente dos Deuses",
        description: "Você recebe uma arma superior e mágica, com duas melhorias e um encanto a sua escolha. Normalmente, será a arma preferida de seu deus, mas pode ser outra, de acordo com o mestre. A cada quatro níveis, a arma ganha mais uma melhoria e um encanto a sua escolha. Nas mãos de uma pessoa que não seja devota de sua divindade, a arma se comporta como um item mundano. Se a arma for perdida ou destruída, você pode receber outra fazendo uma penitência (como se tivesse descumprido as Obrigações & Restrições de sua divindade).",
        prerequisites: "9º nível de clérigo.",
      },
      {
        name: "Punição Divina",
        description: "Uma vez por rodada, quando lança uma magia divina com tempo de execução de ação de movimento em si mesmo, você pode gastar +2 PM fazer um ataque como ação livre.",
        prerequisites: "Prece de Combate.",
      },
      {
        name: "Representante Divino",
        description: "Você fala com a autoridade de seu deus. Escolha uma magia divina que possa lançar com tempo de execução de ação padrão ou completa. Você pode lançar essa magia como uma ação de movimento, sem precisar gesticular ou se concentrar (mas ainda precisa falar).",
        prerequisites: "17º nível de clérigo.",
      },
      {
        name: "Solo Profanado",
        description: "Quando você lança uma magia de dano de trevas dentro de uma área de Profanar, criaturas que falhem no teste de resistência da magia não podem curar PV por um número de rodadas igual ao círculo da magia.",
        prerequisites: "Profanar.",
      },
      {
        name: "Solo Sagrado",
        description: "Quando você lança uma magia de luz dentro de uma área de Consagrar, criaturas a sua escolha nessa área recebem RD igual ao dobro do círculo da magia contra o próximo dano que sofrerem até o início do seu próximo turno.",
        prerequisites: "Consagrar.",
      },
    ],
  },
  "Druida": {
    base: [
      {
        name: "Aspecto do Inverno",
        description: "Você aprende e pode lançar uma magia de convocação ou evocação, arcana ou divina, de qualquer círculo que possa lançar. Além disso, recebe redução de frio 5 e suas magias que causam dano de frio causam +1 ponto de dano por dado.",
      },
      {
        name: "Aspecto do Outono",
        description: "Você aprende e pode lançar uma magia de necromancia, arcana ou divina, de qualquer círculo que possa lançar. Além disso, pode gastar 1 PM para impor uma penalidade de –2 nos testes de resistência de todos os inimigos em alcance curto até o início do seu próximo turno.",
      },
      {
        name: "Aspecto da Primavera",
        description: "Você aprende e pode lançar uma magia de encantamento ou ilusão, arcana ou divina, de qualquer círculo que possa lançar. Além disso, escolha uma quantidade de magias igual ao seu Carisma (mínimo 1). O custo dessas magias é reduzido em −1 PM.",
      },
      {
        name: "Aspecto do Verão",
        description: "Você aprende e pode lançar uma magia de transmutação, arcana ou divina, de qualquer círculo que possa lançar. Além disso, pode gastar 1 PM para cobrir uma de suas armas com chamas até o fim da cena. A arma causa +1d6 pontos de dano de fogo. Sempre que você acertar um ataque com ela, recebe 1 PM temporário. Você pode ganhar um máximo de PM temporários por cena igual ao seu nível e eles desaparecem no final da cena.",
      },
      {
        name: "Aumento de Atributo",
        description: "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
      },
      {
        name: "Companheiro Animal",
        description: "Recebe um parceiro animal à escolha como ajudante, assassino, atirador, combatente, fortão, guardião, perseguidor ou montaria. Ele começa como iniciante, vira veterano no 7º nível e mestre no 15º. Vocês se comunicam por vínculo mental. Se ele morrer, você fica atordoado por uma rodada e pode chamar outro após um dia de prece e meditação. Pode escolher o poder mais vezes para obter animais diferentes, respeitando o limite de parceiros.",
        prerequisites: "Car 1, treinado em Adestramento.",
      },
      {
        name: "Companheiro Animal Aprimorado",
        description: "Escolha um de seus companheiros animais. Ele recebe um segundo tipo, ganhando os bônus de seu nível. Por exemplo, se você tiver um companheiro guardião veterano, pode adicionar o tipo fortão a ele, tornando-o um guardião fortão veterano que concede +3 na Defesa e +1d12 em uma rolagem de dano corpo a corpo.",
        prerequisites: "Companheiro Animal, 6º nível de druida.",
      },
      {
        name: "Companheiro Animal Lendário",
        description: "Escolha um de seus companheiros animais. Esse animal passa a dobrar os bônus concedidos de seu tipo original.",
        prerequisites: "Companheiro Animal, 18º nível de druida.",
      },
      {
        name: "Companheiro Animal Mágico",
        description: "Escolha um de seus companheiros animais. Ele recebe um segundo tipo diferente, entre adepto, destruidor, magivocador ou médico, ganhando os bônus de seu nível.",
        prerequisites: "Companheiro Animal, 8º nível de druida.",
      },
      {
        name: "Coração da Selva",
        description: "A CD para resistir a seus efeitos de veneno aumenta em +2 e estes efeitos causam +1 de perda de vida por dado.",
      },
      {
        name: "Espírito dos Equinócios",
        description: "Você pode gastar 4 PM para ficar em equilíbrio com o mundo. Até o final da cena, quando rola um dado, pode rolar novamente qualquer resultado 1.",
        prerequisites: "Aspecto da Primavera, Aspecto do Outono, 10º nível de druida.",
      },
      {
        name: "Espírito dos Solstícios",
        description: "Você transita entre os extremos do mundo natural. Quando lança uma magia, pode gastar +4 PM para maximizar os efeitos numéricos variáveis dela. Por exemplo, uma magia Curar Ferimentos aprimorada para curar 5d8+5 PV irá curar automaticamente 45 PV, sem a necessidade de rolar dados. Uma magia sem efeitos variáveis não pode ser afetada por este poder.",
        prerequisites: "Aspecto do Inverno, Aspecto do Verão, 10º nível de druida.",
      },
      {
        name: "Força dos Penhascos",
        description: "Você recebe +2 em Fortitude. Quando sofre dano enquanto em contato com o solo ou uma superfície de pedra, pode gastar uma quantidade de PM limitada por sua Sabedoria. Para cada PM gasto, reduz esse dano em 10.",
        prerequisites: "4º nível de druida.",
      },
      {
        name: "Forma Primal",
        description: "Quando usa Forma Selvagem, você pode se transformar em uma fera primal. Você recebe os benefícios de dois tipos de animais (bônus iguais não se acumulam; use o que você quiser de cada tipo).",
        prerequisites: "18º nível de druida.",
      },
      {
        name: "Forma Selvagem",
        description: "Ação completa e 3 PM para assumir forma animal até decidir voltar, ficar inconsciente ou morrer. Não pode falar, empunhar itens nem conjurar, mas mantém benefícios de itens vestidos. Recebe +10 em Enganação contra quem tentar perceber que não é um animal comum.\n\nÁgil: Des +2 e duas armas naturais de 1d6 (ameaça 19). Usar ambas impõe –2 em ataques até o próximo turno.\nResistente: +5 na Defesa, RD 5 e arma natural de 1d6.\nSorrateira: Des +2, tamanho Pequeno e arma natural de 1d4.\nVeloz: Des +2, arma natural de 1d6 e escolha entre deslocamento 15m, escalada 9m ou natação 9m.",
      },
      {
        name: "Forma Selvagem Aprimorada",
        description: "Quando usa Forma Selvagem, você pode gastar 6 PM ao todo para assumir uma forma aprimorada.",
        prerequisites: "Forma Selvagem, 6º nível de druida.",
      },
      {
        name: "Forma Selvagem Superior",
        description: "Quando usa Forma Selvagem, você pode gastar 10 PM ao todo para assumir uma forma superior.",
        prerequisites: "Forma Selvagem Aprimorada, 12º nível de druida.",
      },
      {
        name: "Liberdade da Pradaria",
        description: "Você recebe +2 em Reflexos. Se estiver ao ar livre, sempre que lança uma magia, pode gastar 1 PM para aumentar o alcance dela em um passo (de toque para curto, de curto para médio ou de médio para longo).",
      },
      {
        name: "Magia Natural",
        description: "Em forma selvagem, você pode lançar magias e empunhar catalisadores e esotéricos.",
        prerequisites: "Forma Selvagem.",
      },
      {
        name: "Presas Afiadas",
        description: "A margem de ameaça de suas armas naturais aumenta em +2.",
      },
      {
        name: "Segredos da Natureza",
        description: "Você aprende duas magias de qualquer círculo que possa lançar. Elas devem pertencer às escolas que você sabe usar, mas podem ser arcanas ou divinas. Você pode escolher este poder quantas vezes quiser.",
      },
      {
        name: "Tranquilidade dos Lagos",
        description: "Você recebe +2 em Vontade. Se estiver portando um recipiente com água (não precisa estar empunhando), uma vez por rodada, quando faz um teste de resistência, pode pagar 1 PM para refazer a rolagem.",
      },
    ],
    heroes: [
      {
        name: "Arma Tradicional",
        description: "Quando faz um ataque com uma foice, você pode gastar 2 PM para lançar uma magia de ácido, eletricidade, fogo ou frio com execução de movimento, padrão ou completa como ação livre. Considere que a mão da arma está livre para lançar essa magia.",
        prerequisites: "druida de Arton, 5º nível de druida.",
      },
      {
        name: "Auspício do Crepúsculo",
        description: "Você pode gastar 1 PM para cobrir uma de suas armas com sombras até o fim da cena. A arma causa +1d6 pontos de dano de trevas. Se você estiver sob efeito de escuridão, sempre que acertar um ataque com ela em combate, recebe 5 PV temporários cumulativos.",
        prerequisites: "druida de Tenebra.",
      },
      {
        name: "Auspício da Madrugada",
        description: "Você pode gastar 1 PM para impor uma penalidade de –1 em testes de perícia e na CD de habilidades de criaturas a sua escolha em alcance curto por 1 rodada. Se você estiver sob efeito de escuridão, a penalidade se torna –2.",
        prerequisites: "druida de Tenebra.",
      },
      {
        name: "Auspício da Meia-Noite",
        description: "Você pode gastar uma ação de movimento e 2 PM para aumentar a CD das suas habilidades de druida em +1 até o fim da cena. Se você usar este poder sob efeito de escuridão, o bônus na CD se torna +2.",
        prerequisites: "druida de Tenebra.",
      },
      {
        name: "Banquete Selvagem",
        description: "Se você estiver em forma selvagem e gastar uma ação padrão para devorar um pedaço de uma criatura inconsciente que esteja com 0 PV ou menos (exceto construtos e seres incorpóreos), recebe +2 em Força, +5 em Intimidação e 2 PV temporários por nível até o fim da cena. Se a criatura é do tipo lacaio, ela morre.",
        prerequisites: "druida de Megalokk, Forma Selvagem.",
      },
      {
        name: "Ciclo da Vida",
        description: "Uma vez por cena, você pode gastar uma ação padrão para fazer um cadáver em alcance curto se decompor instantaneamente. Se fizer isso, você recebe +2 pontos de mana por ND que a criatura tinha em vida. Esses PM adicionais duram até o fim do dia.",
      },
      {
        name: "Companheiro Aberrante",
        description: "Escolha um de seus companheiros animais. Ele recebe o tipo aberrante, ganhando os bônus de seu nível. Um parceiro aberrante fornece os benefícios a seguir. Iniciante: uma vez por rodada, você pode gastar 1 PM para disparar um pulso mental contra uma criatura em alcance curto; ela sofre 2d6 pontos de dano psíquico ou perde 1d4 PM, a sua escolha. Veterano: você também pode gastar 2 PM para causar 4d6 pontos de dano ou fazer a criatura perder 2d4 PM. Mestre: você também pode gastar 4 PM para causar 6d6 pontos de dano ou fazer a criatura perder 3d4 PM.",
        prerequisites: "druida de Aharadak, Companheiro Animal, 6º nível de druida.",
      },
      {
        name: "Companheiro Elemental",
        description: "Escolha um de seus companheiros animais. Ele recebe o tipo destruidor, ganhando os bônus de seu nível. Se você possuir o suplemento Ameaças de Arton, em vez disso ele pode se tornar também um parceiro aquin’ne, t’peel, pakk ou terrier (também ganhando o bônus de seu nível).",
        prerequisites: "druida de Arton, Companheiro Animal.",
      },
      {
        name: "Erupção Elemental",
        description: "Se você estiver em forma elemental, pode gastar uma ação de movimento e 2 PM. Se fizer isso, seu próximo ataque com uma arma natural realizado nessa cena afeta todas as criaturas em um cone de 6m (faça um único ataque corpo a corpo e compare o resultado com a Defesa de cada criatura na área) e causa dois dados de dano extras.",
        prerequisites: "Forma Elemental.",
      },
      {
        name: "Força da Natureza",
        description: "Se estiver em forma selvagem, você pode gastar 4 PM para se cobrir de terra e raízes, como um elemental da própria terra, até o fim da cena. Nesse estado, você recebe +4 em um atributo a sua escolha.",
        prerequisites: "Forma Selvagem Superior, 17º nível de druida.",
      },
      {
        name: "Forma Aberrante",
        description: "Quando usa Forma Selvagem, você pode gastar +2 PM para assumir uma forma aberrante. Nessa forma, você conta como se tivesse dois poderes da Tormenta adicionais (exceto para perda de Carisma).",
        prerequisites: "druida de Aharadak, Forma Selvagem.",
      },
      {
        name: "Forma de Cardume",
        description: "Quando usa Forma Selvagem, você pode gastar +1 PM para assumir a forma de um cardume de criaturas anfíbias com duração sustentada. Você recebe imunidade a manobras de combate, sofre apenas metade do dano de armas, pode entrar nos espaços ocupados por inimigos e criaturas no mesmo espaço que você ficam em condição ruim para lançar magias.",
        prerequisites: "druida de Oceano, Forma Selvagem.",
      },
      {
        name: "Forma Elemental",
        description: "Quando usa Forma Selvagem, você pode gastar +2 PM para assumir uma forma elemental. Escolha entre ácido, eletricidade, fogo ou frio. Você recebe imunidade ao tipo de dano escolhido e vulnerabilidade ao tipo oposto. Além disso, o alcance de suas armas naturais aumenta em +1,5m e elas causam dano do tipo escolhido (em vez de seu dano normal).",
        prerequisites: "druida de Arton, Forma Selvagem.",
      },
      {
        name: "Forma Esquelética",
        description: "Quando usa Forma Selvagem, você pode gastar +2 PM para assumir uma forma esquelética. Seu tipo muda para morto-vivo e você recebe redução de corte, frio e perfuração 5 e imunidade a efeitos de cansaço, metabólicos e de veneno. Por fim, você sofre dano por efeitos mágicos de cura de luz (Vontade CD do efeito reduz à metade) e recupera PV com dano de trevas.",
        prerequisites: "druida de Tenebra, Forma Selvagem.",
      },
      {
        name: "Forma Vegetal",
        description: "Quando usa Forma Selvagem, você pode gastar +2 PM para assumir uma forma vegetal. Você recebe RD 5/corte ou fogo e Natureza Vegetal (fica imune a atordoamento e metamorfose, mas é afetado por efeitos que afetem plantas monstruosas — se o efeito não tiver um teste de resistência, você tem direito a um teste de Fortitude).",
        prerequisites: "druida de Allihanna, Forma Selvagem.",
      },
      {
        name: "Instinto Venenoso",
        description: "Você pode usar Sab como atributo-chave de venenos (em vez de Int). Além disso, em Forma Selvagem, pode aplicar venenos de contato em suas armas naturais como ação livre.",
        prerequisites: "Coração da Selva.",
      },
      {
        name: "Metamorfose Instantânea",
        description: "Uma vez por rodada, quando usa Forma Selvagem, você pode gastar +2 PM para usar essa habilidade como ação livre.",
        prerequisites: "Forma Selvagem, 11º nível de druida.",
      },
      {
        name: "Oráculo da Natureza",
        description: "Você pode gastar uma ação de movimento para se conectar com as energias naturais do mundo. Enquanto você permanecer no mesmo lugar, a CD para resistir a suas magias aumenta em +2 e, sempre que você lança uma magia, recebe 2 PM para gastar em aprimoramentos. Se você estiver em um ambiente urbano, a ação necessária para usar este poder muda para completa.",
        prerequisites: "Xamã Místico, 11º nível de druida.",
      },
      {
        name: "Orador dos Elementos",
        description: "Você aprende e pode lançar uma magia de dano de ácido, eletricidade, fogo ou frio, arcana ou divina, de qualquer círculo que possa lançar. Além disso, você pode aprender magias arcanas de ácido, eletricidade, fogo ou frio como se fossem divinas.",
      },
      {
        name: "Proteção Fúngica",
        description: "Você pode gastar 1 PM para cobrir seu corpo de esporos com duração sustentada. Nesse estado, sempre que você sofrer um ataque corpo a corpo de uma criatura adjacente, ela perde 1d8 PV. A cada quatro níveis acima do 1º, você pode gastar +1 PM quando usa este poder para aumentar a perda de vida em +1d8. Veneno.",
        prerequisites: "Coração da Selva.",
      },
      {
        name: "Transformação Repugnante",
        description: "Quando usa Forma Selvagem, você pode gastar +2 PM. Se fizer isso, inimigos em alcance curto sofrem 1d6 pontos de dano psíquico para cada poder da Tormenta que você possui e ficam alquebrados e frustrados (Vontade CD Sab reduz à metade e evita as condições).",
        prerequisites: "Forma Aberrante.",
      },
      {
        name: "Xamã Místico",
        description: "Você recebe +1 PM por nível de druida, pode aprender e lançar magias de uma escola adicional e a CD para resistir a suas magias aumenta em +1.",
        prerequisites: "não possuir Forma Selvagem.",
      },
    ],
  },
  "Guerreiro": {
    base: [
      {
        name: "Ambidestria",
        description: "Se estiver empunhando duas armas (e pelo menos uma delas for leve) e fizer a ação agredir, você pode fazer dois ataques, um com cada arma. Se fizer isso, sofre –2 em todos os testes de ataque até o seu próximo turno.",
        prerequisites: "Des 2.",
      },
      {
        name: "Arqueiro",
        description: "Se estiver usando uma arma de ataque à distância, você soma sua Sabedoria em rolagens de dano (limitado pelo seu nível).",
        prerequisites: "Sab 1.",
      },
      {
        name: "Ataque Reflexo",
        description: "Se um alvo em alcance de seus ataques corpo a corpo ficar desprevenido ou se mover voluntariamente para fora do seu alcance, você pode gastar 1 PM para fazer um ataque corpo a corpo contra esse alvo (apenas uma vez por alvo a cada rodada).",
        prerequisites: "Des 1.",
      },
      {
        name: "Aumento de Atributo",
        description: "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
      },
      {
        name: "Bater e Correr",
        description: "Quando faz uma investida, você pode continuar se movendo após o ataque, até o limite de seu deslocamento. Se gastar 2 PM, pode fazer uma investida sobre terreno difícil e sem sofrer a penalidade de Defesa.",
      },
      {
        name: "Destruidor",
        description: "Quando causa dano com uma arma corpo a corpo de duas mãos, você pode rolar novamente qualquer resultado 1 ou 2 da rolagem de dano da arma.",
        prerequisites: "For 1.",
      },
      {
        name: "Esgrimista",
        description: "Quando usa uma arma corpo a corpo leve ou ágil, você soma sua Inteligência em rolagens de dano (limitado pelo seu nível).",
        prerequisites: "Int 1.",
      },
      {
        name: "Especialização em Arma",
        description: "Escolha uma arma. Você recebe +2 em rolagens de dano com essa arma. Você pode escolher este poder outras vezes para armas diferentes.",
      },
      {
        name: "Especialização em Armadura",
        description: "Você recebe redução de dano 5 se estiver usando uma armadura pesada.",
        prerequisites: "12º nível de guerreiro.",
      },
      {
        name: "Golpe de Raspão",
        description: "Uma vez por rodada, quando erra um ataque, você pode gastar 2 PM. Se fizer isso, causa metade do dano que causaria (ignorando efeitos que se aplicariam caso o ataque acertasse).",
      },
      {
        name: "Golpe Demolidor",
        description: "Quando usa a manobra quebrar ou ataca um objeto, você pode gastar 2 PM para ignorar a redução de dano dele.",
      },
      {
        name: "Golpe Pessoal",
        description: "Crie um golpe para uma arma específica. Some os custos dos efeitos escolhidos, com mínimo de 1 PM. Ao subir de nível, pode refazer o golpe e trocar de arma. Pode escolher o poder mais vezes para criar outros golpes. O custo total dos golpes na rodada respeita seu limite de PM.\n\nEfeitos do Livro Básico\nAmplo (+3 PM): um ataque contra todas as outras criaturas em alcance curto.\nAtordoante (+2 PM): alvo ferido fica atordoado por uma rodada (Fort CD For evita), uma vez por cena.\nBrutal (+1 PM): um dado de dano adicional.\nConjurador (custo da magia +1 PM): se acertar, lança como ação livre uma magia escolhida de 1º ou 2º círculo que afete o alvo ou a área do impacto.\nDestruidor (+2 PM): +1 no multiplicador de crítico.\nDistante (+1 PM): aumenta o alcance em um passo.\nElemental (+2 PM): +2d6 de ácido, eletricidade, fogo ou frio. Pode repetir para acrescentar mais dados.\nImpactante (+1 PM): empurra 1,5m por 10 pontos de dano, arredondando para baixo.\nLetal (+2 PM): +2 na margem de ameaça. Se escolhido duas vezes, o total sobe para +5.\nPenetrante (+1 PM): ignora 10 de RD.\nPreciso (+1 PM): rola dois dados no ataque e usa o melhor.\nQualquer Arma (+1 PM): aceita qualquer tipo de arma.\nRicocheteante (+1 PM): sua arma de arremesso retorna após o ataque.\nTeleguiado (+1 PM): ignora camuflagem leve e cobertura leve.\nLento (–2 PM): exige ação completa.\nPerto da Morte (–2 PM): exige no máximo um quarto dos PV.\nSacrifício (–2 PM): perde 10 PV ao usar o golpe.",
        prerequisites: "5º nível de Guerreiro.",
      },
      {
        name: "Ímpeto",
        description: "Você pode gastar 1 PM para aumentar seu deslocamento em +6m por uma rodada.",
      },
      {
        name: "Mestre em Arma",
        description: "Escolha uma arma. Com esta arma, seu dano aumenta em um passo e você pode gastar 2 PM para rolar novamente um teste de ataque recém realizado.",
        prerequisites: "Especialização em Arma com a arma escolhida, 12º nível de guerreiro.",
      },
      {
        name: "Planejamento Marcial",
        description: "Uma vez por dia, você pode gastar uma hora e 3 PM para escolher um poder de guerreiro ou de combate cujos pré-requisitos cumpra. Você recebe os benefícios desse poder até o próximo dia.",
        prerequisites: "treinado em Guerra, 10º nível de guerreiro.",
      },
      {
        name: "Romper Resistências",
        description: "Quando faz um Ataque Especial, você pode gastar 1 PM adicional para ignorar 10 pontos de redução de dano.",
      },
      {
        name: "Solidez",
        description: "Se estiver usando um escudo, você aplica o bônus na Defesa recebido pelo escudo em testes de resistência.",
      },
      {
        name: "Tornado de Dor",
        description: "Você pode gastar uma ação padrão e 2 PM para desferir uma série de golpes giratórios. Faça um ataque corpo a corpo e compare-o com a Defesa de cada inimigo em seu alcance natural. Então faça uma rolagem de dano com um bônus cumulativo de +2 para cada acerto e aplique-a em cada inimigo atingido.",
        prerequisites: "6º nível de guerreiro.",
      },
      {
        name: "Valentão",
        description: "Você recebe +2 em testes de ataque e rolagens de dano contra oponentes caídos, desprevenidos, flanqueados ou indefesos.",
      },
    ],
    heroes: [
      {
        name: "Análise Tática",
        description: "Você recebe +2 em Guerra e pode fazer testes dessa perícia para identificar criatura contra humanoides (veja Misticismo em Tormenta20, p. 121).",
        prerequisites: "treinado em Guerra.",
      },
      {
        name: "Arremesso de Investida",
        description: "Quando faz uma investida, você pode gastar 1 PM para realizar um ataque à distância adicional com uma arma de arremesso contra o alvo da investida.",
      },
      {
        name: "Bloqueio Brutal",
        description: "Uma vez por rodada, quando é atingido por um ataque, você pode gastar 2 PM para fazer uma rolagem de dano corpo a corpo e subtrair o resultado dessa rolagem do dano causado pelo ataque.",
        prerequisites: "For 5.",
      },
      {
        name: "Corte Ágil",
        description: "Uma vez por rodada, quando faz um ataque com uma arma ágil ou leve, você pode gastar 1 PM para se mover até metade do seu deslocamento antes ou depois de fazer o ataque. Esse movimento não ativa reações dos inimigos (como de Ataque Reflexo).",
        prerequisites: "Des 1.",
      },
      {
        name: "Criar Oportunidade",
        description: "Quando você ou um aliado em alcance curto atacar uma criatura sob efeito do seu Xadrez de Batalha, você pode gastar 1 PM para que esse ataque cause +1d10 pontos de dano.",
        prerequisites: "Xadrez de Batalha.",
      },
      {
        name: "Defesa Estratégica",
        description: "Você soma sua Inteligência na Defesa, limitada pelo seu nível.",
        prerequisites: "Int 1.",
      },
      {
        name: "Determinação Inabalável",
        description: "Enquanto estiver com metade dos seus pontos de vida ou menos, você recebe +2 em testes de resistência e o custo de sua habilidade Durão diminui em –1 PM.",
        prerequisites: "11º nível de guerreiro.",
      },
      {
        name: "Estrategista Inspirador",
        description: "Em seu primeiro turno de um combate, você pode gastar uma ação padrão e fazer um teste de Guerra. Se fizer isso, para cada 10 pontos no resultado do teste, você e seus aliados em alcance curto recebem 1 PM temporário. Esses PM temporários desaparecem no fim da cena.",
        prerequisites: "treinado em Guerra.",
      },
      {
        name: "Executor",
        description: "Você recebe +1d6 nas rolagens de dano contra criaturas que estejam com menos da metade dos pontos de vida. A cada quatro níveis além do 1º, esse dano extra aumenta em um passo.",
      },
      {
        name: "Fender Defesas",
        description: "Quando você acerta um ataque usando Ataque Especial, a criatura sofre uma penalidade na Defesa igual ao total de PM gastos nessa habilidade por 1 rodada.",
      },
      {
        name: "Inércia do Aço",
        description: "Quando acerta um ataque com uma arma de duas mãos em uma criatura, você pode gastar 3 PM para causar metade do dano desse ataque a cada inimigo adjacente a essa criatura.",
        prerequisites: "5º nível de guerreiro.",
      },
      {
        name: "Investida Ricochete",
        description: "Uma vez por rodada, quando faz uma investida e acerta o ataque, você pode gastar 2 PM para atacar outra criatura que você consiga alcançar como parte dessa investida.",
        prerequisites: "Bater e Correr, 5º nível de guerreiro.",
      },
      {
        name: "Manobra Dupla",
        description: "Uma vez por rodada, quando faz uma manobra de combate usando uma arma versátil, você pode pagar 1 PM para executar uma manobra diferente extra.",
      },
      {
        name: "Mente Disciplinada",
        description: "Sempre que você é afetado por uma habilidade de um aliado que fornece um bônus numérico em testes de perícia, rolagens de dano ou na Defesa, para você esse bônus aumenta em +1.",
        prerequisites: "6º nível de guerreiro.",
      },
      {
        name: "Operações Combinadas",
        description: "Quando usa Ordens de Engajamento, você pode gastar +3 PM. Se fizer isso, pode atacar junto do aliado e, se um de vocês usar habilidades com custo em PM que forneçam bônus a esse ataque ou a seu dano, o outro também é afetado (apenas se isso for aplicável ao ataque).",
        prerequisites: "Ordens de Engajamento, 14º nível de guerreiro.",
      },
      {
        name: "Ordens de Engajamento",
        description: "Uma vez por rodada, quando acerta um ataque em uma criatura sob efeito do seu Xadrez de Batalha, você pode gastar 2 PM para que um aliado em alcance curto possa fazer um ataque contra essa criatura.",
        prerequisites: "Criar Oportunidade, 11º nível de guerreiro.",
      },
      {
        name: "Recuperar Fôlego",
        description: "Uma vez por cena, se estiver com 0 PM, você pode gastar uma ação de movimento para recuperar 1d8 PM.",
      },
      {
        name: "Resiliência Marcial",
        description: "Sempre que sofrer dano letal, você recebe redução de dano 1 cumulativa (limitada pelo seu nível). Esse efeito dura até o fim da cena ou até você recuperar pontos de vida de qualquer forma.",
        prerequisites: "4º nível de guerreiro.",
      },
      {
        name: "Soldado de Infantaria",
        description: "Você recebe +3m em seu deslocamento e seu limite de carga aumenta em 6 espaços.",
      },
      {
        name: "Velho de Guerra",
        description: "Seus olhos já viram muito e você não se abala facilmente. Você recebe +5 em Intimidação e imunidade a medo. Além disso, uma vez por cena pode gastar 5 PM para evitar completamente um efeito qualquer (ataque, magia etc.) usado contra você por outra criatura. Se o efeito for de área ou tiver outros alvos, continua funcionando normalmente contra eles.",
        prerequisites: "17º nível de guerreiro.",
      },
      {
        name: "Xadrez de Batalha",
        description: "Você pode gastar uma ação de movimento e 1 PM para analisar um oponente em alcance curto. Se fizer isso, você recebe +2 na Defesa e em testes de Reflexos contra essa criatura até o fim da cena. Esse bônus aumenta em +1 para cada outro poder que você possua que tenha Xadrez de Batalha como pré-requisito.",
        prerequisites: "treinado em Guerra.",
      },
    ],
  },
  "Inventor": {
    base: [
      {
        name: "Agite Antes de Usar",
        description: "Quando usa um preparado alquímico que cause dano, você pode gastar uma quantidade de PM a sua escolha (limitado por sua Inteligência). Para cada PM que gastar, o item causa um dado extra de dano do mesmo tipo.",
        prerequisites: "treinado em Ofício (alquimista).",
      },
      {
        name: "Ajuste de Mira",
        description: "Você pode gastar uma ação padrão e uma quantidade de PM a sua escolha (limitado pela sua Inteligência) para aprimorar uma arma de ataque à distância. Para cada PM que gastar, você recebe +1 em rolagens de dano com a arma até o final da cena.",
        prerequisites: "Balística.",
      },
      {
        name: "Alquimista de Batalha",
        description: "Quando usa um preparado alquímico ou poção que cause dano, você soma sua Inteligência na rolagem de dano.",
        prerequisites: "Alquimista Iniciado.",
      },
      {
        name: "Alquimista Iniciado",
        description: "Você recebe um livro de fórmulas e pode fabricar poções com fórmulas que conheça de 1º e 2º círculos. Veja as páginas 333 e 341 para as regras de poções.",
        prerequisites: "Int 1, Sab 1, treinado em Ofício (alquimista).",
      },
      {
        name: "Armeiro",
        description: "Você recebe proficiência com armas marciais corpo a corpo. Quando empunha uma arma corpo a corpo, pode usar sua Inteligência em vez de Força nos testes de ataque e rolagens de dano.",
        prerequisites: "treinado em Luta e Ofício (armeiro).",
      },
      {
        name: "Ativação Rápida",
        description: "Ao ativar uma engenhoca com ação padrão, você pode pagar 2 PM para ativá-la com uma ação de movimento, em vez disto.",
        prerequisites: "Engenhoqueiro, 7º nível de inventor.",
      },
      {
        name: "Aumento de Atributo",
        description: "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
      },
      {
        name: "Autômato",
        description: "Você fabrica um autômato, um construto que obedece a seus comandos. Ele é um parceiro iniciante de um tipo a sua escolha entre ajudante, assassino, atirador, combatente, guardião, montaria ou vigilante. No 7º nível, ele muda para veterano e, no 15º nível, para mestre. Se o autômato for destruído, você pode fabricar um novo com uma semana de trabalho e T$ 100.",
        prerequisites: "Engenhoqueiro.",
      },
      {
        name: "Autômato Prototipado",
        description: "Você pode gastar uma ação padrão e 2 PM para ativar uma melhoria experimental em seu autômato. Role 1d6. Em um resultado 2 a 6, você aumenta o nível de parceiro do autômato em um passo (até mestre), ou concede a ele a habilidade iniciante de outro de seus tipos, até o fim da cena. Em um resultado 1, o autômato enguiça como uma engenhoca.",
        prerequisites: "Autômato.",
      },
      {
        name: "Balística",
        description: "Você recebe proficiência com armas marciais de ataque à distância ou com armas de fogo. Quando usa uma arma de ataque à distância, pode usar sua Inteligência em vez de Destreza nos testes de ataque (e, caso possua o poder Estilo de Disparo, nas rolagens de dano).",
        prerequisites: "treinado em Pontaria e Ofício (armeiro).",
      },
      {
        name: "Blindagem",
        description: "Você pode usar sua Inteligência na Defesa quando usa armadura pesada. Se fizer isso, não pode somar sua Destreza, mesmo que outras habilidades ou efeitos permitam isso.",
        prerequisites: "Couraceiro, 8º nível de inventor.",
      },
      {
        name: "Cano Raiado",
        description: "Quando usa uma arma de disparo feita por você mesmo, ela recebe +1 na margem de ameaça.",
        prerequisites: "Balística, 5º nível de inventor.",
      },
      {
        name: "Catalisador Instável",
        description: "Você pode gastar uma ação completa e 3 PM para fabricar um preparado alquímico ou poção cuja fórmula conheça instantaneamente. O custo do item é reduzido à metade e você não precisa fazer o teste de Ofício (alquimista), mas ele só dura até o fim da cena.",
        prerequisites: "Alquimista Iniciado.",
      },
      {
        name: "Chutes e Palavrões",
        description: "Uma vez por rodada, você pode pagar 1 PM para repetir um teste de Ofício (engenhoqueiro) recém realizado para ativar uma engenhoca.",
        prerequisites: "Engenhoqueiro.",
      },
      {
        name: "Conhecimento de Fórmulas",
        description: "Você aprende três fórmulas de quaisquer círculos que possa aprender. Você pode escolher este poder quantas vezes quiser.",
        prerequisites: "Alquimista Iniciado.",
      },
      {
        name: "Couraceiro",
        description: "Você recebe proficiência com armaduras pesadas e escudos. Quando usa armadura, pode usar sua Inteligência em vez de Destreza na Defesa (mas continua não podendo somar um atributo na Defesa quando usa armadura pesada).",
        prerequisites: "treinado em Ofício (armeiro).",
      },
      {
        name: "Engenhoqueiro",
        description: "Você pode fabricar engenhocas. Veja as regras para isso na página 70.",
        prerequisites: "Int 3, treinado em Ofício (engenhoqueiro).",
      },
      {
        name: "Farmacêutico",
        description: "Quando usa um item alquímico que cure pontos de vida, você pode gastar uma quantidade de PM a sua escolha (limitado por sua Inteligência). Para cada PM que gastar, o item cura um dado extra do mesmo tipo.",
        prerequisites: "Sab 1, treinado em Ofício (alquimista).",
      },
      {
        name: "Ferreiro",
        description: "Quando usa uma arma corpo a corpo feita por você mesmo, o dano dela aumenta em um passo.",
        prerequisites: "Armeiro, 5º nível de inventor.",
      },
      {
        name: "Granadeiro",
        description: "Você pode arremessar itens alquímicos e poções em alcance médio. Você pode usar sua Inteligência em vez de Destreza para calcular a CD do teste de resistência desses itens.",
        prerequisites: "Alquimista de Batalha.",
      },
      {
        name: "Homúnculo",
        description: "Você possui um homúnculo, uma criatura Minúscula feita de alquimia. Vocês podem se comunicar telepaticamente em alcance longo e ele obedece a suas ordens, mas ainda está limitado ao que uma criatura de seu tamanho pode fazer. Um homúnculo é um parceiro ajudante iniciante. Você pode perder 1d6 pontos de vida para seu homúnculo assumir uma forma capaz de protegê-lo e se tornar também um parceiro guardião iniciante até o fim da cena.",
        prerequisites: "Alquimista Iniciado.",
      },
      {
        name: "Invenção Potente",
        description: "Quando usa um item ou engenhoca fabricado por você mesmo, você pode pagar 1 PM para aumentar em +2 a CD para resistir a ele.",
      },
      {
        name: "Maestria em Perícia",
        description: "Escolha um número de perícias treinadas igual a sua Inteligência, exceto bônus temporários. Com essas perícias, você pode gastar 1 PM para escolher 10 em qualquer situação, exceto testes de ataque.",
      },
      {
        name: "Manutenção Eficiente",
        description: "A quantidade de engenhocas que você pode manter aumenta em +3. Além disso, cada engenhoca passa a ocupar meio espaço.",
        prerequisites: "Engenhoqueiro, 5º nível de inventor.",
      },
      {
        name: "Mestre Alquimista",
        description: "Você pode fabricar poções com fórmulas que conheça de qualquer círculo.",
        prerequisites: "Int 3, Sab 3, Alquimista Iniciado, 10º nível de inventor.",
      },
      {
        name: "Mestre Cuca",
        description: "Todas as comidas que você cozinha têm seu bônus numérico aumentado em +1.",
        prerequisites: "treinado em Ofício (cozinheiro).",
      },
      {
        name: "Mistura Fervilhante",
        description: "Quando usa um item alquímico ou poção, você pode gastar 2 PM para dobrar a área de efeito dele.",
        prerequisites: "Alquimista Iniciado, 5º nível de inventor.",
      },
      {
        name: "Oficina de Campo",
        description: "Você pode gastar uma hora e 2 PM para fazer a manutenção do equipamento de seu grupo. Cada membro do grupo escolhe uma arma, armadura ou escudo para manutenção. Armas recebem +1 em testes de ataque, armaduras e escudos aumentam seu bônus na Defesa em +1. Os benefícios duram um dia.",
        prerequisites: "treinado em Ofício (armeiro).",
      },
      {
        name: "Pedra de Amolar",
        description: "Você pode gastar uma ação de movimento e uma quantidade de PM a sua escolha (limitado por sua Inteligência) para aprimorar uma arma corpo a corpo que esteja empunhando. Para cada PM que gastar, você recebe +1 em rolagens de dano com a arma até o final da cena.",
        prerequisites: "Armeiro.",
      },
      {
        name: "Síntese Rápida",
        description: "Quando fabrica um item alquímico ou poção, você pode fabricar o dobro de doses no mesmo tempo (pagando o custo de matéria-prima de cada uma).",
        prerequisites: "Alquimista Iniciado.",
      },
    ],
    heroes: [
      {
        name: "Alquimista Exímio",
        description: "Quando você usa um preparado alquímico ou uma poção, a CD para resistir a ele aumenta em +2 e, se ele causar dano ou recuperar PV ou PM, esse efeito aumenta em +1 por dado.",
        prerequisites: "Alquimista Iniciado.",
      },
      {
        name: "Alterar Programação",
        description: "Você pode gastar uma ação completa e 3 PM para alterar a programação de um construto não inteligente (Int –4 ou menor) adjacente. Faça um teste de Ofício (artesão) oposto ao teste de Vontade do construto. Se você vencer, ele fica confuso por 1 rodada e vulnerável. Se for um lacaio, em vez disso fica sob seu controle até o fim da aventura (veja Domar Criatura, p. 17). Você só pode controlar um construto dessa forma por vez e cada construto só pode ser alvo deste poder uma vez por cena.",
        prerequisites: "treinado em Ofício (artesão).",
      },
      {
        name: "Aparato Personalizado",
        description: "O primeiro aparato de cada uma de suas engenhocas não aumenta a CD para ativá-la.",
        prerequisites: "Engenhoqueiro.",
      },
      {
        name: "Armadura Avançada",
        description: "Quando ativa uma engenhoca acoplada, você recebe um bônus no teste de ativação igual ao número de melhorias da armadura. Além disso, você pode gastar 4 PM para ativar uma engenhoca acoplada como ação livre (apenas se sua ativação for ação de movimento, padrão ou completa).",
        prerequisites: "Armadura Mecanizada, 7º nível de inventor.",
      },
      {
        name: "Armadura Mecanizada",
        description: "Você pode gastar T$ 100 e 1 dia de trabalho para acoplar uma engenhoca em sua armadura. Armaduras leves podem ter uma engenhoca acoplada e armaduras pesadas podem ter até três. Uma engenhoca acoplada não conta em seu limite de itens vestidos e não precisa ser empunhada.",
        prerequisites: "Engenhoqueiro.",
      },
      {
        name: "Artesão Criativo",
        description: "Você pode usar Ofício (artesão) no lugar de qualquer outro Ofício para qualquer fim (como pré-requisitos, por exemplo).",
        prerequisites: "treinado em Ofício (artesão).",
      },
      {
        name: "Autômato Alquímico",
        description: "Seu autômato pode armazenar itens alquímicos e poções, com uma capacidade de carga igual à sua Inteligência. Além disso, uma vez por rodada, você pode gastar 1 PM para usar um desses itens como uma ação livre.",
        prerequisites: "Autômato.",
      },
      {
        name: "Autômato Engenhocado",
        description: "Você pode gastar T$ 100 e 1 dia de trabalho para acoplar em seu autômato uma engenhoca que simule uma magia de 1º círculo com alvo 1 criatura ou objeto, ou que afete uma área. Uma vez por rodada, se o autômato estiver em alcance curto, você pode gastar +2 PM para ativar essa engenhoca como uma ação de movimento, tendo como origem o autômato.",
        prerequisites: "Autômato Prototipado.",
      },
      {
        name: "Catalisador Experimental",
        description: "Quando ativa uma engenhoca, você pode usar um catalisador e aplicar seus efeitos a ela.",
        prerequisites: "Engenhoqueiro, 5º nível de inventor.",
      },
      {
        name: "Estilista",
        description: "Se estiver vestindo um item de vestuário feito por você mesmo, o bônus em perícias fornecido por ele aumenta em +1 e se aplica também a testes de Diplomacia e Enganação com criaturas inteligentes (Int –3 ou maior).",
        prerequisites: "Car 1, treinado em Ofício (alfaiate).",
      },
      {
        name: "Explicação Científica",
        description: "Você pode gastar uma ação de movimento e uma quantidade de PM limitada pela sua Inteligência para receber resistência a magia igual aos PM gastos até o fim da cena.",
        prerequisites: "5º nível de inventor.",
      },
      {
        name: "Explorar Fraqueza",
        description: "Quando usa Encontrar Fraqueza em um inimigo, você também ignora 5 pontos da redução de dano dele até o fim da cena.",
        prerequisites: "Encontrar Fraqueza.",
      },
      {
        name: "Farmácia Mágica",
        description: "Você pode usar Farmacêutico em poções de cura.",
        prerequisites: "Alquimista Iniciado, Farmacêutico.",
      },
      {
        name: "Forçar a Calibragem",
        description: "Quando faz um teste para ativar uma engenhoca, você pode sofrer uma penalidade de –5 nesse teste para aumentar a CD para resistir à engenhoca em +2.",
        prerequisites: "Engenhoqueiro.",
      },
      {
        name: "Galvanização",
        description: "Você pode gastar uma ação padrão para adicionar um material especial a um item adequado (isso não conta no limite de melhorias do item e se acumula com outros materiais especiais). O preço do material é reduzido a 5% do normal e você não precisa fazer o teste de Ofício para aplicá-lo, mas ele só dura até o fim da cena.",
        prerequisites: "treinado em Ofício (artesão).",
      },
      {
        name: "Gênio Inovador",
        description: "Você entende o mundo de forma diferente, e sua capacidade de inovar é quase ilimitada. Você pode usar Inteligência como atributo-chave de até duas perícias a sua escolha (em vez do atributo normal). Além disso, quando fabrica um item superior, você pode adicionar uma melhoria extra gratuita, que não conta no limite (por exemplo, por T$ +6.000, adiciona cinco melhorias, em vez de quatro). Por fim, os itens que você fabrica podem ter dois materiais especiais diferentes (em vez de apenas um).",
        prerequisites: "17º nível de inventor.",
      },
      {
        name: "Golpe de Gênio",
        description: "Uma vez por aventura (ou uma vez por mês, de acordo com o mestre), você pode usar Engenhosidade duas vezes em um mesmo teste, ou pode fabricar um item superior ou mágico com uma semana de trabalho (em vez de um mês).",
        prerequisites: "11º nível de inventor.",
      },
      {
        name: "Infusão Distante",
        description: "Quando usa um item alquímico ou uma poção que normalmente afetaria apenas um alvo adjacente, você pode gastar 1 PM para afetar um alvo em alcance curto. Se tiver o poder Granadeiro, em vez disso você afeta um alvo em alcance médio.",
        prerequisites: "Alquimista Iniciado.",
      },
      {
        name: "Oficina Esotérica",
        description: "Você pode usar Oficina de Campo em itens esotéricos, poções e pergaminhos. Itens esotéricos aumentam o limite de PM para magias em +1, poções rendem duas doses (a segunda dose deve ser consumida até o fim do dia) e pergaminhos permitem gastar +1 PM em aprimoramentos (mesmo que o usuário não conheça a magia).",
        prerequisites: "treinado em Misticismo, Oficina de Campo.",
      },
      {
        name: "Saraivada Alquímica",
        description: "Quando usa um preparado alquímico ou uma poção de dano, você pode gastar 2 PM e uma dose extra do mesmo item para aumentar o dano causado em 50%.",
        prerequisites: "Granadeiro, 7º nível de inventor.",
      },
    ],
  },
  "Ladino": {
    base: [
      {
        name: "Assassinar",
        description: "Você pode gastar uma ação de movimento e 3 PM para analisar uma criatura em alcance curto. Até o fim de seu próximo turno, seu primeiro Ataque Furtivo que causar dano a ela tem seus dados de dano extras dessa habilidade dobrados.",
        prerequisites: "5º nível de ladino.",
      },
      {
        name: "Aumento de Atributo",
        description: "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
      },
      {
        name: "Contatos no Submundo",
        description: "Quando chega em uma comunidade equivalente a uma vila ou maior, você pode gastar 2 PM para fazer um teste de Carisma (CD 10). Se passar, enquanto estiver nessa comunidade, recebe +5 em testes de Investigação para interrogar, pode comprar itens mundanos, poções e pergaminhos com 20% de desconto (não cumulativo com barganha e outros descontos) e, de acordo com o mestre, tem acesso a itens e serviços proibidos (como armas de pólvora e venenos).",
      },
      {
        name: "Emboscar",
        description: "Na primeira rodada de cada combate, você pode gastar 2 PM para executar uma ação padrão adicional em seu turno.",
        prerequisites: "treinado em Furtividade.",
      },
      {
        name: "Escapista",
        description: "Você recebe +5 em testes de Acrobacia para escapar, passar por espaço apertado e passar por inimigo e em testes para resistir a efeitos de movimento.",
      },
      {
        name: "Fuga Formidável",
        description: "Você pode gastar uma ação completa e 1 PM para analisar o lugar no qual está (um castelo, um porto, a praça de uma cidade...). Até o fim da cena, recebe +3m em seu deslocamento, +5 em Acrobacia e Atletismo e ignora penalidades em movimento por terreno difícil. Você perde esses benefícios se fizer uma ação que não seja diretamente relacionada a fugir. Por exemplo, você só pode atacar um inimigo se ele estiver bloqueando seu caminho, agarrando-o etc. Você pode fazer ações para ajudar seus aliados, mas apenas se eles estiverem tentando escapar.",
        prerequisites: "Int 1.",
      },
      {
        name: "Gatuno",
        description: "Você recebe +2 em Atletismo. Quando escala, não fica desprevenido e avança seu deslocamento normal, em vez de metade dele.",
      },
      {
        name: "Ladrão Arcano",
        description: "Quando causa dano com um ataque furtivo em uma criatura capaz de lançar magias, você pode “roubar” uma magia que já a tenha visto lançar. Você precisa pagar 1 PM por círculo da magia e pode roubar magias de até 4º círculo. Até o fim da cena, você pode lançar a magia roubada (atributo-chave Inteligência).",
        prerequisites: "Roubo de Mana, 13º nível de ladino.",
      },
      {
        name: "Mão na Boca",
        description: "Você recebe +2 em testes de agarrar. Quando acerta um ataque furtivo contra uma criatura desprevenida, você pode fazer um teste de agarrar como uma ação livre. Se agarrar a criatura, ela não poderá falar enquanto estiver agarrada.",
        prerequisites: "treinado em Luta.",
      },
      {
        name: "Mãos Rápidas",
        description: "Uma vez por rodada, ao fazer um teste de Ladinagem para abrir fechaduras, ocultar item, punga ou sabotar, você pode pagar 1 PM para fazê-lo como uma ação livre.",
        prerequisites: "Des 2, treinado em Ladinagem.",
      },
      {
        name: "Mente Criminosa",
        description: "Você soma sua Inteligência em Ladinagem e Furtividade.",
        prerequisites: "Int 1.",
      },
      {
        name: "Oportunismo",
        description: "Uma vez por rodada, quando um inimigo adjacente sofre dano de um de seus aliados, você pode gastar 2 PM para fazer um ataque corpo a corpo contra este inimigo.",
        prerequisites: "6º nível de ladino.",
      },
      {
        name: "Rolamento Defensivo",
        description: "Sempre que sofre dano, você pode gastar 2 PM para reduzir esse dano à metade. Após usar este poder, você fica caído.",
        prerequisites: "treinado em Reflexos.",
      },
      {
        name: "Roubo de Mana",
        description: "Quando você causa dano com um ataque furtivo, para cada 1d6 de dano de seu ataque furtivo, você recebe 1 PM temporário e a criatura perde 1 ponto de mana (se tiver). Você só pode usar este poder uma vez por cena contra uma mesma criatura.",
        prerequisites: "Truque Mágico, 7º nível de ladino.",
      },
      {
        name: "Saqueador de Tumbas",
        description: "Você recebe +5 em testes de Investigação para encontrar armadilhas e em testes de resistência contra elas. Além disso, gasta uma ação padrão para desabilitar mecanismos, em vez de 1d4 rodadas (veja a perícia Ladinagem).",
      },
      {
        name: "Sombra",
        description: "Você recebe +2 em Furtividade, não sofre penalidade em testes de Furtividade por se mover no seu deslocamento normal e reduz a penalidade por atacar e fazer outras ações chamativas para –10.",
        prerequisites: "treinado em Furtividade.",
      },
      {
        name: "Truque Mágico",
        description: "Você aprende e pode lançar uma magia arcana de 1º círculo a sua escolha, pagando seu custo normal em PM. Seu atributo-chave para esta magia é Inteligência. Você pode escolher este poder quantas vezes quiser.",
        prerequisites: "Int 1.",
      },
      {
        name: "Velocidade Ladina",
        description: "Uma vez por rodada, você pode gastar 2 PM para realizar uma ação de movimento adicional em seu turno.",
        prerequisites: "Des 2, treinado em Iniciativa.",
      },
      {
        name: "Veneno Persistente",
        description: "Quando aplica uma dose de veneno a uma arma, este veneno dura por três ataques (em vez de apenas um).",
        prerequisites: "Veneno Potente, 8º nível de ladino.",
      },
      {
        name: "Veneno Potente",
        description: "A CD para resistir aos venenos que você usa aumenta em +5.",
        prerequisites: "treinado em Ofício (alquimista).",
      },
    ],
    heroes: [
      {
        name: "Ameaça Brutal",
        description: "Se fizer um teste de Intimidação para assustar uma criatura na qual tenha causado dano desde a última rodada, você recebe +5 no teste e ela fica apavorada se você passar por 5 ou mais (em vez de 10 ou mais).",
      },
      {
        name: "Assassino em Série",
        description: "Você pode gastar 2 PM para usar Ataque Furtivo uma segunda vez na rodada.",
        prerequisites: "11º nível de ladino.",
      },
      {
        name: "Ataque Furtivo Letal",
        description: "Quando você faz um ataque furtivo, sempre que rolar o resultado máximo ou um ponto abaixo em um dado da habilidade (por exemplo, um 5 ou 6 ao rolar 1d6), role um dado extra.",
        prerequisites: "5º nível de ladino.",
      },
      {
        name: "Bombardeiro Furtivo",
        description: "Você pode usar Ataque Furtivo ao utilizar preparados alquímicos de dano.",
        prerequisites: "treinado em Ofício (alquimista).",
      },
      {
        name: "Chefe de Gangue",
        description: "Seus capangas podem usar Ataque Furtivo +1d6 e Evasão, e podem fazer testes de Reflexos usando o seu valor nessa perícia.",
        prerequisites: "5º nível de ladino.",
      },
      {
        name: "Conhecimento Anatômico",
        description: "Contra humanoides, os dados do seu Ataque Furtivo aumentam em um passo.",
        prerequisites: "treinado em Cura.",
      },
      {
        name: "Enganar os Olhos",
        description: "Quando você faz um teste de Acrobacia para passar por inimigo, a criatura o considera invisível por 1 rodada (Reflexos CD Des evita).",
      },
      {
        name: "Finta Acrobática",
        description: "Você soma sua Destreza em testes de Enganação para fintar.",
        prerequisites: "treinado em Acrobacia e Enganação.",
      },
      {
        name: "Improvisação Arcana",
        description: "Quando passa em um teste de Misticismo para lançar uma magia arcana que não conhece de um pergaminho, para cada 2 pontos pelos quais seu teste superar a CD, você pode gastar 1 PM em aprimoramentos da magia.",
        prerequisites: "treinado em Misticismo.",
      },
      {
        name: "Investida Rasteira",
        description: "Se você acertar um ataque corpo a corpo contra uma criatura que sofreu uma investida desde a última rodada, ela fica desprevenida por 1 rodada e caída (Reflexos CD Des evita).",
      },
      {
        name: "Mestre Assassino",
        description: "Quando usa Assassinar, você pode gastar +2 PM para: • Usar esse poder como uma ação livre. • Rolar dois dados no teste de ataque contra a criatura analisada e usar o melhor resultado. • Ignorar a imunidade a acertos críticos da criatura analisada. Você pode usar quantos desses modificadores quiser (desde que pague por eles!). Assim, se gastar +6 PM, você usa Assassinar como ação livre, rola dois dados no teste de ataque e afeta criaturas imunes.",
        prerequisites: "treinado em Cura e Percepção, Assassinar, Ataque Furtivo Letal, 11º nível de ladino.",
      },
      {
        name: "Mestre Envenenador",
        description: "Quando afeta uma criatura com um veneno, você pode gastar +2 PM para: • Aumentar quaisquer efeitos do veneno em mais um dado do mesmo tipo. • Aumentar a CD para resistir ao veneno em +5. • Ignorar a imunidade a venenos da criatura. Você pode usar quantos desses modificadores quiser.",
        prerequisites: "treinado em Cura, Veneno Persistente, 11º nível de ladino.",
      },
      {
        name: "Papo Furado",
        description: "Quando você passa em um teste de Diplomacia contra uma criatura, se passar também em um teste de Enganação contra ela até o fim do seu próximo turno, a atitude da criatura em relação a você melhora em uma categoria.",
        prerequisites: "treinado em Diplomacia e Enganação.",
      },
      {
        name: "Precisão Furtiva",
        description: "O alcance do seu Ataque Furtivo aumenta em uma categoria (de curto para médio e de médio para longo). Além disso, quando você ataca uma criatura desprevenida ou que você esteja flanqueando, sua margem de ameaça aumenta em +2.",
        prerequisites: "treinado em Pontaria, Ataque Furtivo.",
      },
      {
        name: "Rei do Crime",
        description: "Você é uma lenda dos becos e das tavernas, e todos querem lhe servir para ter uma chance de progredir no submundo. Uma vez por cena, você pode gastar 6 PM para invocar 2d4+2 assassinos capangas em espaços desocupados em alcance curto. Os assassinos possuem deslocamento 9m, Defesa 17, dano 1d6+5 de corte cada e Ataque Furtivo +4d6. Uma vez por rodada, quando você é alvo de um efeito, pode sacrificar um capanga adjacente para ignorar o efeito. Veja “Capangas”, p. 240.",
        prerequisites: "Chefe de Gangue, Contatos no Submundo, Mente Criminosa, 17º nível de ladino.",
      },
      {
        name: "Sabotagem Corrosiva",
        description: "Quando faz um teste de Ladinagem para abrir fechaduras ou sabotar, você pode gastar um ácido para receber um bônus de +5 nesse teste. Além disso, pode gastar uma ação de movimento e um ácido para fazer um teste de Ladinagem oposto ao teste de Reflexos de uma criatura em alcance curto. Se você vencer o teste oposto, a criatura fica desprevenida e sofre –5 em testes de ataque por 1 rodada.",
      },
      {
        name: "Senhor do Submundo",
        description: "Você é uma figura sombria e sua mera presença incita medo e respeito. Você recebe +5 em Intimidação e imunidade a medo. Além disso, quando você fica adjacente a outra criatura (independente de quem tenha se movido), você pode deixá-la apavorada e desprevenida por 1 rodada. Uma mesma criatura só pode ser afetada por este poder uma vez por cena.",
        prerequisites: "treinado em Intimidação, 17º nível de ladino.",
      },
      {
        name: "Truque de Palco",
        description: "Escolha três magias arcanas de 1º círculo que possuam o aprimoramento truque. Você aprende e pode lançar essas magias (atributo-chave Inteligência), mas apenas com esse aprimoramento. Esta não é uma habilidade mágica — os efeitos provêm de prestidigitação (veja “Magias Simuladas”, p. 44).",
        prerequisites: "treinado em Atuação.",
      },
      {
        name: "Truque do Chapéu",
        description: "Uma vez por rodada, você pode gastar uma ação de movimento para tirar e arremessar um item que esteja vestindo em uma criatura em alcance curto. Se fizer isso, você pode fazer um ataque com uma arma de arremesso, ou arremessar um preparado alquímico ou poção contra ela como parte dessa ação.",
        prerequisites: "treinado em Enganação.",
      },
      {
        name: "Vestido Para a Ocasião",
        description: "Se estiver usando um traje da corte ou de viajante, você pode gastar uma ação completa e 1 PM para transformar esse item em outro item de vestuário mundano até o fim da cena. Isso fornece +5 em testes de Enganação para disfarce, além dos benefícios do novo item.",
        prerequisites: "treinado em Enganação.",
      },
    ],
  },
  "Lutador": {
    base: [
      {
        name: "Arma Improvisada",
        description: "Para você, atacar com armas improvisadas conta como fazer um ataque desarmado, mas seu dano aumenta em um passo. Você pode gastar uma ação de movimento para procurar uma pedra, cadeira, garrafa ou qualquer coisa que possa usar como arma. Faça um teste de Percepção (CD 20). Se você passar, encontra uma arma improvisada. Armas improvisadas são frágeis; se você errar um ataque e o resultado do d20 for um número ímpar, a arma quebra.",
      },
      {
        name: "Até Acertar",
        description: "Se você errar um ataque desarmado, recebe um bônus cumulativo de +2 em testes de ataque e rolagens de dano desarmado contra o mesmo oponente. Os bônus terminam quando você acertar um ataque ou no fim da cena, o que acontecer primeiro.",
      },
      {
        name: "Aumento de Atributo",
        description: "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
      },
      {
        name: "Braços Calejados",
        description: "Se você não estiver usando armadura, soma sua Força na Defesa, limitado pelo seu nível.",
      },
      {
        name: "Cabeçada",
        description: "Quando faz um ataque desarmado, você pode gastar 2 PM. Se fizer isso, o oponente fica desprevenido contra este ataque. Você só pode usar este poder uma vez por cena contra um mesmo alvo.",
      },
      {
        name: "Chave",
        description: "Se estiver agarrando uma criatura e fizer um teste de manobra contra ela para causar dano, o dano desarmado aumenta em um passo.",
        prerequisites: "Int 1, Lutador de Chão, 4º nível de lutador.",
      },
      {
        name: "Confiança dos Ringues",
        description: "Quando um inimigo erra um ataque corpo a corpo contra você, você recebe 2 PM temporários (cumulativos). Você pode ganhar um máximo de PM temporários por cena igual ao seu nível. Esses pontos temporários desaparecem no final da cena.",
        prerequisites: "8º nível de lutador.",
      },
      {
        name: "Convencido",
        description: "Acostumado a contar apenas com seus músculos, você adquiriu certo desdém por artes mais sofisticadas. Você recebe resistência a medo e mental +5.",
      },
      {
        name: "Golpe Baixo",
        description: "Quando faz um ataque desarmado, você pode gastar 2 PM. Se fizer isso e acertar o ataque, o oponente deve fazer um teste de Fortitude (CD For). Se ele falhar, fica atordoado por uma rodada (apenas uma vez por cena).",
      },
      {
        name: "Trincado",
        description: "Esculpido à exaustão, seu corpo se tornou uma máquina. Você soma sua Constituição nas rolagens de dano desarmado.",
        prerequisites: "Con 3, Sarado, 10º nível de lutador.",
      },
      {
        name: "Trocação",
        description: "Quando você começa a bater, não para mais. Ao acertar um ataque desarmado, pode fazer outro ataque desarmado contra o mesmo alvo, pagando uma quantidade de PM igual à quantidade de ataques já realizados no turno. Ou seja, pode fazer o primeiro ataque extra gastando 1 PM, um segundo ataque extra gastando mais 2 PM e assim por diante, até errar um ataque ou não ter mais pontos de mana.",
        prerequisites: "6º nível de lutador.",
      },
      {
        name: "Trocação Tumultuosa",
        description: "Quando usa a ação agredir para fazer um ataque desarmado, você pode gastar 2 PM para atingir todas as criaturas adjacentes — incluindo aliados! Você deve usar este poder antes de rolar o ataque e compara o resultado de seu teste contra a Defesa de cada criatura.",
        prerequisites: "Trocação, 8º nível de lutador.",
      },
      {
        name: "Valentão",
        description: "Você recebe +2 em testes de ataque e rolagens de dano contra oponentes caídos, desprevenidos, flanqueados ou indefesos.",
      },
      {
        name: "Voadora",
        description: "Quando faz uma investida desarmada, você pode gastar 2 PM. Se fizer isso, recebe +1d6 no dano para cada 3m que se deslocar até chegar ao oponente, limitado pelo seu nível.",
      },
      {
        name: "Golpe Imprudente",
        description: "Quando usa Golpe Relâmpago, você pode atacar de forma impulsiva. Se fizer isso, seus ataques desarmados recebem um dado de dano extra do mesmo tipo (por exemplo, se o seu dano é 2d6, você causa 3d6), mas você sofre –5 na Defesa até o início de seu próximo turno.",
      },
      {
        name: "Imobilização",
        description: "Se estiver agarrando uma criatura, você pode gastar uma ação completa para imobilizá-la. Faça um teste de manobra contra ela. Se você passar, imobiliza a criatura — ela fica indefesa e não pode realizar nenhuma ação, exceto tentar se soltar (o que exige um teste de manobra). Se a criatura se soltar da imobilização, ainda fica agarrada. Enquanto estiver imobilizando uma criatura, você sofre as penalidades de agarrar.",
        prerequisites: "Chave, 8º nível de lutador.",
      },
      {
        name: "Língua dos Becos",
        description: "Você pode pagar 1 PM para usar sua Força no lugar de Carisma em um teste de perícia baseada em Carisma.",
        prerequisites: "For 1, treinado em Intimidação.",
      },
      {
        name: "Lutador de Chão",
        description: "Você recebe +2 em testes de ataque para agarrar e derrubar. Quando agarra uma criatura, pode gastar 1 PM para fazer uma manobra derrubar contra ela como uma ação livre.",
      },
      {
        name: "Nome na Arena",
        description: "Você construiu uma reputação no circuito de lutas de Arton. Uma vez por cena, pode gastar uma ação completa para fazer um teste de Luta (CD 10) e impressionar os presentes. Se passar, você recebe +2 em todos os seus testes de perícias originalmente baseadas em Carisma até o fim da cena e a atitude de qualquer pessoa que seja fã de lutas aumenta em uma categoria em relação a você (veja a página 259). Esse bônus aumenta em +2 para cada 10 pontos pelos quais o resultado do teste exceder a CD (+4 para um resultado 20, +6 para 30 e assim por diante).",
        prerequisites: "11º nível de lutador.",
      },
      {
        name: "Punhos de Adamante",
        description: "Seus ataques desarmados ignoram 10 pontos de redução de dano do alvo, se houver.",
        prerequisites: "8º nível de lutador.",
      },
      {
        name: "Rasteira",
        description: "Quando faz um ataque desarmado contra uma criatura até uma categoria de tamanho maior que a sua, você pode gastar 2 PM. Se fizer isso e acertar o ataque, a criatura fica caída.",
      },
      {
        name: "Sarado",
        description: "Você soma sua Força no seu total de pontos de vida e em Fortitude. Você pode usar Força em vez de Carisma em testes de Diplomacia com pessoas que se atraiam por físicos bem definidos.",
        prerequisites: "For 3.",
      },
      {
        name: "Sequência Destruidora",
        description: "No início do seu turno, você pode gastar 2 PM para dizer um número (no mínimo 2). Se fizer e acertar uma quantidade de ataques igual ao número dito, o último recebe um bônus cumulativo de +4 na rolagem de dano por ataque feito. Por exemplo, se você falar “três” e fizer e acertar três ataques, o último ataque (o terceiro) receberá +12 na rolagem de dano.",
        prerequisites: "Trocação, 12º nível de lutador.",
      },
    ],
    heroes: [
      {
        name: "Aquecimento",
        description: "Em seu primeiro turno de um combate, você pode gastar uma ação completa para aquecer seus músculos. Você soma sua Constituição em seus testes de ataque desarmado (limitada pelo seu nível) e recebe uma quantidade de PV temporários igual a sua Constituição + seu nível. Ambos os bônus duram até o fim da cena.",
      },
      {
        name: "Caminhar pelas Paredes",
        description: "Você recebe +10 em testes de Atletismo para saltar e pode se deslocar por paredes e tetos. Contudo, se terminar seu movimento enquanto se desloca em uma parede, você cai (e sofre os efeitos normais de uma queda).",
        prerequisites: "treinado em Atletismo.",
      },
      {
        name: "Caminho Suave",
        description: "Quando faz um teste de manobra com um ataque desarmado, você pode gastar uma quantidade de PM a sua escolha (limitada pela sua Sabedoria). Para cada PM que gastar, você recebe +2 no teste.",
        prerequisites: "Sab 1.",
      },
      {
        name: "Combinação: Boca do Estômago",
        description: "Quando faz um ataque, você pode gastar 1 PM para que seu golpe seja debilitante. Se acertar, você recebe um bônus na rolagem de dano igual à sua contagem de combinações e o oponente fica enjoado até o fim do seu próximo turno.",
      },
      {
        name: "Combinação: Chute Circular",
        description: "Quando faz um ataque, você pode gastar 2 PM para que seu golpe seja giratório. Se acertar, para cada ponto em sua contagem de combinações você causa +1d6 pontos de dano. Além disso, você pode fazer uma manobra empurrar contra o mesmo oponente como uma ação livre (use o resultado do ataque como o teste de manobra).",
        prerequisites: "outro poder de Combinação.",
      },
      {
        name: "Combinação: Chute no Joelho",
        description: "Quando faz um ataque, você pode gastar 1 PM para que seu golpe seja um chute baixo cruel. Se acertar, até o fim do seu próximo turno o oponente fica lento e sofre uma penalidade em testes de ataque e rolagens de dano igual à sua contagem de combinações.",
      },
      {
        name: "Combinação: Esquiva Técnica",
        description: "Uma vez por rodada, quando sofre um ataque corpo a corpo, você pode gastar 2 PM para fazer um teste de Reflexos oposto ao teste de Percepção do atacante. Você recebe um bônus nesse teste igual à sua contagem de combinações. Se vencer o teste oposto, você evita o ataque e recebe +5 em seu próximo teste de ataque desarmado contra o atacante nessa rodada.",
        prerequisites: "um poder de Combinação.",
      },
      {
        name: "Combinação: Quebra-guarda",
        description: "Quando faz um ataque, você pode gastar 1 PM para que seu golpe supere defesas. Se fizer isso, recebe um bônus no teste de ataque igual à sua contagem de combinações. Se acertar, o oponente não pode usar habilidades para reduzir o dano do ataque ou receber RD adicional contra ele. Além disso, o oponente fica vulnerável até o fim do seu próximo turno.",
      },
      {
        name: "Combinação: Um-Dois",
        description: "Quando faz um ataque, você pode gastar 1 PM para atacar de vários lados. Se fizer isso, você não precisa de um aliado para flanquear o oponente (faz isso sozinho). Além disso, se acertar, recebe um bônus na Defesa igual à sua contagem de combinações até o fim do seu próximo turno.",
        prerequisites: "Jogo de Pernas.",
      },
      {
        name: "Combinação: Técnica de Sacrifício",
        description: "Quando faz um ataque, você pode gastar 1 PM para que ele seja um movimento de projeção. Para isso, faça uma manobra agarrar com um bônus igual à sua contagem de combinações. Se vencer o teste de manobra, além de agarrar o oponente, você se joga no chão com ele. Ambos ficam caídos, mas ele sofre dano como se você tivesse acertado um ataque desarmado.",
      },
      {
        name: "Corpo Fechado",
        description: "Quando faz um teste de resistência, você pode gastar 1 PM para somar sua Constituição no teste.",
      },
      {
        name: "Dança Marcial",
        description: "Você pode gastar uma ação de movimento e 2 PM para receber +2 na Defesa, em Acrobacia e em testes de Enganação para fintar. A partir do 6º nível, e a cada cinco níveis seguintes (11º e 16º), você pode gastar +1 PM para aumentar esses bônus em +1. Os bônus duram até o fim da cena ou até você ficar atordoado ou sob alguma condição de movimento.",
        prerequisites: "treinado em Acrobacia e Atuação.",
      },
      {
        name: "Gingado Elusivo",
        description: "Se estiver sob efeito de sua Dança Marcial, uma vez por rodada, quando sofre um efeito hostil, você pode gastar 2 PM para receber +5 na Defesa e em testes de Reflexos contra ele. Após a resolução do efeito, você salta para um espaço adjacente desocupado.",
        prerequisites: "Dança Marcial, 7º nível de lutador.",
      },
      {
        name: "Invencível",
        description: "Você é um campeão de incontáveis embates, famoso e endurecido por isso. Quando faz um teste de perícia baseada em Carisma, você pode gastar 2 PM para somar a sua Força no teste. Além disso, sempre que é reduzido a 0 ou menos pontos de vida, pode gastar 5 PM para recuperar PV igual à metade dos seus PV máximos.",
        prerequisites: "Nome na Arena, 17º nível de lutador.",
      },
      {
        name: "Jogo de Pernas",
        description: "Uma vez por rodada, quando faz um ataque corpo a corpo, você pode se mover 1,5m em qualquer direção, antes ou depois do ataque. Esse movimento não ativa reações de seus inimigos (como de Ataque Reflexo).",
        prerequisites: "Des 1.",
      },
      {
        name: "Mestre das Combinações",
        description: "Sua contagem de combinações aumenta em +2 (em vez de +1) para cada ataque de Combinação diferente com o qual você acertar o oponente.",
        prerequisites: "dois poderes de Combinação.",
      },
      {
        name: "Rilhar os Dentes",
        description: "Quando sofre dano de um ataque corpo a corpo, você pode gastar 1 PM para receber RD igual a 5 + sua Constituição contra esse dano.",
      },
      {
        name: "Rolamento Escapatório",
        description: "Quando falha em um teste para evitar uma condição de movimento (como o teste oposto para evitar ser agarrado), você pode gastar 2 PM para rolá-lo novamente usando Acrobacia.",
        prerequisites: "treinado em Acrobacia.",
      },
      {
        name: "Ruas Furiosas",
        description: "Quando destrói um objeto empunhado por um inimigo com a manobra quebrar, você recebe uma quantidade de PV temporários igual a 1d6 x sua Constituição.",
      },
      {
        name: "Sequência Defensiva",
        description: "Quando acerta um ataque desarmado em uma criatura, você recebe um bônus cumulativo de +2 na Defesa contra essa criatura até o início do seu próximo turno.",
      },
    ],
  },
  "Nobre": {
    base: [
      {
        name: "Armadura Brilhante",
        description: "Você pode usar seu Carisma na Defesa quando usa armadura pesada. Se fizer isso, não pode somar sua Destreza, mesmo que outras habilidades ou efeitos permitam isso.",
        prerequisites: "8º nível de nobre.",
      },
      {
        name: "Aumento de Atributo",
        description: "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
      },
      {
        name: "Autoridade Feudal",
        description: "Você pode gastar uma hora e 2 PM para conclamar o povo a ajudá-lo (qualquer pessoa sem um título de nobreza ou uma posição numa igreja reconhecida pelo seu reino). Em termos de jogo, essas pessoas contam como um parceiro iniciante de um tipo a sua escolha (aprovado pelo mestre) que lhe acompanha até o fim da aventura. Esta habilidade só pode ser usada em locais onde sua posição carregue alguma influência (a critério do mestre).",
        prerequisites: "6º nível de nobre.",
      },
      {
        name: "Educação Privilegiada",
        description: "Você se torna treinado em duas perícias de nobre a sua escolha.",
      },
      {
        name: "Estrategista",
        description: "Você pode direcionar aliados em alcance curto. Gaste uma ação padrão e 1 PM por aliado que quiser direcionar (limitado pelo seu Carisma). No próximo turno do aliado, ele ganha uma ação de movimento.",
        prerequisites: "Int 1, treinado em Guerra, 6º nível de nobre.",
      },
      {
        name: "Favor",
        description: "Você pode usar sua influência para pedir favores a pessoas poderosas. Isso gasta 5 PM e uma hora de conversa e bajulação, ou mais, de acordo com o mestre, e funciona como o uso persuasão de Diplomacia (veja a página 118). Porém, você pode pedir favores ainda mais caros, difíceis ou perigosos — um convite para uma festa particular, uma carona de barco até Galrasia ou mesmo acesso aos planos militares do reino. Se você falhar, não pode pedir o mesmo favor por pelo menos uma semana.",
      },
      {
        name: "General",
        description: "Quando você usa o poder Estrategista, aliados direcionados recebem 1d4 PM temporários. Esses PM duram até o fim do turno do aliado e não podem ser usados em efeitos que concedam PM.",
        prerequisites: "Estrategista, 12º nível de nobre.",
      },
      {
        name: "Grito Tirânico",
        description: "Você pode usar Palavras Afiadas como uma ação completa, em vez de padrão. Se fizer isso, seus dados de dano aumentam para d8 e você atinge todos os inimigos em alcance curto.",
        prerequisites: "8º nível de nobre.",
      },
      {
        name: "Inspirar Confiança",
        description: "Sua presença faz as pessoas darem o melhor de si. Quando um aliado em alcance curto faz um teste, você pode gastar 2 PM para fazer com que ele possa rolar esse teste novamente.",
      },
      {
        name: "Inspirar Glória",
        description: "A presença de um nobre motiva as pessoas a realizarem grandes façanhas. Uma vez por rodada, você pode gastar 5 PM para fazer um aliado em alcance curto ganhar uma ação padrão adicional no próximo turno dele. Você só pode usar esta habilidade uma vez por cena em cada aliado.",
        prerequisites: "Inspirar Confiança, 8º nível de nobre.",
      },
      {
        name: "Jogo da Corte",
        description: "Você pode gastar 1 PM para rolar novamente um teste recém realizado de Diplomacia, Intuição ou Nobreza.",
      },
      {
        name: "Liderar pelo Exemplo",
        description: "Você pode gastar 2 PM para servir de inspiração. Até o início de seu próximo turno, sempre que você passar em um teste de perícia, aliados em alcance curto que fizerem um teste da mesma perícia podem usar o resultado do seu teste em vez de fazer o seu próprio.",
        prerequisites: "6º nível de nobre.",
      },
      {
        name: "Língua de Ouro",
        description: "Você pode gastar uma ação padrão e 4 PM para gerar o efeito da magia Enfeitiçar com os aprimoramentos de sugerir ação e afetar todas as criaturas dentro do alcance (CD Car). Esta não é uma habilidade mágica e provém de sua capacidade de influenciar outras pessoas.",
        prerequisites: "Língua de Prata, 8º nível de nobre.",
      },
      {
        name: "Língua de Prata",
        description: "Quando faz um teste de perícia baseada em Carisma, você pode gastar 2 PM para receber um bônus no teste igual a metade do seu nível.",
      },
      {
        name: "Língua Rápida",
        description: "Quando faz um teste de Diplomacia para mudar atitude como uma ação completa, você sofre uma penalidade de –5, em vez de –10.",
      },
      {
        name: "Presença Majestosa",
        description: "Sua Presença Aristocrática passa a funcionar contra qualquer criatura com valor de Inteligência (passa a afetar até mesmo animais, embora continue não funcionando contra criaturas sem Int). Além disso, você pode usá-la mais de uma vez contra uma mesma criatura na mesma cena.",
        prerequisites: "16º nível de nobre.",
      },
      {
        name: "Título",
        description: "Você adquire um título de nobreza. Converse com o mestre para definir os benefícios exatos de seu título. Como regra geral, no início de cada aventura você recebe 20 TO por nível de nobre (rendimentos dos impostos) ou a ajuda de um parceiro veterano (um membro de sua corte).",
      },
      {
        name: "Voz Poderosa",
        description: "Você recebe +2 em Diplomacia e Intimidação. Suas habilidades de nobre com alcance curto passam para alcance médio.",
      },
    ],
    heroes: [
      {
        name: "Agente de Elite",
        description: "Você recebe um agente especial, um parceiro veterano que fornece os benefícios de um parceiro a sua escolha (Tormenta20, p. 260) ou um poder de outra classe, cujos pré-requisitos você cumpra (para efeitos de nível na classe desse poder, considere seu nível de nobre −4). No início de cada aventura, você pode trocar seu agente.",
        prerequisites: "Título, 11º nível de nobre.",
      },
      {
        name: "Comandante de Campo",
        description: "Seus capangas recebem +2 nas rolagens de dano e um bônus na Defesa igual ao seu Carisma. Além disso, quando contrata ou recebe capangas por qualquer motivo, você recebe um capanga adicional do mesmo tipo.",
        prerequisites: "5º nível de nobre.",
      },
      {
        name: "Comitiva",
        description: "Seu limite de parceiros aumenta em +1. A partir do 11º nível, esse limite aumenta em +1 adicional.",
        prerequisites: "5º nível de nobre.",
      },
      {
        name: "Discurso de Batalha",
        description: "Em seu primeiro turno de um combate, você pode gastar uma ação completa e fazer um teste de Diplomacia ou Intimidação. Se fizer isso, para cada 10 pontos no resultado do teste, você e seus aliados em alcance curto recebem 2 PM temporários. Esses PM temporários desaparecem no fim da cena.",
      },
      {
        name: "Fofocas da Corte",
        description: "Quando chega em um ambiente social (taverna, acampamento militar, praça de vila, salão de castelo etc.), você pode gastar 1 hora para se inteirar das “novidades”. A critério do mestre, você recebe uma informação útil sobre os habitantes ou acontecimentos locais. Além disso, recebe 4d6 dados de auxílio. Sempre que faz um teste de perícia baseada em Carisma nesse ambiente, você pode gastar um desses dados e adicionar como um bônus no teste.",
        prerequisites: "treinado em Intuição e Investigação.",
      },
      {
        name: "Guarda Pessoal",
        description: "Você recebe um pelotão de infantaria (p. 241) veterano que atua como seu guarda-costas. No 11º nível, o pelotão se torna um parceiro mestre. Se perder seu pelotão de infantaria, você pode arregimentar outro após uma semana.",
        prerequisites: "5º nível de nobre.",
      },
      {
        name: "Hedonismo Aristocrático",
        description: "Uma vez por dia, você pode gastar 1 hora e um valor a sua escolha entre T$ 100, T$ 500 e T$ 2.000 em luxos como comida, bebida e apresentações artísticas. Se tiver gastado T$ 100, você recebe 4 PM temporários por patamar, que duram até o fim do dia. Se tiver gastado T$ 500, o ganho aumenta para 5 PM por patamar e, se tiver gastado T$ 2.000, para 6 PM por patamar.",
      },
      {
        name: "Instigar Violência",
        description: "Uma vez por rodada por aliado, quando um aliado em alcance curto faz um acerto crítico em um inimigo, você pode gastar 3 PM para que esse aliado faça mais um ataque contra o mesmo inimigo.",
        prerequisites: "treinado em Guerra, 11º nível de nobre.",
      },
      {
        name: "Insuflar Investida",
        description: "Quando faz uma investida, você pode gastar 1 PM por aliado a sua escolha em alcance curto. Se fizer isso, a próxima investida que cada um desses aliados fizer até o início do seu próximo turno causa +2d8 pontos de dano.",
        prerequisites: "Estrategista.",
      },
      {
        name: "Legado Mágico",
        description: "Você recebe um item mágico menor a sua escolha, como um presente ou uma herança de família. No início de cada aventura, você pode substituir esse item por outro. A partir do 14º nível, quando substitui o item pode escolher um item mágico médio e, a partir do 17º nível, um item mágico maior.",
        prerequisites: "11º nível de nobre.",
      },
      {
        name: "Líder Enérgico",
        description: "Você soma seu Carisma em Iniciativa. Além disso, se for o primeiro na iniciativa, em seu primeiro turno você pode usar uma habilidade de nobre com execução de ação de movimento ou padrão como ação livre.",
        prerequisites: "treinado em Iniciativa.",
      },
      {
        name: "Líder Impiedoso",
        description: "Sempre que um aliado sob efeito da sua habilidade Gritar Ordens fizer um acerto crítico ou reduzir um inimigo para 0 PV ou menos, você recupera 1 PM.",
        prerequisites: "5º nível de nobre.",
      },
      {
        name: "Linhagem Distinta",
        description: "Você descende de uma família ilustre — ou, por suas ações, tornou sua família ilustre. Seja como for, o nome de sua família o inspira a grandes feitos. Quando você usa Orgulho, o custo da habilidade diminui em –1 PM. Além disso, uma vez por cena, quando usa Orgulho, você pode gastar +5 PM. Se fizer isso, o bônus fornecido pela habilidade dobra e, ao fazer o teste de perícia afetado por ela, você rola dois dados e usa o melhor resultado.",
        prerequisites: "17º nível de nobre.",
      },
      {
        name: "Ordens Agressivas",
        description: "Quando você usa Gritar Ordens, a habilidade também soma seu bônus na primeira rolagem de dano dos aliados até o início do seu próximo turno.",
        prerequisites: "5º nível de nobre.",
      },
      {
        name: "Ordens Encorajadoras",
        description: "Quando você usa Gritar Ordens, a habilidade também fornece 10 PV temporários cumulativos. Esses pontos desaparecem no fim da cena.",
        prerequisites: "5º nível de nobre.",
      },
      {
        name: "Palavras de Efeito",
        description: "Você soma seu Carisma no dano de sua habilidade Palavras Afiadas e a ação necessária para usá-la diminui em um passo (de completa para padrão, de padrão para movimento).",
        prerequisites: "5º nível de nobre.",
      },
      {
        name: "Palavras Ressonantes",
        description: "Quando você usa Palavras Afiadas, sempre que rolar o resultado máximo ou um ponto abaixo do máximo em um dado da habilidade (por exemplo, um 5 ou 6 ao rolar 1d6), role um dado extra.",
        prerequisites: "5º nível de nobre.",
      },
      {
        name: "Protocolo Impecável",
        description: "Quando chega em um ambiente social (veja Fofocas da Corte), você pode gastar 2 PM e fazer um teste de Nobreza (CD 20). Se passar, porta-se da maneira ideal para a situação, o que melhora a atitude de todas as criaturas em relação a você em uma categoria. Se passar por 10 ou mais, a critério do mestre você pode receber possibilidades de interação que normalmente não teria — por exemplo, ao chegar em um acampamento militar ou castelo, pode ser convidado para falar com o general ou o nobre comandante.",
        prerequisites: "treinado em Nobreza, Jogo da Corte.",
      },
      {
        name: "Senescal",
        description: "Você recebe +1 por patamar em testes de perícia para resolver ações de base, domínio ou negócio e, uma vez por turno dessas estruturas, pode executar uma ação de estrutura adicional.",
        prerequisites: "5º nível de nobre.",
      },
      {
        name: "Voz Límpida",
        description: "Quando você usa uma habilidade de nobre que afete um ou mais aliados, o custo dessa habilidade diminui em –1 PM (isso não reduz efeitos baseados no custo em PM pago).",
      },
    ],
  },
  "Paladino": {
    base: [
      {
        name: "Arma Sagrada",
        description: "Quando usa Golpe Divino para atacar com a arma preferida de sua divindade, o dado de dano que você rola por Golpe Divino aumenta para d12.",
        prerequisites: "devoto de uma divindade (exceto Lena e Marah).",
      },
      {
        name: "Aumento de Atributo",
        description: "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
      },
      {
        name: "Aura Antimagia",
        description: "Enquanto sua aura estiver ativa, você e os aliados dentro da aura podem rolar novamente qualquer teste de resistência contra magia recém realizado.",
        prerequisites: "14º nível de paladino.",
      },
      {
        name: "Julgamento Divino: Salvação",
        description: "Você pode gastar 2 PM para marcar um inimigo em alcance curto. Até o fim da cena, quando você acerta um ataque corpo a corpo nesse inimigo, recupera 5 pontos de vida.",
      },
      {
        name: "Julgamento Divino: Vindicação",
        description: "Você pode gastar 2 PM para marcar um inimigo que tenha causado dano a você ou a seus aliados na cena. Você recebe +1 em testes de ataque e +1d8 em rolagens de dano contra o inimigo escolhido, mas sofre –5 em testes de ataque contra quaisquer outros alvos. No 5º nível, e a cada cinco níveis seguintes, você pode pagar +1 PM para aumentar o bônus de ataque em +1 e o bônus de dano em +1d8. O efeito termina caso o alvo fique inconsciente.",
      },
      {
        name: "Julgamento Divino: Zelo",
        description: "Você pode gastar 1 PM para marcar um alvo em alcance longo. Pelo restante da cena, sempre que se mover na direção desse alvo, você se move com o dobro de seu deslocamento.",
      },
      {
        name: "Orar",
        description: "Você aprende e pode lançar uma magia divina de 1º círculo a sua escolha. Seu atributo-chave para esta magia é Sabedoria. Você pode escolher este poder quantas vezes quiser.",
      },
      {
        name: "Virtude Paladinesca: Caridade",
        description: "O custo de suas habilidades de paladino que tenham um aliado como alvo é reduzido em –1 PM.",
      },
      {
        name: "Virtude Paladinesca: Castidade",
        description: "Você se torna imune a efeitos de encantamento e recebe +5 em testes de Intuição para perceber blefes.",
      },
      {
        name: "Virtude Paladinesca: Compaixão",
        description: "Você pode usar Cura pelas Mãos em alcance curto e, para cada PM que gastar, cura 2d6+1 (em vez de 1d8+1).",
      },
      {
        name: "Virtude Paladinesca: Humildade",
        description: "Na primeira rodada de um combate, você pode gastar uma ação completa para rezar e pedir orientação. Você recebe uma quantidade de PM temporários igual ao seu Carisma (duram até o fim da cena).",
      },
      {
        name: "Aura Ardente",
        description: "Enquanto sua aura estiver ativa, no início de cada um de seus turnos, espíritos e mortos-vivos a sua escolha dentro dela sofrem dano de luz igual a 5 + seu Carisma.",
        prerequisites: "10º nível de paladino.",
      },
      {
        name: "Aura de Cura",
        description: "Enquanto sua aura estiver ativa, no início de seus turnos, você e os aliados a sua escolha dentro dela curam um número de PV igual a 5 + seu Carisma.",
        prerequisites: "6º nível de paladino.",
      },
      {
        name: "Aura de Invencibilidade",
        description: "Enquanto sua aura estiver ativa, você ignora o primeiro dano que sofrer na cena. O mesmo se aplica a seus aliados dentro da aura.",
        prerequisites: "18º nível de paladino.",
      },
      {
        name: "Aura Poderosa",
        description: "O raio da sua aura aumenta para 30m.",
        prerequisites: "6º nível de paladino.",
      },
      {
        name: "Fulgor Divino",
        description: "Quando usa Golpe Divino, todos os inimigos em alcance curto ficam ofuscados até o início do seu próximo turno.",
      },
      {
        name: "Julgamento Divino: Arrependimento",
        description: "Você pode gastar 2 PM para marcar um inimigo em alcance curto. Na próxima vez que esse inimigo acertar um ataque em você ou em um de seus aliados, deve fazer um teste de Vontade (CD Car). Se falhar, fica atordoado no próximo turno dele (apenas uma vez por cena).",
      },
      {
        name: "Julgamento Divino: Autoridade",
        description: "Você pode gastar 1 PM para comandar uma criatura em alcance curto. Faça um teste de Diplomacia oposto pelo teste de Vontade do alvo. Se você vencer, ele obedece a um comando simples, como “pare” ou “largue a arma” (apenas uma vez por cena). Mental.",
      },
      {
        name: "Julgamento Divino: Coragem",
        description: "Você pode gastar 2 PM para inspirar coragem em uma criatura em alcance curto, incluindo você mesmo. A criatura fica imune a efeitos de medo e recebe +2 em testes de ataque contra o inimigo com maior ND na cena.",
      },
      {
        name: "Julgamento Divino: Iluminação",
        description: "Você pode marcar um inimigo em alcance curto. Quando acerta um ataque corpo a corpo nesse inimigo, você recebe 2 PM temporários. Você só pode proferir este julgamento uma vez por cena.",
      },
      {
        name: "Julgamento Divino: Justiça",
        description: "Você pode gastar 2 PM para marcar um inimigo em alcance curto. A próxima vez que esse inimigo causar dano em você ou em um de seus aliados, deve fazer um teste de Vontade (CD Car). Se falhar, sofre dano de luz igual à metade do dano que causou.",
      },
      {
        name: "Julgamento Divino: Libertação",
        description: "Você pode gastar 5 PM para cancelar uma condição negativa qualquer (como abalado, paralisado etc.) que esteja afetando uma criatura em alcance curto.",
      },
      {
        name: "Virtude Paladinesca: Temperança",
        description: "Quando ingere um alimento, item alquímico ou poção, você consome apenas metade do item. Na prática, cada item desses rende duas “doses” para você.",
      },
    ],
    heroes: [
      {
        name: "Arma Juramentada",
        description: "Se você estiver empunhando a arma preferida de sua divindade, ela recebe uma fração do poder divino. Em suas mãos, ela é considerada mágica e recebe os benefícios de uma melhoria (escolhido ao receber este poder, exceto material especial), cujos pré-requisitos ela cumpra. Essa melhoria não conta no limite da arma. Se você descumprir as Obrigações & Restrições da divindade, este efeito deixa de funcionar até você recuperar seus PM.",
        prerequisites: "devoto de uma divindade.",
      },
      {
        name: "Arma Sacramentada",
        description: "A conexão de sua arma com sua divindade se torna mais forte. Em suas mãos, a arma também recebe os benefícios de um encanto (escolhido ao receber este poder) cujos pré-requisitos ela cumpra. Esse encanto não conta no limite da arma e também deixa de funcionar se você descumprir suas Obrigações & Restrições.",
        prerequisites: "Arma Juramentada, 11º nível de paladino.",
      },
      {
        name: "Aura Vingadora",
        description: "Enquanto sua aura estiver ativa, você e cada aliado dentro dela recebem +1d6 de luz em uma rolagem de dano corpo a corpo uma vez por rodada.",
        prerequisites: "8º nível de paladino.",
      },
      {
        name: "Bloqueio Divino",
        description: "Quando sofre um ataque, se estiver empunhando um escudo, você pode gastar 2 PM para receber +5 na Defesa contra esse ataque.",
        prerequisites: "proficiência com escudos.",
      },
      {
        name: "Convicção Heroica",
        description: "Uma vez por cena, quando seus pontos de vida forem reduzidos a 0 ou menos, você pode gastar 5 PM para curar 50 PV.",
        prerequisites: "11º nível de paladino.",
      },
      {
        name: "Expurgo Sagrado",
        description: "Quando você usa Golpe Divino contra um abissal ou um morto-vivo, seu custo diminui em –1 PM (cumulativo com outras reduções) e o bônus de dano da habilidade aumenta em mais um dado.",
      },
      {
        name: "Escudo Fraterno",
        description: "Se você estiver empunhando um escudo, sua Égide Sagrada afeta aliados até 9m (em vez de apenas adjacentes).",
        prerequisites: "Égide Sagrada.",
      },
      {
        name: "Escudo Sagrado",
        description: "Se estiver empunhando um escudo, você pode gastar uma ação de movimento e 1 PM para criar uma barreira sagrada com duração sustentada a partir dele. Você recebe redução de dano igual ao seu Carisma.",
        prerequisites: "Bloqueio Divino, 7º nível de paladino.",
      },
      {
        name: "Fulgor Ardente",
        description: "Quando usa Golpe Divino, você pode gastar +1 PM. Se fizer isso e acertar o ataque, todos os inimigos a até 6m do alvo do ataque sofrem dano de luz igual ao dano extra causado por essa habilidade.",
        prerequisites: "Fulgor Divino.",
      },
      {
        name: "Hoste Celestial",
        description: "Você pode gastar uma ação padrão e 10 PM para convocar guerreiros espirituais para lutar ao seu lado. Eles flutuam ao seu redor, são incorpóreos e imunes a dano e possuem 100 pontos de luz. Uma vez por rodada, quando você sofre dano, pode fazer os espíritos absorverem esse dano; nesse caso, eles perdem pontos de luz igual ao dano que você sofreria. Além disso, uma vez por rodada, você pode gastar 2 PM para fazê-los atacar uma criatura em alcance curto (ataque igual a sua Religião com um bônus de +10, dano de luz igual a 4d8 + seu Carisma, crítico 18/x3). Os espíritos desaparecem se os pontos de luz deles forem reduzidos a 0 ou no fim da cena.",
        prerequisites: "treinado em Religião, Orar, 17º nível de paladino.",
      },
      {
        name: "Investida Sagrada",
        description: "Quando faz uma investida montada, você pode pagar 1 PM para receber deslocamento de voo igual ao seu deslocamento base até o fim do seu turno e causar +1d8 pontos de dano.",
        prerequisites: "Montaria Sagrada, 10º nível de paladino.",
      },
      {
        name: "Julgamento Divino: Desafio",
        description: "Você pode gastar 2 PM para marcar um inimigo em alcance curto. Sempre que esse inimigo ataca um de seus aliados, ele recebe uma penalidade cumulativa de –1 em testes de ataque (limitado pelo seu Carisma). Essa penalidade acaba se ele atacar você ou se você terminar seu turno além do alcance corpo a corpo dele.",
      },
      {
        name: "Julgamento Divino: Proteção",
        description: "Você pode gastar 2 PM para conceder 10 PV temporários e +2 na Defesa para uma criatura em alcance curto.",
      },
      {
        name: "Julgamento Divino: Redenção",
        description: "Você é capaz de criar um vínculo espiritual com um aliado. Você pode lançar Escudo da Fé, mas apenas com o aprimoramento que divide o dano entre o alvo e você (mas não precisa cumprir seu requisito de círculo).",
      },
      {
        name: "Julgamento Divino: Retribuição",
        description: "Você pode marcar um inimigo em alcance curto. Na próxima vez em que esse inimigo causar dano em você, você pode gastar 2 PM para fazer um ataque corpo a corpo contra ele (desde que ele esteja em seu alcance).",
      },
      {
        name: "Luz Purificadora",
        description: "Quando usa Golpe Divino, você pode gastar +1 PM para converter todo o dano causado para luz e ignorar 10 pontos de redução de dano do alvo.",
      },
      {
        name: "Manto de Batalha",
        description: "Você aprende e pode lançar Vestimenta da Fé, e pode usar seus aprimoramentos como se tivesse acesso aos mesmos círculos de magia que um clérigo de seu nível.",
        prerequisites: "5º nível de paladino.",
      },
      {
        name: "Paladino do Reino",
        description: "Você recebe um poder de cavaleiro cujos pré-requisitos cumpra, usando seu nível como nível de cavaleiro.",
        prerequisites: "treinado em Nobreza.",
      },
      {
        name: "Rajada Divina",
        description: "Quando faz um Golpe Divino com Luz Purificadora, você pode gastar +1 PM para aumentar o alcance desse ataque para curto (ele ainda conta como um ataque corpo a corpo).",
        prerequisites: "Luz Purificadora.",
      },
      {
        name: "Sacrifício",
        description: "Uma vez por rodada, quando faz um ataque corpo a corpo, você pode sacrificar 5 PV por patamar para aumentar o dano desse ataque em +1d10 por patamar. Por exemplo, se você for um personagem de 5º nível, pode perder 10 PV para causar +2d10 pontos de dano.",
      },
      {
        name: "Sentença Dobrada",
        description: "Quando profere um julgamento, você pode gastar +1 PM para proferir um segundo julgamento com a mesma ação (pagando o custo de ambos).",
      },
      {
        name: "Virtude Paladinesca: Paciência",
        description: "Em combate, você pode ficar uma rodada inteira em meditação, sem fazer ações (exceto reações), para receber +2 em testes de perícia e na Defesa até o fim da cena.",
      },
    ],
  },
  "Treinador": {
    base: [],
    heroes: [
      {
        name: "Amigo Divino",
        description: "Seu melhor amigo vive em um mundo divino, mas você pode gastar uma ação de movimento e 2 PM para invocá-lo a Arton. Ele surge em um espaço desocupado em alcance curto e permanece até o fim da cena ou até você enviá-lo de volta (uma ação livre). Enquanto estiver no mundo divino e com menos da metade de seus PV, o melhor amigo tem Cura Acelerada 10.",
      },
      {
        name: "Asas Aliadas",
        description: "Uma vez por rodada, se você estiver em alcance curto de seu melhor amigo e ele usar deslocamento de voo, você pode pagar 1 PM para ser alçado aos céus. Se fizer isso, você se desloca para um quadrado desocupado no trajeto do amigo. Além disso, seu próximo ataque nesse turno conta como uma investida.",
      },
      {
        name: "Aumento de Atributo",
        description: "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
      },
      {
        name: "Bom Garoto",
        description: "Uma vez por rodada, quando seu melhor amigo faz um acerto crítico em combate ou reduz um inimigo a 0 PV em seu turno, você recebe uma ação padrão que só pode usar consigo mesmo.",
        prerequisites: "11º nível de treinador.",
      },
      {
        name: "Comando Defensivo",
        description: "Quando seu melhor amigo sofre dano, você pode gastar 2 PM para fazer um teste de Adestramento e reduzir o resultado do teste desse dano. Você pode usar esta habilidade uma vez por rodada para cada melhor amigo.",
      },
      {
        name: "Comandos Distantes",
        description: "O alcance de suas habilidades de treinador aumenta em uma categoria (de curto para médio, de médio para longo).",
      },
      {
        name: "Convocar Enxame",
        description: "Você aprende e pode lançar Enxame de Pestes (atributo-chave Carisma) e pode usar seus aprimoramentos como se tivesse acesso aos mesmos círculos de magia que um clérigo de seu nível. Esta não é uma habilidade mágica e provém de sua capacidade de atrair criaturas (veja “Magias Simuladas”, p. 44).",
        prerequisites: "5º nível de treinador.",
      },
      {
        name: "Coração Grande",
        description: "Seu limite de parceiros aumenta em +1. No 11º nível, esse limite aumenta em +1.",
      },
      {
        name: "Direcionamento Marcial",
        description: "Quando usa Direcionar em um teste de ataque, você também soma seu Carisma na rolagem de dano desse ataque.",
      },
      {
        name: "Domador Cativante",
        description: "Você soma seu Carisma no dano de Domar Criatura, e os dados de dano dessa habilidade aumentam para d10.",
      },
      {
        name: "Domador Lendário",
        description: "Quando usa Domar Criatura, você pode gastar +2 PM para mudar os dados de dano para d12 e atingir todos os alvos dentro do alcance.",
        prerequisites: "Domador Cativante, 17º nível de treinador.",
      },
      {
        name: "Ensinar Truque",
        description: "Um de seus melhores amigos aprende um truque adicional. Você pode escolher este poder uma vez por patamar por amigo.",
      },
      {
        name: "Investida Conjunta",
        description: "Uma vez por rodada, quando um melhor amigo no qual você está montado faz uma investida, você pode gastar 2 PM para fazer um ataque corpo a corpo (que também conta como uma investida).",
        prerequisites: "melhor amigo montaria.",
      },
      {
        name: "Líder da Matilha",
        description: "Quando usa Direcionar, você pode aplicar o bônus ao próximo teste de perícia de outros melhores amigos com a mesma ação ao custo de +1 PM por amigo adicional. O bônus só afeta o teste se ele for feito até o fim do seu turno.",
        prerequisites: "Conquistar pelos Números.",
      },
      {
        name: "Língua das Criaturas",
        description: "Você pode se comunicar com criaturas não inteligentes (Int –4 ou –5) por meio de linguagem corporal e vocalizações. Você pode usar Adestramento com essas criaturas para mudar atitude e persuasão (Tormenta20, p. 118).",
      },
      {
        name: "Mascote",
        description: "Você tem um mascote (veja o quadro). Você pode escolher este poder várias vezes para mascotes diferentes.",
      },
      {
        name: "Petisco Merecido",
        description: "Você pode gastar 2 PM para conceder +2 em Força e Destreza a um melhor amigo em alcance curto até o fim da cena.",
      },
      {
        name: "Proteção Fraterna",
        description: "Quando você e/ou seu melhor amigo sofre um efeito que permite um teste de resistência, se ele estiver em alcance curto, você pode gastar 2 PM para coordenar seus esforços. Os dois fazem o teste de resistência, mas ambos usam o melhor resultado. Se um de vocês tiver uma habilidade que modifica o efeito por passar no teste de resistência (como Evasão), ambos são afetados por ela.",
      },
      {
        name: "Trabalho em Equipe",
        description: "Uma vez por rodada, quando você faz uma ação de movimento, seus melhores amigos recebem uma ação de movimento.",
        prerequisites: "5º nível de treinador.",
      },
      {
        name: "Treinador Eclético",
        description: "Seus melhores amigos usam seu nível de personagem, em vez de seu nível de treinador, para calcular seus PV, modificadores de perícias e Defesa.",
        prerequisites: "6º nível de treinador.",
      },
      {
        name: "Veterinário de Campo",
        description: "Você pode gastar uma ação completa para fazer um teste de Adestramento em um melhor amigo adjacente. Ele recupera uma quantidade de PV igual ao resultado do teste. Você só pode usar este poder uma vez por dia num mesmo alvo.",
      },
      {
        name: "Conquistar pelos Números",
        description: "Você recebe um segundo melhor amigo. Uma vez por rodada, quando faz uma ação padrão com um de seus melhores amigos, você pode gastar 3 PM para fazer uma ação padrão com o outro.",
      },
      {
        name: "Treino Intensivo",
        description: "Seu melhor amigo recebe +4 PV por nível, redução de dano 5 e um truque. No 11º nível, a RD aumenta para 10 e ele recebe outro truque. No 17º nível, a RD aumenta para 15.",
      },
    ],
  },
};
