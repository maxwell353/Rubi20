// Resumos das habilidades de progressão do Livro Básico e de Heróis de Arton.
type ClassFeature = { level: number; name: string; description: string };

import { fradeFeatures } from './frade';

export const classFeatures: Record<string, ClassFeature[]> = {
  Frade: fradeFeatures,
  "Arcanista": [
    {
      level: 1, name: "Caminho do Arcanista",
      description: "Escolha Bruxo (foco e Inteligência), Feiticeiro (linhagem e Carisma) ou Mago (grimório, memorização e Inteligência).",
    },
    {
      level: 1, name: "Magias",
      description: "Começa com três magias arcanas de 1º círculo e aprende uma por nível, sujeito ao caminho. Desbloqueia novos círculos a cada quatro níveis e soma o atributo-chave aos PM totais.",
    },
    {
      level: 20, name: "Alta Arcana",
      description: "Reduz à metade o custo final em PM das magias arcanas.",
    },
  ],
  "Bárbaro": [
    {
      level: 1, name: "Fúria",
      description: "Por 2 PM, ganha +2 em ataque e dano corpo a corpo. Durante a fúria, não faz ações que exijam concentração. Pode gastar mais PM para aumentar o bônus nos níveis da tabela. Termina ao concluir uma rodada sem atacar nem sofrer ação hostil.",
    },
    {
      level: 3, name: "Instinto Selvagem",
      description: "Ganha +1 em dano, Percepção e Reflexos. O bônus aumenta em +1 a cada seis níveis.",
    },
    {
      level: 5, name: "Redução de Dano",
      description: "Ganha RD 2. Aumenta em 2 a cada três níveis, chegando a RD 10 no 17º.",
    },
    {
      level: 20, name: "Fúria Titânica",
      description: "Dobra os bônus de ataque e dano de Fúria.",
    },
  ],
  "Bardo": [
    {
      level: 1, name: "Inspiração",
      description: "Por 2 PM e uma ação padrão, concede +1 em perícias a si e a aliados em alcance curto até o fim da cena. Pode gastar +2 PM para cada aumento do bônus indicado na tabela.",
    },
    {
      level: 1, name: "Magias",
      description: "Escolhe três escolas arcanas e começa com duas magias de 1º círculo. Aprende uma magia em cada nível par. Abre novos círculos nos níveis 6, 10 e 14. Usa Carisma.",
    },
    {
      level: 2, name: "Eclético",
      description: "Por 1 PM, trata uma perícia como treinada para um único teste.",
    },
    {
      level: 20, name: "Artista Completo",
      description: "Usa Inspiração como ação livre e reduz à metade o custo final de suas habilidades de bardo enquanto estiver inspirado.",
    },
  ],
  "Bucaneiro": [
    {
      level: 1, name: "Audácia",
      description: "Por 2 PM, soma Carisma a um teste de perícia que não seja de ataque.",
    },
    {
      level: 1, name: "Insolência",
      description: "Soma Carisma à Defesa, limitado pelo nível. Exige liberdade de movimento e não funciona em armadura pesada.",
    },
    {
      level: 2, name: "Evasão",
      description: "Contra efeitos em que Reflexos reduziria o dano à metade, não sofre dano se passar. Não funciona em armadura pesada ou estando imóvel.",
    },
    {
      level: 3, name: "Esquiva Sagaz",
      description: "Ganha +1 em Defesa e Reflexos, aumentando em +1 a cada quatro níveis. Não funciona em armadura pesada ou estando imóvel.",
    },
    {
      level: 5, name: "Panache",
      description: "Recupera 1 PM quando faz um acerto crítico em combate ou reduz um inimigo a 0 PV.",
    },
    {
      level: 10, name: "Evasão Aprimorada",
      description: "Contra efeitos em que Reflexos reduziria o dano à metade, não sofre dano se passar e sofre metade se falhar. Não funciona em armadura pesada ou estando imóvel.",
    },
    {
      level: 20, name: "Sorte de Nimb",
      description: "Por 5 PM, repete um teste recém-feito. Na repetição, um resultado natural 11 ou maior conta como 20 natural.",
    },
  ],
  "Caçador": [
    {
      level: 1, name: "Marca da Presa",
      description: "Ação de movimento e 1 PM para marcar uma criatura em alcance curto até o fim da cena. Causa +1d4 de dano contra ela e pode gastar PM adicionais para elevar o bônus conforme a tabela.",
    },
    {
      level: 1, name: "Rastreador",
      description: "Ganha +2 em Sobrevivência e pode rastrear em deslocamento normal sem penalidade.",
    },
    {
      level: 3, name: "Explorador",
      description: "Escolhe um terreno nos níveis indicados. Nele, soma Sabedoria (mínimo +1) à Defesa e a Acrobacia, Atletismo, Furtividade, Percepção e Sobrevivência.",
    },
    {
      level: 5, name: "Caminho do Explorador",
      description: "Nos terrenos de Explorador, ignora a redução de deslocamento por terreno difícil e aumenta em 10 a CD para rastreá-lo.",
    },
    {
      level: 20, name: "Mestre Caçador",
      description: "Usa Marca da Presa como ação livre. Pode gastar 5 PM para aumentar em +2 a margem de ameaça contra a presa e recupera 5 PM ao reduzi-la a 0 PV.",
    },
  ],
  "Cavaleiro": [
    {
      level: 1, name: "Baluarte",
      description: "Por 1 PM, ganha +2 na Defesa e resistências até o próximo turno. Pode aumentar o bônus com PM extras conforme a tabela. Em níveis mais altos, protege também aliados adjacentes e depois em alcance curto.",
    },
    {
      level: 1, name: "Código de Honra",
      description: "Não se beneficia de flanquear e não ataca oponentes caídos, desprevenidos ou incapazes de lutar. Violar o código faz perder todos os PM até poder recuperá-los no dia seguinte.",
    },
    {
      level: 2, name: "Duelo",
      description: "Por 2 PM, escolhe um inimigo em alcance curto e recebe +2 em ataque e dano contra ele até o fim da cena. Atacar outro oponente encerra o efeito. Pode aumentar o bônus nos níveis da tabela.",
    },
    {
      level: 5, name: "Caminho do Cavaleiro",
      description: "Escolhe Bastião, que concede RD 5 em armadura pesada, ou Montaria, que concede um cavalo de guerra parceiro veterano, mestre a partir do 11º nível, com +5 em Adestramento e Cavalgar com ele.",
    },
    {
      level: 11, name: "Resoluto",
      description: "Uma vez por efeito, pode gastar 1 PM para repetir com +5 uma resistência contra condição já sofrida. Sucesso encerra o efeito.",
    },
    {
      level: 20, name: "Bravura Final",
      description: "Ao cair a 0 PV ou menos, pode gastar 3 PM para permanecer consciente e de pé. Sustente o efeito para adiar as consequências dos PV atuais.",
    },
  ],
  "Clérigo": [
    {
      level: 1, name: "Devoto Fiel",
      description: "Recebe dois poderes concedidos da divindade. Pode cultuar o Panteão em conjunto, recebendo as regras dessa devoção e usando apenas armas que não cortem nem perfurem.",
    },
    {
      level: 1, name: "Magias",
      description: "Começa com três magias divinas de 1º círculo e aprende uma por nível. Abre novos círculos a cada quatro níveis e soma Sabedoria aos PM totais.",
    },
    {
      level: 20, name: "Mão da Divindade",
      description: "Ação completa e 15 PM para lançar três magias divinas de qualquer círculo, mesmo desconhecidas, sem pagar seus custos básicos em PM. Paga os aprimoramentos e demais custos e fica atordoado após o uso.",
    },
  ],
  "Druida": [
    {
      level: 1, name: "Devoto Fiel",
      description: "Torna-se devoto de uma divindade disponível para druidas e recebe dois poderes concedidos.",
    },
    {
      level: 1, name: "Empatia Selvagem",
      description: "Comunica-se com animais e pode usar Adestramento para mudar sua atitude ou persuadi-los.",
    },
    {
      level: 1, name: "Magias",
      description: "Escolhe três escolas e duas magias divinas de 1º círculo. Aprende uma magia por nível par e abre novos círculos nos níveis 6, 10 e 14. Usa Sabedoria.",
    },
    {
      level: 2, name: "Caminho dos Ermos",
      description: "Em terrenos naturais, ignora a redução de deslocamento por terreno difícil e aumenta em 10 a CD para rastreá-lo.",
    },
    {
      level: 20, name: "Força da Natureza",
      description: "Reduz suas magias em 2 PM e aumenta sua CD em +2. Em terreno natural, os ajustes passam a –4 PM e +4 na CD.",
    },
  ],
  "Guerreiro": [
    {
      level: 1, name: "Ataque Especial",
      description: "Por 1 PM ao atacar, ganha +4 no ataque ou no dano. Pode gastar mais PM para aumentar o bônus conforme a tabela e dividi-lo entre ataque e dano.",
    },
    {
      level: 3, name: "Durão",
      description: "Por 3 PM ao sofrer dano, reduz o dano à metade.",
    },
    {
      level: 6, name: "Ataque Extra",
      description: "Uma vez por rodada, gasta 2 PM para fazer um ataque adicional ao agredir.",
    },
    {
      level: 20, name: "Campeão",
      description: "Aumenta o dano dos ataques em um passo. Ao acertar com Ataque Especial ou Golpe Pessoal, recupera metade dos PM gastos nesse poder.",
    },
  ],
  "Inventor": [
    {
      level: 1, name: "Engenhosidade",
      description: "Por 2 PM, soma Inteligência a um teste de perícia que não seja de ataque.",
    },
    {
      level: 1, name: "Protótipo",
      description: "Começa com um item superior ou dez itens alquímicos, com valor total de até T$ 500.",
    },
    {
      level: 2, name: "Fabricar Item Superior",
      description: "Recebe um item superior de até T$ 2.000 e pode fabricar com uma melhoria. Nos níveis indicados, pode trocar o item e passa a fabricar com mais melhorias.",
    },
    {
      level: 3, name: "Comerciante",
      description: "Vende itens 10% mais caro. O benefício não acumula com barganha.",
    },
    {
      level: 7, name: "Encontrar Fraqueza",
      description: "Ação de movimento e 2 PM para analisar alvo em alcance curto. Ignora a RD de um objeto ou ganha +2 em ataques contra um construto ou inimigo de armadura até o fim da cena.",
    },
    {
      level: 9, name: "Fabricar Item Mágico",
      description: "Recebe e aprende a fabricar itens mágicos menores. No 13º e 17º níveis, passa a fabricar itens médios e maiores e pode trocar o item recebido.",
    },
    {
      level: 10, name: "Olho do Dragão",
      description: "Com uma ação completa, identifica se um item é mágico e descobre suas propriedades e como usá-lo.",
    },
    {
      level: 20, name: "Obra-Prima",
      description: "Cria gratuitamente um item único aprovado pelo mestre, com benefícios comparáveis a até cinco melhorias e quatro encantos.",
    },
  ],
  "Ladino": [
    {
      level: 1, name: "Ataque Furtivo",
      description: "Uma vez por rodada, causa dano extra contra alvo desprevenido em corpo a corpo ou alcance curto, ou ao flanquear. O dano sobe conforme a tabela e não afeta alvos imunes a críticos.",
    },
    {
      level: 1, name: "Especialista",
      description: "Escolhe perícias treinadas em quantidade igual à Inteligência, mínimo uma. Por 1 PM, dobra o bônus de treinamento em um teste que não seja de ataque.",
    },
    {
      level: 2, name: "Evasão",
      description: "Contra efeitos em que Reflexos reduziria o dano à metade, não sofre dano se passar. Não funciona em armadura pesada ou estando imóvel.",
    },
    {
      level: 4, name: "Esquiva Sobrenatural",
      description: "Nunca fica surpreendido.",
    },
    {
      level: 8, name: "Olhos nas Costas",
      description: "Não pode ser flanqueado.",
    },
    {
      level: 10, name: "Evasão Aprimorada",
      description: "Contra efeitos em que Reflexos reduziria o dano à metade, não sofre dano se passar e sofre metade se falhar. Não funciona em armadura pesada ou estando imóvel.",
    },
    {
      level: 20, name: "A Pessoa Certa para o Trabalho",
      description: "Por 5 PM, ganha +10 no teste ao fazer um ataque furtivo ou usar uma perícia da lista de Ladino.",
    },
  ],
  "Lutador": [
    {
      level: 1, name: "Briga",
      description: "Ataques desarmados começam em 1d6, podem ser letais ou não letais e aumentam com o nível. O tamanho da criatura altera o passo de dano.",
    },
    {
      level: 1, name: "Golpe Relâmpago",
      description: "Por 1 PM, faz um ataque desarmado adicional ao agredir com um ataque desarmado.",
    },
    {
      level: 3, name: "Casca Grossa",
      description: "Soma Constituição à Defesa até o limite do nível, sem armadura pesada. Ganha bônus adicionais conforme a tabela.",
    },
    {
      level: 5, name: "Golpe Cruel",
      description: "Aumenta em +1 a margem de ameaça dos ataques desarmados.",
    },
    {
      level: 9, name: "Golpe Violento",
      description: "Aumenta em +1 o multiplicador de crítico dos ataques desarmados.",
    },
    {
      level: 20, name: "Dono da Rua",
      description: "Seu dano desarmado sobe a 2d10 para tamanho Médio. Ao agredir desarmado faz dois ataques, além de poder usar Golpe Relâmpago para um terceiro.",
    },
  ],
  "Nobre": [
    {
      level: 1, name: "Autoconfiança",
      description: "Pode usar Carisma no lugar de Destreza na Defesa, respeitando a limitação de armadura pesada.",
    },
    {
      level: 1, name: "Espólio",
      description: "Recebe um item à escolha no valor de até T$ 2.000.",
    },
    {
      level: 1, name: "Orgulho",
      description: "Em um teste de perícia, pode gastar até seu Carisma em PM e recebe +2 no teste por PM gasto.",
    },
    {
      level: 2, name: "Palavras Afiadas",
      description: "Ação padrão e 1 PM para opor Diplomacia ou Intimidação à Vontade de uma criatura inteligente em alcance curto. Causa dano psíquico não letal, reduzido à metade se perder. O dano aumenta conforme a tabela.",
    },
    {
      level: 3, name: "Riqueza",
      description: "Uma vez por aventura, testa Carisma com bônus igual ao nível para receber o resultado em tibares de ouro, conforme sua relação com a fonte de recursos.",
    },
    {
      level: 4, name: "Gritar Ordens",
      description: "Gasta até seu Carisma em PM. Aliados em alcance curto ganham bônus em perícias igual ao gasto até o início do seu próximo turno.",
    },
    {
      level: 5, name: "Presença Aristocrática",
      description: "Uma vez por criatura por cena, pode gastar 2 PM quando ela tentar feri-lo. Se a criatura inteligente falhar em Vontade (CD Carisma), perde a ação.",
    },
    {
      level: 20, name: "Realeza",
      description: "Aumenta em +5 a CD de Presença Aristocrática. Um inimigo que falhe por 10 ou mais passa a ajudá-lo até o fim da cena. Palavras Afiadas pode converter um alvo derrotado em aliado.",
    },
  ],
  "Paladino": [
    {
      level: 1, name: "Abençoado",
      description: "Soma Carisma aos PM totais no 1º nível e recebe dois poderes concedidos de uma divindade acessível a paladinos. Um paladino do bem segue a alternativa de devoção da classe.",
    },
    {
      level: 1, name: "Código do Herói",
      description: "Honre a palavra e ajude inocentes. Mentir, trapacear, roubar ou quebrar o código faz perder todos os PM até poder recuperá-los no dia seguinte.",
    },
    {
      level: 1, name: "Golpe Divino",
      description: "Por 2 PM em ataque corpo a corpo, soma Carisma ao ataque e +1d8 no dano. Pode gastar mais PM para elevar o dano conforme a tabela.",
    },
    {
      level: 2, name: "Cura pelas Mãos",
      description: "Ação de movimento e 1 PM para curar 1d8+1 PV em alcance corpo a corpo. Pode aumentar a cura nos níveis indicados, ferir mortos-vivos e, a partir do 6º nível, gastar PM para remover certas condições.",
    },
    {
      level: 3, name: "Aura Sagrada",
      description: "Cria por 1 PM uma aura sustentada de 9m que soma seu Carisma às resistências suas e de aliados dentro dela.",
    },
    {
      level: 5, name: "Bênção da Justiça",
      description: "Escolhe Égide Sagrada, que protege o grupo com seu Carisma na Defesa e melhora sua resistência a magias, ou Montaria Sagrada, que concede um parceiro veterano e depois mestre.",
    },
    {
      level: 20, name: "Vingador Sagrado",
      description: "Ação completa e 10 PM para ganhar voo 18m e RD 20 pela cena. Golpe Divino custa metade e causa dois dados extras.",
    },
  ],
  "Treinador": [
    {
      level: 1, name: "Direcionar",
      description: "Por 2 PM, soma seu Carisma ao teste de perícia do melhor amigo em alcance curto.",
    },
    {
      level: 1, name: "Melhor Amigo",
      description: "Ganha um parceiro especial com dois truques. Ele aprende novos truques conforme a tabela. Se morrer, você fica atordoado por 1d4 rodadas e pode treinar outro em um mês.",
    },
    {
      level: 2, name: "Domar Criatura",
      description: "Ação de movimento e 1 PM para opor Adestramento à Vontade de criatura não inteligente em alcance curto. Causa 2d8 de dano psíquico não letal, metade se perder. O dano aumenta conforme a tabela. A partir do 5º nível pode controlar temporariamente criaturas rendidas elegíveis.",
    },
    {
      level: 5, name: "Treino Especializado",
      description: "Escolhe um segundo melhor amigo com Conquistar pelos Números ou melhora o primeiro com PV, RD e truques através de Treino Intensivo.",
    },
    {
      level: 6, name: "Sincronia de Combate",
      description: "Uma vez por rodada, quando o melhor amigo acerta ao agredir, gasta 2 PM para atacar o mesmo alvo.",
    },
    {
      level: 20, name: "Sincronia Perfeita",
      description: "Ação de movimento e 6 PM para aumentar o tamanho de um melhor amigo em uma categoria pela cena. Uma vez por rodada, sua ação padrão gera outra para o parceiro.",
    },
  ],
  "Alquimista": [
    {
      level: 1, name: "Engenhosidade",
      description: "Por 2 PM, soma Inteligência a um teste de perícia que não seja de ataque.",
    },
    {
      level: 1, name: "Laboratório Pessoal",
      description: "Começa com instrumentos de alquimista aprimorados e dez itens alquímicos de até T$ 300 no total.",
    },
    {
      level: 2, name: "Alquimista Iniciado",
      description: "Recebe um livro de fórmulas e passa a fabricar poções das fórmulas conhecidas de 1º e 2º círculos.",
    },
    {
      level: 3, name: "Mistura Básica",
      description: "Pode usar catalisadores em itens alquímicos como se fossem magias.",
    },
    {
      level: 5, name: "Aplicação Rápida",
      description: "Ação completa e 2 PM para usar dois preparados alquímicos que estejam em mãos ou possam ser sacados como ação livre.",
    },
    {
      level: 7, name: "Magia Engarrafada",
      description: "Pode aplicar Mistura Básica e Aplicação Rápida a poções.",
    },
    {
      level: 8, name: "Odores Alquímicos",
      description: "Com uma ação completa, detecta itens alquímicos e poções em alcance médio. Identifica o tipo e uso dos itens, ou a magia e os PM de fabricação das poções.",
    },
    {
      level: 9, name: "Fabricar Emulsão",
      description: "Passa a fabricar emulsões com um encanto. O limite passa a dois no 13º nível e três no 17º.",
    },
    {
      level: 10, name: "Mestre Alquimista",
      description: "Pode fabricar poções de fórmulas conhecidas de qualquer círculo.",
    },
    {
      level: 11, name: "Bombardeio Eficiente",
      description: "Por 1 PM ao usar um preparado alquímico ou poção que cause dano, o item ignora 10 pontos de RD.",
    },
    {
      level: 20, name: "Pedra Filosofal",
      description: "Com sua pedra, recebe Cura Acelerada 10 e rola duas vezes Fortitude, usando o melhor resultado. Pode sacrificar a pedra para salvar a si ou um aliado em alcance curto reduzido a 0 PV ou morto.",
    },
  ],
  "Atleta": [
    {
      level: 1, name: "Briga",
      description: "Ataques desarmados começam em 1d6, podem ser letais ou não letais e aumentam com o nível. O tamanho da criatura altera o passo de dano.",
    },
    {
      level: 1, name: "Façanha Atlética",
      description: "Gasta até sua Força em PM e recebe +2 por PM em um teste de perícia.",
    },
    {
      level: 2, name: "Arremesso Atlético",
      description: "Aumenta em um passo o alcance das armas de arremesso. A partir do 10º nível, esses ataques contam como desarmados para habilidades de lutador.",
    },
    {
      level: 2, name: "Poderio Muscular",
      description: "Pode usar Primor Atlético em si mesmo como efeito de treinamento físico.",
    },
    {
      level: 3, name: "Casca Grossa",
      description: "Soma Constituição à Defesa até o limite do nível, sem armadura pesada. Ganha bônus adicionais conforme a tabela.",
    },
    {
      level: 5, name: "Mais Alto e Mais Rápido",
      description: "Ganha +3m de deslocamento e escalada e natação iguais à metade do deslocamento normal, ou +3m se já tiver esses deslocamentos.",
    },
    {
      level: 9, name: "Disciplina Atlética",
      description: "Por 2 PM, repete um teste de resistência que falhou usando Atletismo.",
    },
    {
      level: 20, name: "Corpo Ideal",
      description: "Torna-se imune a cansaço, condições de metabolismo e veneno. Ganha RD 10 e dano desarmado e de arremesso de 2d10 para tamanho Médio.",
    },
  ],
  "Burguês": [
    {
      level: 1, name: "Meios de Produção",
      description: "Recebe recursos em dinheiro, itens mundanos ou poções no início de cada aventura. O valor começa em T$ 100 e aumenta com o patamar.",
    },
    {
      level: 1, name: "Orgulho",
      description: "Em um teste de perícia, pode gastar até seu Carisma em PM e recebe +2 no teste por PM gasto.",
    },
    {
      level: 1, name: "Poder Monetário",
      description: "Pode consumir tibares de ouro, até seu Carisma, para pagar 1 PM por moeda. O limite diário é seu nível, dobrado a partir do 5º.",
    },
    {
      level: 2, name: "Desmoralizar",
      description: "Pode simular Perdição contra criaturas inteligentes. Usa aprimoramentos como um clérigo de seu nível e a penalidade sobe conforme a tabela.",
    },
    {
      level: 3, name: "Negociante Nato",
      description: "Após um dia de contatos comerciais, teste Diplomacia (CD 20) para vender por 60% do preço. Cada 10 pontos acima da CD acrescentam 10%, até 100%. Não acumula com barganha.",
    },
    {
      level: 4, name: "Suborno",
      description: "Pode simular Enfeitiçar com Carisma. Se pagar o custo com pelo menos um tibar de ouro, a CD aumenta em +2.",
    },
    {
      level: 5, name: "Ostentação",
      description: "Pode se beneficiar de um item vestido adicional. Itens banhados a ouro, cravejados de gemas ou de mitral podem elevar a CD de suas habilidades até +3.",
    },
    {
      level: 9, name: "Novo Rico",
      description: "Após um dia usando os itens, recebe +1 PM por nível de poder de cada item mágico vestido.",
    },
    {
      level: 20, name: "Magnata",
      description: "Desmoralizar também reduz a CD das habilidades dos alvos. Cada tibar de ouro consumido para pagar custo em PM fornece 10 PV temporários cumulativos até o fim da cena.",
    },
  ],
  "Duelista": [
    {
      level: 1, name: "Duelo",
      description: "Por 2 PM, escolhe um inimigo em alcance curto e recebe +2 em ataque e dano contra ele até o fim da cena. Atacar outro oponente encerra o efeito. Pode aumentar o bônus nos níveis da tabela.",
    },
    {
      level: 1, name: "Insolência",
      description: "Soma Carisma à Defesa, limitado pelo nível. Exige liberdade de movimento e não funciona em armadura pesada.",
    },
    {
      level: 2, name: "Escola de Duelo",
      description: "Escolhe a Escola Ambidestra (+2 em Defesa e Reflexos com duas armas elegíveis), Clássica (+2 de dano com uma mão livre) ou de Tiro (proficiência em armas de fogo elegíveis).",
    },
    {
      level: 3, name: "Esquiva Sagaz",
      description: "Ganha +1 em Defesa e Reflexos, aumentando em +1 a cada quatro níveis. Não funciona em armadura pesada ou estando imóvel.",
    },
    {
      level: 4, name: "Truques de Capa",
      description: "Por 2 PM e com uma capa apropriada, usa um truque para facilitar fintas, melhorar uma resistência ou perícia de Carisma ou aumentar a mobilidade.",
    },
    {
      level: 10, name: "Técnica Avançada",
      description: "Adquire uma técnica de combate determinada pela Escola de Duelo. Só pode aplicá-la enquanto cumprir as condições da escola.",
    },
    {
      level: 20, name: "Duelista Lendário",
      description: "Por 1 PM, repete um ataque feito utilizando sua escola ou força um inimigo a repetir um ataque contra você, uma vez por ataque.",
    },
  ],
  "Ermitão": [
    {
      level: 1, name: "Devoto Fiel",
      description: "Torna-se devoto de uma divindade disponível para druidas e recebe dois poderes concedidos.",
    },
    {
      level: 1, name: "Empatia Selvagem",
      description: "Como a Empatia Selvagem do Druida, mas também permite se comunicar com espíritos e criaturas vegetais não inteligentes.",
    },
    {
      level: 1, name: "Magias",
      description: "Escolhe três escolas e duas magias divinas de 1º círculo. Aprende uma magia por nível par e abre novos círculos nos níveis 6, 10 e 14. Usa Sabedoria.",
    },
    {
      level: 3, name: "Sítio Sagrado",
      description: "Consagra um local a sua divindade. Os tipos de terreno ligados ao sítio servem de base para suas habilidades seguintes.",
    },
    {
      level: 5, name: "Vínculo com a Terra",
      description: "Em um tipo de terreno ligado ao sítio sagrado, suas magias custam 1 PM a menos.",
    },
    {
      level: 11, name: "Temperado pelo Clima",
      description: "Recebe RD 5 contra os tipos de dano ligados aos terrenos do sítio sagrado.",
    },
    {
      level: 20, name: "Eixo de Pedras",
      description: "Uma vez por aventura, armazena magias no sítio com custo total em PM igual a nível + Sabedoria. Pode descarregar uma por rodada, como ação livre e sem pagar o custo, em terrenos ligados ao sítio.",
    },
  ],
  "Inovador": [
    {
      level: 1, name: "Do Bom e do Melhor",
      description: "Começa com arma, armadura ou escudo superior de até T$ 500. É considerado sem proficiência em equipamento desses tipos que não seja superior ou mágico.",
    },
    {
      level: 1, name: "Sequência Especial",
      description: "Por 2 PM, ganha +1 cumulativo em ataque e dano ao atacar com uma arma diferente das já usadas na sequência. O limite inicial é +2 e aumenta conforme a tabela. A sequência acaba após uma rodada sem trocar uma arma ou no fim da cena.",
    },
    {
      level: 2, name: "Bombardeio Sequencial",
      description: "Pode incluir itens alquímicos e poções na Sequência Especial. O bônus acumulado de ataque se aplica à CD do item.",
    },
    {
      level: 3, name: "Acrobacia Defensiva",
      description: "Por 2 PM ao sofrer dano, teste Acrobacia e reduza o dano pelo resultado.",
    },
    {
      level: 4, name: "Domínio Excêntrico",
      description: "Ganha proficiência em uma arma exótica ou de fogo, superior ou mágica, após carregá-la por pelo menos uma semana.",
    },
    {
      level: 7, name: "Técnica Revolucionária",
      description: "Por 2 PM, trata suas armas empunhadas como se tivessem uma propriedade escolhida entre adaptável, ágil, alongada, dupla e versátil até o fim do combate ou até usar esta habilidade novamente.",
    },
    {
      level: 20, name: "Estilo Único",
      description: "Escolhe dois poderes de guerreiro ou combate que possua e ignora seus requisitos e restrições ligados a armas. O mestre decide como as interações funcionam.",
    },
  ],
  "Machado de Pedra": [
    {
      level: 1, name: "Fúria",
      description: "Por 2 PM, ganha +2 em ataque e dano corpo a corpo. Durante a fúria, não faz ações que exijam concentração. Pode gastar mais PM para aumentar o bônus nos níveis da tabela. Termina ao concluir uma rodada sem atacar nem sofrer ação hostil.",
    },
    {
      level: 1, name: "Grunhidos",
      description: "Conhece a fala de sua comunidade e uma palavra em valkar por nível. Fora disso, comunica-se por sons simples e grunhidos.",
    },
    {
      level: 1, name: "Machado de Pedra",
      description: "Em vez da proficiência usual, usa um conjunto restrito de armas. Recebe +1 em ataque e dano com elas, armas naturais e ataques desarmados. No 9º nível, aprende a usar uma arma simples ou marcial adicional.",
    },
    {
      level: 1, name: "Tanga de Peles",
      description: "Sem armadura, soma a Constituição à Defesa. O bônus aumenta conforme a tabela e a classe não recebe proficiência em armadura leve.",
    },
    {
      level: 2, name: "Fúria Primitiva",
      description: "Com uma arma da habilidade Machado de Pedra e sem armadura, Fúria custa 1 PM a menos. Uma vez por cena, entrar em fúria concede PV temporários iguais ao nível + Constituição.",
    },
    {
      level: 3, name: "Instinto Selvagem",
      description: "Ganha +1 em dano, Percepção e Reflexos. O bônus aumenta em +1 a cada seis níveis.",
    },
    {
      level: 5, name: "Resiliência Primal",
      description: "Ganha RD 3, aumentando em 3 a cada três níveis, até RD 15 no 17º nível.",
    },
    {
      level: 20, name: "Fúria Rústica",
      description: "Ao entrar em fúria, pode gastar mais 5 PM para ganhar Cura Acelerada 10 e um ataque desarmado extra ao agredir durante a fúria.",
    },
  ],
  "Magimarcialista": [
    {
      level: 1, name: "Cadência Magimarcial",
      description: "Ganha carga arcana ao lançar magia de bardo e carga marcial ao agredir. O máximo de cada tipo é seu Carisma e as cargas duram até o fim da cena.",
    },
    {
      level: 1, name: "Magificação",
      description: "Com pelo menos uma carga de cada tipo, ganha +2 em ataque e dano e conta como inspirado. O bônus aumenta conforme a tabela.",
    },
    {
      level: 1, name: "Magias",
      description: "Escolhe três escolas arcanas e começa com duas magias de 1º círculo. Aprende uma magia em cada nível par. Abre novos círculos nos níveis 6, 10 e 14. Usa Carisma.",
    },
    {
      level: 2, name: "Bravado Magimarcial",
      description: "Gasta uma carga marcial para reduzir o custo da magia em 1 PM ou uma carga arcana para causar +1d6 de dano em um ataque.",
    },
    {
      level: 3, name: "Dança Defensiva",
      description: "Gasta uma carga marcial para ganhar +5 em uma resistência ou uma carga arcana para receber RD 10 contra um dano sofrido.",
    },
    {
      level: 7, name: "Arte Sublime",
      description: "Gasta uma carga adicional do tipo apropriado para dobrar o efeito de Bravado Magimarcial ou Dança Defensiva.",
    },
    {
      level: 20, name: "Crescendo Vitorioso",
      description: "Começa o combate com uma carga de cada tipo. Soma cargas marciais à CD de habilidades de bardo e cargas arcanas a ataque e dano.",
    },
  ],
  "Necromante": [
    {
      level: 1, name: "Caminho do Necromante",
      description: "Pode aprender necromancia divina como arcana. Pelo menos metade de suas magias conhecidas deve ser de necromancia e não aprende encantamento. Precisa estabelecer uma conexão com a morte gastando PV para lançar suas magias.",
    },
    {
      level: 1, name: "Falar com Mortos",
      description: "Usa Misticismo para mudar a atitude ou persuadir mortos-vivos. A partir do 3º nível, por 1 PM e ação padrão, pode conversar com um cadáver em alcance curto.",
    },
    {
      level: 1, name: "Magias",
      description: "Segue a progressão de círculos e de magias conhecidas do Arcanista, com as regras do Caminho do Necromante.",
    },
    {
      level: 2, name: "Animar Cadáver",
      description: "Ação completa e 3 PM animam um cadáver Pequeno, Médio ou Grande como parceiro. Só mantém um por vez. Pode sacrificar o parceiro ao sofrer dano, e gastar mais PM para criar parceiros de graus superiores em níveis maiores.",
    },
    {
      level: 3, name: "Necrologia",
      description: "Ganha +2 em Cura, Fortitude e CD das magias de necromancia. Aumenta em +1 a cada cinco níveis.",
    },
    {
      level: 4, name: "Distorção Necrótica",
      description: "Muda uma magia conhecida de 1º círculo para a escola de necromancia, preservando o efeito mecânico e adaptando sua aparência.",
    },
    {
      level: 5, name: "Necropotência",
      description: "Pode dobrar o gasto em PV ao se conectar com a morte. Ao reduzir inimigos vivos a 0 PV ou menos com necromancia, ganha 2 PM temporários, limitados ao seu nível por cena.",
    },
    {
      level: 20, name: "Domínio Sobre a Morte",
      description: "Reduz à metade o custo em PM das suas magias de necromancia.",
    },
  ],
  "Santo": [
    {
      level: 1, name: "Abençoado",
      description: "Como Abençoado do Paladino, mas exige devoção a uma divindade e não permite a opção de paladino do bem.",
    },
    {
      level: 1, name: "Código do Herói",
      description: "Honre a palavra e ajude inocentes. Mentir, trapacear, roubar ou quebrar o código faz perder todos os PM até poder recuperá-los no dia seguinte.",
    },
    {
      level: 1, name: "Ladainha de Combate",
      description: "Ação padrão e 2 PM criam aura sustentada de 9m que concede +1 em ataque, dano e Defesa. Pode gastar mais PM nos níveis indicados. Em níveis superiores, acrescenta dano de luz e o encanto veloz às armas.",
    },
    {
      level: 2, name: "Santo Curandeiro",
      description: "Ação de movimento para curar, por luz, 2d8 PV por PM gasto do aliado mais ferido em alcance médio. O gasto é limitado por Carisma. A partir do 6º nível, também pode remover uma condição elegível.",
    },
    {
      level: 3, name: "Vaso do Espírito",
      description: "Por 1 PM, soma seu Carisma a um teste de resistência.",
    },
    {
      level: 6, name: "Mártir",
      description: "Por 1 PM, concede seu Carisma como bônus à resistência de um aliado em alcance médio. A partir do 12º nível, uma vez por cena, pode sofrer em seu lugar um efeito contra o qual ele falhou.",
    },
    {
      level: 8, name: "Pira Santa",
      description: "Sob Ladainha de Combate, ação de movimento e PM limitados por Carisma para causar 2d8 de luz por PM ao inimigo de maior ND em alcance médio e deixá-lo ofuscado por uma rodada.",
    },
    {
      level: 20, name: "Vingador Santificado",
      description: "Ao usar Ladainha de Combate, pode gastar +5 PM para dobrar os bônus e conceder aos afetados imunidade a críticos e RD 5 + Carisma.",
    },
  ],
  "Seteiro": [
    {
      level: 1, name: "Caminho do Atirador",
      description: "Habilidades de seteiro que dependam de ataques ou armas só funcionam com arcos e bestas.",
    },
    {
      level: 1, name: "Marca da Presa",
      description: "Ação de movimento e 1 PM para marcar uma criatura em alcance curto até o fim da cena. Causa +1d4 de dano contra ela e pode gastar PM adicionais para elevar o bônus conforme a tabela.",
    },
    {
      level: 1, name: "Tiro de Supressão",
      description: "Ao ferir com arco ou besta seu alvo marcado, acumula –1 nas rolagens de dano dele pela cena, até o número de PM gastos na marca.",
    },
    {
      level: 3, name: "Evasão",
      description: "Contra efeitos em que Reflexos reduziria o dano à metade, não sofre dano se passar. Não funciona em armadura pesada ou estando imóvel.",
    },
    {
      level: 5, name: "Disparo Constritor",
      description: "Por 2 PM ao mirar, pode desarmar, empurrar ou quebrar com um ataque à distância até o fim do turno.",
    },
    {
      level: 10, name: "Rajada de Flechas",
      description: "Ação completa e 2 PM para fazer um ataque à distância contra cada inimigo num raio de 3m de um ponto no alcance. Uma só rolagem de dano, com +2 por acerto, é aplicada a todos atingidos. Gasta uma munição.",
    },
    {
      level: 13, name: "Evasão Aprimorada",
      description: "Contra efeitos em que Reflexos reduziria o dano à metade, não sofre dano se passar e sofre metade se falhar. Não funciona em armadura pesada ou estando imóvel.",
    },
    {
      level: 15, name: "Sentinela",
      description: "Uma vez por rodada, pode gastar 1 PM para atacar a presa marcada quando ela acertar um aliado.",
    },
    {
      level: 20, name: "Mestre do Disparo",
      description: "Usa Marca da Presa como ação livre. Uma vez por rodada, um ataque com arco ou besta contra a presa permite um ataque adicional contra ela.",
    },
  ],
  "Usurpador": [
    {
      level: 1, name: "Inimigo dos Deuses",
      description: "É rejeitado pelas divindades e não pode ter devoção.",
    },
    {
      level: 1, name: "Magias",
      description: "Usa Carisma e libera círculos divinos conforme a tabela. Não começa com magias conhecidas nem as aprende automaticamente. Lança por Usurpar.",
    },
    {
      level: 1, name: "Usurpar",
      description: "Pode lançar qualquer magia divina de um círculo disponível com Enganação (CD 15 + custo em PM). Falha gasta os PM. Não pode escolher 10, sofre penalidade de armadura e tem –5 perto de símbolo sagrado visível.",
    },
    {
      level: 2, name: "Canalização Falsa",
      description: "Pode canalizar energia positiva ou negativa.",
    },
    {
      level: 3, name: "Discrição Divina",
      description: "Ganha +1 em Furtividade e resistências, aumentando em +1 a cada seis níveis.",
    },
    {
      level: 4, name: "Poder Capturado",
      description: "Escolhe divindades e poderes elegíveis. Uma hora e um teste de Enganação permitem passar por devoto para usar o poder capturado.",
    },
    {
      level: 20, name: "Roubo Divino",
      description: "A cada 10 pontos no resultado de Enganação para Usurpar, a magia custa 1 PM a menos e sua CD aumenta em +1.",
    },
  ],
  "Vassalo": [
    {
      level: 1, name: "Baluarte",
      description: "Por 1 PM, ganha +2 na Defesa e resistências até o próximo turno. Pode aumentar o bônus com PM extras conforme a tabela. Em níveis mais altos, protege também aliados adjacentes e depois em alcance curto.",
    },
    {
      level: 1, name: "Código de Honra",
      description: "Não se beneficia de flanquear e não ataca oponentes caídos, desprevenidos ou incapazes de lutar. Violar o código faz perder todos os PM até poder recuperá-los no dia seguinte.",
    },
    {
      level: 1, name: "Jovem Pajem",
      description: "Serve um cavaleiro experiente e treina Adestramento ou Ofício (armeiro).",
    },
    {
      level: 1, name: "Suserano",
      description: "Escolhe um nobre aprovado pelo mestre e passa a servir em sua corte. Nas terras dele, o status concede vantagens. Sem suserano, perde todos os PM até encontrar outro.",
    },
    {
      level: 2, name: "Valete",
      description: "Treina Diplomacia ou Nobreza e escolhe um poder de Cavaleiro.",
    },
    {
      level: 3, name: "Escudeiro Aprendiz",
      description: "Treina Cavalgar e ganha proficiência em armaduras pesadas. Se já for proficiente, recebe +2 na Defesa ao usá-las.",
    },
    {
      level: 4, name: "Guarda do Castelo",
      description: "Treina Intuição e escolhe um poder de Cavaleiro.",
    },
    {
      level: 5, name: "Vigilante de Estradas",
      description: "Treina Percepção e recebe Montaria ao começar a patrulhar as estradas.",
    },
    {
      level: 6, name: "Cavaleiro do Reino",
      description: "Recebe o título de sir ou dame, um equipamento superior com duas melhorias e um poder de Cavaleiro.",
    },
    {
      level: 7, name: "Sargento do Reino",
      description: "Escolhe um poder de Cavaleiro ou de Guerreiro, usando seu nível para os pré-requisitos.",
    },
    {
      level: 8, name: "Capitão do Reino",
      description: "Recebe Escudeiro e Golpe Divino, que funciona como para um paladino de seu nível, mas sem natureza mágica.",
    },
    {
      level: 9, name: "Lorde",
      description: "Recebe Autoridade Feudal ou melhora o parceiro se já a possuir. Escolhe o caminho do Soldado, com um poder de Guerreiro, ou do Governante, com um poder de Nobre.",
    },
    {
      level: 10, name: "Barão",
      description: "Recebe Título e um domínio de nível 1. Se já tiver domínio, recebe uma construção gratuita elegível.",
    },
    {
      level: 11, name: "Visconde",
      description: "O caminho do Soldado dá +1 PV por nível de Vassalo. O do Governante dá +1 em Inteligência.",
    },
    {
      level: 12, name: "Conde",
      description: "No começo da aventura, recebe orçamento de T$ 30.000 em itens mágicos, a reembolsar ou devolver. Escolhe também um poder de Cavaleiro ou geral.",
    },
    {
      level: 13, name: "Marquês",
      description: "O Soldado recebe RD 5 e +2 na Defesa. O Governante soma Carisma às resistências.",
    },
    {
      level: 14, name: "Duque",
      description: "Melhora o grau do parceiro de Autoridade Feudal e recebe um poder de Cavaleiro.",
    },
    {
      level: 15, name: "Arquiduque",
      description: "Uma vez por rodada, gasta 5 PM para reduzir a zero o dano causado por uma criatura inteligente.",
    },
    {
      level: 16, name: "Conselheiro Real",
      description: "Escolhe um poder de Cavaleiro e uma magia divina de até 4º círculo para lançar com Carisma.",
    },
    {
      level: 17, name: "Rei Mercenário",
      description: "Distribui três pontos entre Força, Destreza e Constituição no caminho do Soldado, ou entre Inteligência, Sabedoria e Carisma no do Governante.",
    },
    {
      level: 18, name: "Rei",
      description: "Ganha +1 em Carisma e escolhe um poder de Cavaleiro.",
    },
    {
      level: 19, name: "Alto Rei",
      description: "Seu orçamento para itens mágicos aumenta para T$ 100.000 e o limite de parceiros sobe em dois.",
    },
    {
      level: 20, name: "Imperador",
      description: "Recebe +1 em dois atributos diferentes e aprende uma magia divina de até 5º círculo para lançar com Carisma.",
    },
  ],
  "Ventanista": [
    {
      level: 1, name: "Charme",
      description: "Soma Carisma aos PM totais. Em perícias que não sejam ataques, pode gastar até seu Carisma em PM para ganhar +2 por ponto gasto.",
    },
    {
      level: 1, name: "Truques do Ofício",
      description: "Pode simular magias arcanas de 1º círculo de encantamento e ilusão por meio de truques.",
    },
    {
      level: 2, name: "Evasão",
      description: "Contra efeitos em que Reflexos reduziria o dano à metade, não sofre dano se passar. Não funciona em armadura pesada ou estando imóvel.",
    },
    {
      level: 3, name: "Disfarce Elaborado",
      description: "Ao se disfarçar com Enganação, escolhe poderes apropriados ao disfarce cujos pré-requisitos cumpra. Pode usá-los enquanto mantiver o disfarce. O limite sobe conforme a tabela.",
    },
    {
      level: 4, name: "Esquiva Sobrenatural",
      description: "Nunca fica surpreendido.",
    },
    {
      level: 7, name: "Virar a Casaca",
      description: "Por 1 PM, remove seu disfarce e pode se esconder com Enganação, mesmo sem camuflagem ou cobertura.",
    },
    {
      level: 8, name: "Olhos nas Costas",
      description: "Não pode ser flanqueado.",
    },
    {
      level: 10, name: "Evasão Aprimorada",
      description: "Contra efeitos em que Reflexos reduziria o dano à metade, não sofre dano se passar e sofre metade se falhar. Não funciona em armadura pesada ou estando imóvel.",
    },
    {
      level: 11, name: "Provocação Ousada",
      description: "Ação completa no primeiro turno para provocar inimigos. Eles ganham +2 em Percepção, Sobrevivência e Vontade contra você pela cena, mas você recupera 2 PM no início de cada turno, até o limite do nível.",
    },
    {
      level: 20, name: "O Grande Golpe",
      description: "No início da aventura, escolhe magias e associa cada escolha a uma cena de ação, exploração ou interpretação. Pode usar cada escolha em uma cena do tipo correspondente.",
    },
  ],
};
